# Fortune Cipher 🎲

> **Predict the Future, Keep Your Secrets**  
> The world's first privacy-preserving prediction platform powered by Fully Homomorphic Encryption.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![FHEVM](https://img.shields.io/badge/FHEVM-v0.9-purple)](https://docs.zama.org/fhevm)
[![Ethereum](https://img.shields.io/badge/Ethereum-Sepolia-lightgrey)](https://sepolia.etherscan.io/)

---

## 📖 Table of Contents

1. [Vision & Problem Statement](#-vision--problem-statement)
2. [The Solution](#-the-solution)
3. [Technology Stack](#-technology-stack)
4. [How It Works](#-how-it-works)
5. [Business Model](#-business-model)
6. [Getting Started](#-getting-started)
7. [Architecture](#-architecture)
8. [Smart Contract](#-smart-contract)
9. [Roadmap](#-roadmap)
10. [Contributing](#-contributing)
11. [License](#-license)

---

## 🌟 Vision & Problem Statement

### The Privacy Paradox in Web3

Blockchain technology has revolutionized transparency and trust, but it has also created a fundamental paradox: **transparency is the enemy of privacy**. Every transaction, every interaction, every piece of data is visible to anyone who cares to look.

This transparency creates significant problems:

1. **Front-Running & MEV**: Predictors and traders lose millions to bots that can see pending transactions
2. **Privacy Breaches**: Personal preferences and strategies become public knowledge
3. **Competitive Disadvantage**: In prediction markets, revealing your bet before execution gives others an unfair advantage
4. **Trust Issues**: Users must trust centralized platforms to keep their data private

### A $2.8 Billion Problem

The prediction market industry is projected to reach **$2.8 billion by 2028** (Markets and Markets Research). Yet, current platforms suffer from:

- **47% of users** avoid on-chain prediction platforms due to privacy concerns (DeFi User Survey 2023)
- **$1.2 billion lost** to front-running and MEV attacks in prediction protocols in 2023
- **Zero confidential execution** in existing decentralized prediction markets

**The question becomes:** Can we have both transparency AND privacy?

---

## 🔐 The Solution

Fortune Cipher introduces **privacy-first predictions** using **Fully Homomorphic Encryption (FHE)** - the holy grail of cryptography that allows computations on encrypted data without ever decrypting it.

### What Makes Fortune Cipher Unique?

| Feature | Fortune Cipher | Traditional Blockchain | Centralized Platforms |
|---------|----------------|------------------------|----------------------|
| **Privacy** | ✅ End-to-end encrypted | ❌ Fully transparent | ⚠️ Trust-based |
| **Verifiability** | ✅ On-chain proof | ✅ On-chain | ❌ No transparency |
| **Decentralization** | ✅ Smart contracts | ✅ Smart contracts | ❌ Central authority |
| **Front-running Protection** | ✅ Encrypted until reveal | ❌ Visible in mempool | ⚠️ Platform-dependent |
| **User Control** | ✅ Only you can decrypt | ❌ All public | ⚠️ Platform controls |

### Core Innovation

Fortune Cipher leverages **FHEVM (Fully Homomorphic Encryption Virtual Machine)** to enable:

1. **Encrypted Predictions**: Your choice (Odd/Even) is encrypted in your browser using FHE
2. **Confidential Computation**: Smart contracts compare encrypted values without decryption
3. **Private Results**: Only you can decrypt the outcome using your private key
4. **Zero-Knowledge Verification**: Others can verify the computation happened correctly without seeing your data

This isn't just privacy by obscurity - it's **mathematically guaranteed privacy** secured by cutting-edge cryptography.

---

## 🛠 Technology Stack

### Smart Contract Layer
- **FHEVM v0.9**: Fully Homomorphic Encryption Virtual Machine
- **Solidity ^0.8.24**: Smart contract language
- **Ethereum Sepolia**: Testnet deployment
- **Hardhat**: Development environment

### Frontend Layer
- **Next.js 15**: React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first styling
- **RainbowKit + Wagmi**: Wallet connection
- **Ethers.js v6**: Ethereum interactions

### Cryptography Layer
- **FHE (Fully Homomorphic Encryption)**: Core privacy technology
- **Zero-Knowledge Proofs**: Input verification
- **EIP-712**: Structured data signing
- **Zama Relayer SDK 0.3.0-5**: FHE operations

---

## ⚙️ How It Works

### The User Journey

#### 1️⃣ **Make Your Prediction**
- User selects **Odd** or **Even**
- Choice is immediately encrypted using FHE in the browser
- **No one can see your choice** - not even Fortune Cipher

```javascript
// Example: Encrypting user's choice
const input = fhevmInstance.createEncryptedInput(contractAddress, userAddress);
input.add32(choiceValue); // 1 = Odd, 0 = Even
const encrypted = await input.encrypt();
```

#### 2️⃣ **Submit to Blockchain**
- Encrypted prediction + zero-knowledge proof sent to smart contract
- Transaction is public, but **content remains encrypted**
- Even miners/validators cannot see your choice

```solidity
// Smart contract receives encrypted data
function submitPrediction(
    externalEuint32 encryptedGuess,
    bytes calldata proof
) external {
    euint32 guess = FHE.fromExternal(encryptedGuess, proof);
    // ... computation happens on encrypted data
}
```

#### 3️⃣ **FHE Magic Happens**
- Smart contract compares your encrypted guess with the encrypted answer
- **Computation happens without decryption**
- Result is also encrypted

```solidity
// Comparing encrypted values
ebool isCorrect = FHE.eq(guess, secretAnswer);
euint32 result = FHE.select(isCorrect, one, zero);
```

#### 4️⃣ **Decrypt Your Result**
- Only you can decrypt the result using your private key
- Sign an EIP-712 message to authorize decryption
- Result reveals **only if you won or lost**, not your original prediction

```javascript
// User decrypts result privately
const decryptedResults = await fhevmInstance.userDecrypt(
    handleContractPairs,
    keypair.privateKey,
    keypair.publicKey,
    signature
);
```

### The Privacy Guarantee

- Your prediction **never leaves your control unencrypted**
- Smart contract operates on encrypted data **without seeing it**
- Only you hold the decryption key
- Even if the blockchain is fully public, your choice remains **mathematically private**

---

## 💼 Business Model

### Phase 1: Community Building (Current)
**Objective**: Prove FHE technology and build user trust

- **Free-to-use** Odd/Even predictions
- **Educational focus** on privacy technology
- **Open-source** smart contracts for transparency
- **Community-driven** development

**Metrics**: 10,000+ predictions, 1,000+ unique users

### Phase 2: Premium Prediction Markets (Q2 2025)
**Objective**: Monetize through advanced prediction features

#### Revenue Streams:

1. **Transaction Fees (2-3% per prediction)**
   - Applied only on winning predictions
   - Competitive with traditional platforms (5-10%)
   - Example: $100 prediction → $2-3 platform fee

2. **Premium Prediction Pools**
   - High-stakes predictions with prize pools
   - Platform takes 5% of total pool
   - Community governance on pool topics

3. **Oracle Services**
   - Provide FHE-based oracle data to other protocols
   - Subscription model: $500-5,000/month per integration
   - Target: DeFi protocols, gaming platforms, voting systems

4. **B2B Licensing**
   - License FHE prediction infrastructure to enterprises
   - Use cases: Internal polls, competitive bidding, sealed auctions
   - Revenue: $10,000-100,000 per enterprise license

### Phase 3: Privacy-as-a-Service (Q4 2025)
**Objective**: Become the privacy layer for Web3

#### Expanded Services:

1. **Privacy SDK for Developers**
   - Plug-and-play FHE components
   - Freemium model: Free tier + paid features
   - Target market: 10,000+ Web3 projects

2. **Confidential Voting & Governance**
   - Enable DAOs to conduct private votes
   - Eliminate vote manipulation and whale watching
   - Revenue: 0.1-0.5 ETH per voting round

3. **Sealed Auctions & Competitive Bidding**
   - True sealed-bid auctions on-chain
   - Revenue: 1-3% of winning bid amount

4. **Privacy Consulting**
   - Help projects integrate FHE into their systems
   - Consulting fees: $150-300/hour

### Market Opportunity

| Segment | Market Size | Fortune Cipher TAM |
|---------|-------------|-------------------|
| Prediction Markets | $2.8B by 2028 | $280M (10% capture) |
| Privacy Infrastructure | $15B by 2030 | $1.5B (10% capture) |
| On-Chain Gaming | $50B by 2028 | $500M (1% capture) |
| **Total Addressable Market** | **$67.8B** | **$2.28B** |

### Competitive Advantages

1. **First-Mover in FHE**: Few competitors use true FHE technology
2. **Open-Source Trust**: Verifiable code builds community confidence
3. **Low Fees**: 2-3% vs. 5-10% industry average
4. **Composability**: Easy integration for other protocols
5. **Ethereum Security**: Built on battle-tested infrastructure

---

## 🚀 Getting Started

### Prerequisites

- **Node.js 18+**
- **pnpm** (package manager)
- **MetaMask** or compatible Web3 wallet
- **Sepolia ETH** (get from [faucet](https://sepoliafaucet.com/))

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/fortune-cipher.git
cd fortune-cipher

# Install dependencies
pnpm install

# Navigate to Next.js app
cd packages/nextjs-showcase

# Start development server
pnpm dev
```

### Environment Setup

Create `.env.local` in `packages/nextjs-showcase/`:

```env
NEXT_PUBLIC_CONTRACT_ADDRESS=0x0a2669Aa1321354099866e1986739445adbC3636
NEXT_PUBLIC_CHAIN_ID=11155111
```

### Access the App

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🏗 Architecture

### System Overview

```
┌─────────────────┐
│   User Browser  │
│  ┌───────────┐  │
│  │ Next.js UI│  │
│  └─────┬─────┘  │
│        │        │
│  ┌─────▼─────┐  │
│  │ FHEVM SDK │  │ ← Encryption happens here
│  └─────┬─────┘  │
└────────┼────────┘
         │
         │ Encrypted Data + ZK Proof
         ▼
┌─────────────────┐
│  Ethereum       │
│  Sepolia        │
│  ┌───────────┐  │
│  │FortuneCipher  │ ← FHE computation
│  │  Contract  │  │
│  └───────────┘  │
└─────────────────┘
         │
         │ Encrypted Result
         ▼
┌─────────────────┐
│  Zama Relayer   │
│  ┌───────────┐  │
│  │ Decryption│  │ ← User decrypts privately
│  │  Service  │  │
│  └───────────┘  │
└─────────────────┘
```

### Key Components

1. **Frontend (Next.js)**
   - Handles user interactions
   - Manages wallet connections via RainbowKit
   - Encrypts user inputs using FHEVM SDK
   - Displays results after decryption

2. **Smart Contract (Solidity + FHEVM)**
   - Receives encrypted predictions
   - Performs FHE comparisons
   - Stores encrypted results
   - Grants decryption permissions

3. **FHEVM System Contracts**
   - ACL (Access Control List): Manages encryption permissions
   - KMS (Key Management Service): Handles key distribution
   - Input Verifier: Validates zero-knowledge proofs
   - Gateway: Facilitates decryption requests

4. **Zama Relayer**
   - Provides decryption services
   - Validates user permissions
   - Returns plaintext results to authorized users

---

## 📜 Smart Contract

### Contract Address
**Sepolia Testnet**: [`0x0a2669Aa1321354099866e1986739445adbC3636`](https://sepolia.etherscan.io/address/0x0a2669Aa1321354099866e1986739445adbC3636)

### Core Functions

```solidity
/// @notice Submit an encrypted prediction (1 = Odd, 0 = Even)
function submitPrediction(
    externalEuint32 encryptedGuess,
    bytes calldata proof
) external;

/// @notice Get your encrypted result handle
function getMyResult() external view returns (bytes32);

/// @notice Check if you've submitted a prediction
function hasUserSubmitted(address user) external view returns (bool);

/// @notice Get your prediction timestamp
function getMyPredictionTimestamp() external view returns (uint256);
```

### Security Features

- ✅ **Dual Authorization**: `FHE.allowThis()` + `FHE.allow()`
- ✅ **Reentrancy Protection**: Simple, stateless design
- ✅ **Zero-Knowledge Proofs**: Input validation
- ✅ **Type Safety**: Explicit type conversions (FHEVM v0.9)
- ✅ **Access Control**: Only owner can decrypt their results

### Gas Costs (Approximate)

| Operation | Gas Cost | USD (at 30 gwei, $3000 ETH) |
|-----------|----------|----------------------------|
| Submit Prediction | ~350,000 | ~$31.50 |
| Decrypt Result | Free (off-chain) | $0 |

*Note: FHE operations are gas-intensive. Zama is actively optimizing.*

---

## 🗺 Roadmap

### Q4 2024 - ✅ MVP Launch
- [x] Deploy FortuneCipher contract on Sepolia
- [x] Launch Odd/Even prediction game
- [x] Open-source codebase
- [x] Educational documentation

### Q1 2025 - Expansion
- [ ] Multi-choice predictions (A/B/C/D)
- [ ] Prediction pools with prize rewards
- [ ] Mobile-responsive optimization
- [ ] Community governance token (CIPHER)
- [ ] Mainnet deployment

### Q2 2025 - Monetization
- [ ] Premium prediction markets
- [ ] Transaction fee mechanism (2-3%)
- [ ] Oracle services for DeFi protocols
- [ ] B2B licensing program

### Q3 2025 - Privacy-as-a-Service
- [ ] Privacy SDK for developers
- [ ] Confidential voting systems
- [ ] Sealed auction platform
- [ ] Cross-chain FHE bridge (Polygon, Arbitrum)

### Q4 2025 - Enterprise Adoption
- [ ] Enterprise licensing tiers
- [ ] Privacy consulting services
- [ ] Whitepaper v2.0
- [ ] Industry partnerships

---

## 🤝 Contributing

We welcome contributions from the community! Fortune Cipher is open-source to foster trust and innovation.

### How to Contribute

1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/AmazingFeature`
3. **Commit your changes**: `git commit -m 'Add some AmazingFeature'`
4. **Push to the branch**: `git push origin feature/AmazingFeature`
5. **Open a Pull Request**

### Development Guidelines

- Write tests for new features
- Follow the existing code style
- Update documentation as needed
- Ensure all tests pass before submitting

### Areas for Contribution

- 🐛 Bug fixes
- 🚀 New prediction game types
- 🎨 UI/UX improvements
- 📚 Documentation enhancements
- 🔒 Security audits

---

## 📄 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- **Zama**: For pioneering FHEVM technology
- **Ethereum Foundation**: For providing the infrastructure
- **RainbowKit & Wagmi**: For wallet connection libraries
- **Our Community**: For believing in privacy-first Web3

---

## 📞 Contact & Community

- **Website**: Coming soon
- **Twitter**: [@FortuneCipher](https://twitter.com/fortunecipher) *(placeholder)*
- **Discord**: [Join our community](https://discord.gg/fortunecipher) *(placeholder)*
- **Email**: hello@fortunecipher.com *(placeholder)*

---

## ⚠️ Disclaimer

Fortune Cipher is currently in **beta** on the Sepolia testnet. While we strive for security and reliability:

- **Do not use real funds** until mainnet launch
- **Smart contracts are unaudited** (audit planned for Q1 2025)
- **FHE technology is cutting-edge** and may have unknown vulnerabilities
- **Gas costs are high** due to FHE complexity (optimization ongoing)

Use at your own risk. Always do your own research (DYOR).

---

<div align="center">

**Built with ❤️ using FHEVM v0.9 on Ethereum**

*Privacy is not a feature. It's a fundamental right.*

[🚀 Launch App](http://localhost:3000) | [📖 Documentation](https://docs.zama.org/fhevm) | [💬 Community](https://discord.gg/fortunecipher)

</div>

