// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {FHE, euint32, externalEuint32, ebool} from "@fhevm/solidity/lib/FHE.sol";
import {ZamaEthereumConfig} from "@fhevm/solidity/config/ZamaConfig.sol";

/// @title Fortune Cipher - A Privacy-Preserving Odd/Even Prediction Game
/// @author Fortune Cipher Team
/// @notice Users predict Odd or Even with their guess encrypted using FHE.
/// @dev Uses FHEVM v0.9 for fully homomorphic encryption of user predictions.
contract FortuneCipher is ZamaEthereumConfig {
    // System's secret answer: 1 = Odd, 0 = Even
    euint32 private secretAnswer;
    
    // User prediction results: encrypted result (1 = correct, 0 = wrong)
    mapping(address => euint32) public userResults;
    
    // Track if user has submitted a prediction
    mapping(address => bool) public hasSubmitted;
    
    // Track prediction timestamps
    mapping(address => uint256) public predictionTimestamp;
    
    /// @notice Emitted when a user submits a prediction
    event PredictionSubmitted(address indexed user, uint256 timestamp);
    
    /// @notice Emitted when a user views their result
    event ResultViewed(address indexed user, uint256 timestamp);

    constructor() {
        // Set the secret answer to Odd (1)
        // Using explicit type conversion for FHEVM v0.9
        secretAnswer = FHE.asEuint32(uint32(1));
        FHE.allowThis(secretAnswer);
    }
    
    /// @notice Submit an encrypted prediction (1 = Odd, 0 = Even)
    /// @param encryptedGuess The encrypted user prediction
    /// @param proof The zero-knowledge proof for the encrypted input
    /// @dev The prediction is compared with the secret answer using FHE operations
    function submitPrediction(
        externalEuint32 encryptedGuess,
        bytes calldata proof
    ) external {
        // Convert external encrypted input to internal encrypted type
        euint32 guess = FHE.fromExternal(encryptedGuess, proof);
        
        // Compare user's guess with secret answer using FHE equality check
        ebool isCorrect = FHE.eq(guess, secretAnswer);
        
        // Convert boolean result to uint32: 1 = correct, 0 = wrong
        euint32 one = FHE.asEuint32(uint32(1));
        euint32 zero = FHE.asEuint32(uint32(0));
        euint32 result = FHE.select(isCorrect, one, zero);
        
        // Store the encrypted result
        userResults[msg.sender] = result;
        hasSubmitted[msg.sender] = true;
        predictionTimestamp[msg.sender] = block.timestamp;
        
        // Grant permissions: contract can access the result
        FHE.allowThis(result);
        
        // Grant permissions: user can decrypt their own result
        FHE.allow(result, msg.sender);
        
        emit PredictionSubmitted(msg.sender, block.timestamp);
    }
    
    /// @notice Get the encrypted result handle for decryption
    /// @return The encrypted result as bytes32 handle
    /// @dev Only returns result if user has submitted a prediction
    function getMyResult() external view returns (bytes32) {
        require(hasSubmitted[msg.sender], "No prediction found");
        return FHE.toBytes32(userResults[msg.sender]);
    }
    
    /// @notice Get the timestamp when user submitted their prediction
    /// @return The Unix timestamp of the prediction
    function getMyPredictionTimestamp() external view returns (uint256) {
        require(hasSubmitted[msg.sender], "No prediction found");
        return predictionTimestamp[msg.sender];
    }
    
    /// @notice Check if a user has submitted a prediction
    /// @param user The address to check
    /// @return True if user has submitted, false otherwise
    function hasUserSubmitted(address user) external view returns (bool) {
        return hasSubmitted[user];
    }
}

