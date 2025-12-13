'use client';

import { useState, useEffect, useRef } from 'react';
import { useAccount, useWalletClient } from 'wagmi';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { BrowserProvider, ethers } from 'ethers';
import Link from 'next/link';
import { getWalletProvider } from '@/utils/wallet';

// FHEVM v0.9 Configuration - Sepolia Testnet
const FHEVM_CONFIG = {
  chainId: 11155111,
  aclContractAddress: '0xf0Ffdc93b7E186bC2f8CB3dAA75D86d1930A433D',
  kmsContractAddress: '0xbE0E383937d564D7FF0BC3b46c51f0bF8d5C311A',
  inputVerifierContractAddress: '0xBBC1fFCdc7C316aAAd72E807D9b0272BE8F84DA0',
  verifyingContractAddressDecryption: '0x5D8BD78e2ea6bbE41f26dFe9fdaEAa349e077478',
  verifyingContractAddressInputVerification: '0x483b9dE06E4E4C7D35CCf5837A1668487406D955',
  gatewayChainId: 10901,
  relayerUrl: 'https://relayer.testnet.zama.org',
};

// Contract Configuration
const CONTRACT_ADDRESS = '0x0a2669Aa1321354099866e1986739445adbC3636';
const CONTRACT_ABI = [
  'function submitPrediction(bytes32 encryptedGuess, bytes calldata proof) external',
  'function getMyResult() external view returns (bytes32)',
  'function hasSubmitted(address user) external view returns (bool)',
  'function getMyPredictionTimestamp() external view returns (uint256)',
];

export default function DAppPage() {
  const { isConnected, address, connector } = useAccount();
  const { data: walletClient } = useWalletClient();
  
  const [fhevmInstance, setFhevmInstance] = useState<any>(null);
  const [isInitializing, setIsInitializing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const [selectedChoice, setSelectedChoice] = useState<'odd' | 'even' | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDecrypting, setIsDecrypting] = useState(false);
  const [hasSubmittedPrediction, setHasSubmittedPrediction] = useState(false);
  const [canDecrypt, setCanDecrypt] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const [result, setResult] = useState<number | null>(null);
  
  // Prevent duplicate initialization
  const isInitializingRef = useRef(false);

  // Initialize FHEVM
  useEffect(() => {
    if (!isConnected || !address || !walletClient || isInitializingRef.current || fhevmInstance) {
      return;
    }

    const initFhevm = async () => {
      isInitializingRef.current = true;
      setIsInitializing(true);
      setError(null);

      try {
        // Wait for relayerSDK to load
        if (!(window as any).relayerSDK) {
          throw new Error('Relayer SDK not loaded');
        }

        // Initialize SDK first
        await (window as any).relayerSDK.initSDK();

        // Get wallet provider with multiple fallbacks
        let provider = getWalletProvider();
        
        // Fallback: Use Wagmi connector (for RainbowKit on Vercel)
        if (!provider && connector) {
          provider = await connector.getProvider();
        }
        
        if (!provider) {
          throw new Error('No wallet provider found');
        }

        // Create FHEVM instance
        const instance = await (window as any).relayerSDK.createInstance({
          ...FHEVM_CONFIG,
          network: provider,
        });

        setFhevmInstance(instance);
        console.log('✅ FHEVM initialized successfully');
      } catch (e: any) {
        setError(e.message);
        console.error('❌ FHEVM init failed:', e);
        isInitializingRef.current = false; // Reset on failure to allow retry
      } finally {
        setIsInitializing(false);
      }
    };

    initFhevm();
  }, [isConnected, address, walletClient, connector, fhevmInstance]);

  // Handle prediction submission
  const handleSubmitPrediction = async () => {
    if (!selectedChoice || !fhevmInstance || !walletClient) return;

    setIsSubmitting(true);
    setError(null);

    try {
      // 1. Encrypt user's choice (1 = Odd, 0 = Even)
      const choiceValue = selectedChoice === 'odd' ? 1 : 0;
      
      const input = fhevmInstance.createEncryptedInput(CONTRACT_ADDRESS, address);
      input.add32(choiceValue);
      
      const encrypted = await input.encrypt();
      const handle = encrypted.handles[0];
      const proof = encrypted.inputProof;

      // 2. Submit to contract
      const provider = new BrowserProvider(walletClient as any);
      const signer = await provider.getSigner();
      const contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);

      console.log('📤 Submitting prediction...');
      const tx = await contract.submitPrediction(handle, proof);
      await tx.wait();
      
      console.log('✅ Prediction submitted!');
      setHasSubmittedPrediction(true);
      
      // Start countdown for permission sync
      setCountdown(10);
      const timer = setInterval(() => {
        setCountdown(prev => {
          if (prev <= 1) {
            clearInterval(timer);
            setCanDecrypt(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

    } catch (e: any) {
      console.error('❌ Submission failed:', e);
      setError(e.message || 'Submission failed');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle result decryption
  const handleDecryptResult = async () => {
    if (!fhevmInstance || !walletClient || !address) return;

    setIsDecrypting(true);
    setError(null);

    try {
      // Get provider and signer
      const provider = new BrowserProvider(walletClient as any);
      const signer = await provider.getSigner();
      const contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);

      // 1. Get encrypted result handle
      console.log('🔍 Fetching encrypted result...');
      const encryptedHandle = await contract.getMyResult();

      // 2. Generate keypair for decryption
      const keypair = fhevmInstance.generateKeypair();
      
      // 3. Prepare decryption parameters
      const handleContractPairs = [
        { handle: encryptedHandle, contractAddress: CONTRACT_ADDRESS }
      ];
      const startTimeStamp = Math.floor(Date.now() / 1000).toString();
      const durationDays = "10";
      const contractAddresses = [CONTRACT_ADDRESS];
      
      // 4. Create EIP-712 signature message
      const eip712 = fhevmInstance.createEIP712(
        keypair.publicKey,
        contractAddresses,
        startTimeStamp,
        durationDays
      );
      
      // 5. User signs authorization (remove EIP712Domain)
      const typesWithoutDomain = { ...eip712.types };
      delete typesWithoutDomain.EIP712Domain;
      
      console.log('✍️ Requesting signature...');
      const signature = await signer.signTypedData(
        eip712.domain,
        typesWithoutDomain,
        eip712.message
      );
      
      // 6. Call userDecrypt to decrypt the result
      console.log('🔓 Decrypting result... (may take 30-60 seconds)');
      const decryptedResults = await fhevmInstance.userDecrypt(
        handleContractPairs,
        keypair.privateKey,
        keypair.publicKey,
        signature.replace("0x", ""),
        contractAddresses,
        address,
        startTimeStamp,
        durationDays
      );
      
      // 7. Extract the decrypted value
      const decryptedValue = decryptedResults[encryptedHandle];
      console.log('✅ Decrypted result:', decryptedValue, 'type:', typeof decryptedValue);
      
      // Convert BigInt to Number if needed
      const resultNumber = typeof decryptedValue === 'bigint' 
        ? Number(decryptedValue) 
        : Number(decryptedValue);
      
      console.log('✅ Result as number:', resultNumber);
      setResult(resultNumber);

    } catch (e: any) {
      console.error('❌ Decryption failed:', e);
      setError(e.message || 'Decryption failed');
    } finally {
      setIsDecrypting(false);
    }
  };

  // Reset for new prediction
  const handleReset = () => {
    setSelectedChoice(null);
    setHasSubmittedPrediction(false);
    setCanDecrypt(false);
    setResult(null);
    setCountdown(0);
    setError(null);
  };

  // Loading states
  if (!isConnected) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="mb-8">
            <Link href="/" className="text-white/60 hover:text-white transition-colors">
              ← Back to Home
            </Link>
          </div>
          <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-12 border border-white/20">
            <h1 className="text-3xl font-bold text-white mb-6">Connect Your Wallet</h1>
            <p className="text-gray-300 mb-8">Connect your wallet to start making predictions</p>
            <ConnectButton />
          </div>
        </div>
      </div>
    );
  }

  if (isInitializing) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-purple-500 mx-auto mb-6"></div>
          <p className="text-xl text-white">Initializing FHEVM...</p>
          <p className="text-gray-400 mt-2">This may take a few seconds</p>
        </div>
      </div>
    );
  }

  if (error && !fhevmInstance) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="bg-red-500/20 backdrop-blur-lg rounded-3xl p-12 border border-red-500/30 max-w-md">
            <p className="text-2xl font-bold text-red-400 mb-4">❌ Initialization Error</p>
            <p className="text-gray-300 text-sm">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="mt-6 px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-full font-semibold transition-all"
            >
              Retry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <nav className="container mx-auto px-6 py-6">
        <div className="flex justify-between items-center">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
              <span className="text-2xl">🎲</span>
            </div>
            <span className="text-xl font-bold text-white">Fortune Cipher</span>
          </Link>
          <ConnectButton />
        </div>
      </nav>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-12">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-white text-center mb-4">
            Odd or Even?
          </h1>
          <p className="text-gray-300 text-center mb-12">
            Make your encrypted prediction. The answer is <strong className="text-purple-400">Odd</strong>.
          </p>

          {/* Prediction Card */}
          <div className="bg-white/5 backdrop-blur-lg rounded-3xl p-8 border border-white/10">
            {!hasSubmittedPrediction && result === null && (
              <>
                <h2 className="text-2xl font-bold text-white mb-6">Choose Your Prediction</h2>
                
                {/* Choice Buttons */}
                <div className="grid grid-cols-2 gap-4 mb-8">
                  <button
                    onClick={() => setSelectedChoice('odd')}
                    className={`p-8 rounded-2xl border-2 transition-all duration-300 ${
                      selectedChoice === 'odd'
                        ? 'border-purple-500 bg-purple-500/20'
                        : 'border-white/20 bg-white/5 hover:border-purple-500/50'
                    }`}
                  >
                    <div className="text-5xl mb-3">1️⃣</div>
                    <div className="text-2xl font-bold text-white">Odd</div>
                  </button>
                  <button
                    onClick={() => setSelectedChoice('even')}
                    className={`p-8 rounded-2xl border-2 transition-all duration-300 ${
                      selectedChoice === 'even'
                        ? 'border-pink-500 bg-pink-500/20'
                        : 'border-white/20 bg-white/5 hover:border-pink-500/50'
                    }`}
                  >
                    <div className="text-5xl mb-3">2️⃣</div>
                    <div className="text-2xl font-bold text-white">Even</div>
                  </button>
                </div>

                {/* Submit Button */}
                <button
                  onClick={handleSubmitPrediction}
                  disabled={!selectedChoice || isSubmitting}
                  className="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white text-lg rounded-full font-bold hover:from-purple-700 hover:to-pink-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
                >
                  {isSubmitting ? (
                    <span className="flex items-center justify-center">
                      <span className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></span>
                      Submitting...
                    </span>
                  ) : (
                    '🔒 Submit Encrypted Prediction'
                  )}
                </button>
              </>
            )}

            {/* Countdown */}
            {hasSubmittedPrediction && countdown > 0 && (
              <div className="text-center">
                <div className="text-6xl mb-4">⏳</div>
                <h3 className="text-2xl font-bold text-white mb-3">Syncing Permissions...</h3>
                <p className="text-gray-300 mb-6">Please wait {countdown} seconds</p>
                <div className="w-full bg-white/10 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-purple-600 to-pink-600 h-2 rounded-full transition-all duration-1000"
                    style={{ width: `${((10 - countdown) / 10) * 100}%` }}
                  ></div>
                </div>
              </div>
            )}

            {/* Decrypt Button */}
            {canDecrypt && result === null && (
              <div className="text-center">
                <div className="text-6xl mb-4">🔓</div>
                <h3 className="text-2xl font-bold text-white mb-3">Ready to Decrypt</h3>
                <p className="text-gray-300 mb-6">Click below to reveal your result</p>
                <button
                  onClick={handleDecryptResult}
                  disabled={isDecrypting}
                  className="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white text-lg rounded-full font-bold hover:from-purple-700 hover:to-pink-700 transition-all duration-300 disabled:opacity-50 shadow-lg"
                >
                  {isDecrypting ? (
                    <span className="flex items-center justify-center">
                      <span className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></span>
                      Decrypting... (30-60s)
                    </span>
                  ) : (
                    '🔓 Decrypt My Result'
                  )}
                </button>
              </div>
            )}

            {/* Result Display */}
            {result !== null && (
              <div className="text-center">
                <div className="text-6xl mb-4">
                  {result === 1 ? '🎉' : '😢'}
                </div>
                <h3 className={`text-3xl font-bold mb-3 ${result === 1 ? 'text-green-400' : 'text-red-400'}`}>
                  {result === 1 ? 'You Won!' : 'You Lost'}
                </h3>
                <p className="text-gray-300 mb-6">
                  {result === 1
                    ? 'Congratulations! Your prediction was correct.'
                    : 'Better luck next time! The answer was Odd.'}
                </p>
                <button
                  onClick={handleReset}
                  className="w-full py-4 bg-white/10 hover:bg-white/20 text-white text-lg rounded-full font-bold transition-all border border-white/20"
                >
                  🔄 Try Again
                </button>
              </div>
            )}

            {/* Error Display */}
            {error && hasSubmittedPrediction && (
              <div className="mt-4 p-4 bg-red-500/20 border border-red-500/30 rounded-xl">
                <p className="text-red-400 text-sm">❌ {error}</p>
              </div>
            )}
          </div>

          {/* Info Box */}
          <div className="mt-8 bg-amber-900/20 border border-amber-500/30 rounded-2xl p-6">
            <div className="flex items-start gap-3">
              <span className="text-2xl">ℹ️</span>
              <div>
                <p className="text-amber-200 font-semibold mb-2">How it works:</p>
                <ul className="text-amber-100/80 text-sm space-y-1 list-disc list-inside">
                  <li>Your choice is encrypted using FHE before leaving your browser</li>
                  <li>The smart contract compares encrypted values without decryption</li>
                  <li>Only you can decrypt the result with your private key</li>
                  <li>Your prediction remains private forever</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export const dynamic = 'force-dynamic';

