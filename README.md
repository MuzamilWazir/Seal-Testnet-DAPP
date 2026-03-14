# Seal DApp - Encrypted Messaging on Sui

A decentralized application for encrypting and decrypting messages using Sui's Seal protocol with threshold cryptography. This dApp demonstrates client-side encryption with on-chain access control policies.

![Sui](https://img.shields.io/badge/Sui-Testnet-blue)
![Next.js](https://img.shields.io/badge/Next.js-16-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Architecture](#architecture)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Project Structure](#project-structure)
- [Key Concepts](#key-concepts)
  - [Seal Protocol](#seal-protocol)
  - [Decentralized Key Server](#decentralized-key-server)
  - [Session Keys](#session-keys)
- [Usage](#usage)
  - [Encryption Flow](#encryption-flow)
  - [Decryption Flow](#decryption-flow)
- [Smart Contract](#smart-contract)
- [Environment Variables](#environment-variables)
- [Development](#development)
- [Troubleshooting](#troubleshooting)
- [Resources](#resources)
- [License](#license)

---

## Overview

This dApp implements a secure messaging system using Sui's Seal protocol. Users can:
- **Encrypt** messages locally using threshold encryption
- **Decrypt** messages by executing on-chain access policies
- **Track history** of all encryption/decryption operations

The application uses the **Decentralized Seal Key Server** which provides:
- Distributed trust across multiple independent operators
- MPC (Multi-Party Computation) based key management
- Membership rotation without re-encryption

---

## Features

- 🔐 **Client-Side Encryption** - Messages are encrypted locally, never exposed to servers
- ⛓️ **On-Chain Access Control** - Seal policies control who can decrypt
- 🔑 **Session Keys** - Time-limited access with wallet signatures
- 📊 **Transaction History** - Local storage of all operations
- 🎨 **Modern UI** - Dark theme with cyan accent
- 🌐 **Multi-Wallet Support** - Compatible with Sui wallet extensions

---

## Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        User's Browser                           │
├─────────────────────────────────────────────────────────────────┤
│  ┌──────────────┐    ┌──────────────┐    ┌──────────────┐    │
│  │  Next.js UI  │───▶│ Seal SDK     │───▶│ Sui Network  │    │
│  │              │    │ (Encrypt/    │    │ (Testnet)    │    │
│  │ - Encrypt    │    │  Decrypt)    │    │              │    │
│  │ - Decrypt    │    │              │    │ - Policies   │    │
│  │ - History    │    └──────────────┘    │ - Key Server │    │
│  └──────────────┘                         └──────────────┘    │
└─────────────────────────────────────────────────────────────────┘

                         External Services
┌─────────────────────────────────────────────────────────────────┐
│  ┌──────────────────────────────────────────────────────────┐  │
│  │            Decentralized Key Server (MPC)                │  │
│  │  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────────┐   │  │
│  │  │ Operator│  │ Operator│  │ Operator│  │ Operator│   │  │
│  │  │    1    │  │    2    │  │    3    │  │    4    │   │  │
│  │  └─────────┘  └─────────┘  └─────────┘  └─────────┘   │  │
│  │                       │                                  │  │
│  │              Aggregator (seal-aggregator-testnet)        │  │
│  └──────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
```

---

## Prerequisites

| Requirement | Version | Description |
|-------------|---------|-------------|
| Node.js | 18+ | JavaScript runtime |
| npm | 9+ | Package manager |
| Sui Wallet | Latest | Browser extension (keypair, not zkLogin) |
| Testnet SUI | Required | For gas fees |

---

## Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd seal-dapp
```

2. **Install dependencies**
```bash
npm install
```

3. **Start development server**
```bash
npm run dev
```

4. **Open browser**
Navigate to `http://localhost:3000`

---

## Configuration

### Key Server Configuration

The application uses the **Decentralized Seal Key Server** on Sui Testnet:

```typescript
// lib/suiClient.ts
{
  objectId: "0xb012378c9f3799fb5b1a7083da74a4069e3c3f1c93de0b27212a5799ce1e1e98",
  aggregatorUrl: "https://seal-aggregator-testnet.mystenlabs.com",
  weight: 1
}
```

### Package IDs

| Service | Object ID | Description |
|---------|-----------|-------------|
| Seal Policy | `0x7d826d422fa292d80f22dc5b61ee2bc34212fc564130047770530aa5cb480b40` | Access control contract |
| Policy Object | `0x475c3682d5c63007c58b57d33d55879348e84244e821bb7220f193c66344f1a4` | Specific policy instance |
| Key Server | `0xb012378c9f3799fb5b1a7083da74a4069e3c3f1c93de0b27212a5799ce1e1e98` | Decentralized MPC server |

---

## Project Structure

```
seal-dapp/
├── app/
│   ├── page.tsx              # Landing page
│   ├── layout.tsx           # Root layout
│   ├── globals.css           # Global styles
│   ├── encrypt/
│   │   └── page.tsx         # Encryption page
│   ├── decrypt/
│   │   └── page.tsx         # Decryption page
│   ├── history/
│   │   └── page.tsx         # Transaction history
│   └── dashboard/
│       └── page.tsx         # Dashboard (placeholder)
├── components/
│   ├── Navbar.tsx           # Navigation bar
│   ├── Footer.tsx           # Footer component
│   ├── WalletButton.tsx     # Wallet connection
│   ├── EncryptForm.tsx      # Encryption form
│   └── DecryptForm.tsx      # Decryption form
├── lib/
│   ├── suiClient.ts         # Sui & Seal client setup
│   ├── encrypt.ts           # Encryption logic
│   ├── decrypt.ts           # Decryption logic
│   └── history.ts           # Local storage for history
├── providers/
│   └── WalletProvider.tsx   # Wallet context provider
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.js
```

---

## Key Concepts

### Seal Protocol

Seal is Sui's programmable encryption layer that enables:
- **Threshold Encryption**: Data encrypted such that multiple parties must collaborate to decrypt
- **Access Policies**: Smart contracts that define who can access encrypted data
- **Client-Side Operations**: Encryption/decryption happens in the browser

### Decentralized Key Server

The application uses Sui's Decentralized Key Server which:

1. **Distributes Trust**: Uses MPC to split the encryption key across multiple operators
2. **No Single Point of Failure**: No operator holds the complete key
3. **Rotation Support**: Membership can change without re-encrypting existing data
4. **3-of-5 Threshold**: Requires 3 of 5 operators to decrypt

**Configuration:**
- Object ID: `0xb012378c9f3799fb5b1a7083da74a4069e3c3f1c93de0b27212a5799ce1e1e98`
- Aggregator: `https://seal-aggregator-testnet.mystenlabs.com`

### Session Keys

Session keys provide time-limited access to decryption keys:

```typescript
const sessionKey = await SessionKey.create({
  address: userAddress,
  packageId: PACKAGE_ID,
  ttlMin: 10,  // 10 minutes
  suiClient,
});
```

The user signs a personal message to authorize the session, which is valid for the specified TTL.

---

## Usage

### Encryption Flow

1. User enters message in the encryption form
2. Client encrypts message using Seal SDK
3. Encrypted bytes + backup key are returned
4. User can share encrypted hex with others
5. Transaction is recorded in local history

```typescript
const { encryptedObject, key } = await sealClient.encrypt({
  threshold: 1,
  packageId: PACKAGE_ID,
  id: OBJECT_ID,
  data: messageBytes,
});
```

### Decryption Flow

1. User pastes encrypted hex from sender
2. Session key is created for user's address
3. User signs personal message with wallet
4. **On-chain transaction** executes `seal_approve` (costs gas)
5. Seal SDK retrieves decryption key
6. Message is decrypted and displayed

**Important**: Decryption executes an on-chain transaction that costs gas fees.

```typescript
// 1. Create session key
const sessionKey = await SessionKey.create({...});

// 2. Sign personal message
const { signature } = await wallet.signPersonalMessage(message);
sessionKey.setPersonalMessageSignature(signature);

// 3. Execute on-chain policy (costs gas!)
const txResult = await signAndExecuteTransaction({ transaction: tx });

// 4. Decrypt
const decrypted = await sealClient.decrypt({
  data: encryptedBytes,
  sessionKey,
  txBytes,
});
```

---

## Smart Contract

The dApp uses a Move smart contract for access control:

```move
module seal_policy {
    public fun seal_approve(id: vector<u8>) {
        // Access control logic
        // Aborts if access not granted
    }
}
```

The contract is deployed at:
- **Package ID**: `0x7d826d422fa292d80f22dc5b61ee2bc34212fc564130047770530aa5cb480b40`
- **Network**: Sui Testnet

---

## Environment Variables

The application uses hardcoded Testnet configuration. For mainnet:

```typescript
// lib/suiClient.ts
const networks = {
  mainnet: { 
    url: "https://fullnode.mainnet.sui.io:443", 
    network: "mainnet" 
  },
};
```

---

## Development

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |

### Building for Production

```bash
npm run build
npm run start
```

### Code Style

- TypeScript for type safety
- Tailwind CSS for styling
- Next.js App Router
- ESLint configuration included

---

## Troubleshooting

### "Signature not valid" Error

**Cause**: Using zkLogin (social login) wallet

**Solution**: Use a regular keypair wallet (seed phrase based). Seal does not support zkLogin signatures.

### Gas Fees Not Deducted (Before Fix)

**Cause**: Using dry-run for policy evaluation

**Solution**: Code now executes real on-chain transactions that cost gas.

### Wallet Not Connecting

**Cause**: Multiple wallet extensions conflict

**Solution**: 
1. Disable other Ethereum/Sui wallets
2. Refresh the page
3. Check browser console for errors

### Module Not Found Errors

**Solution**:
```bash
npm install
```

### "InvalidPersonalMessageSignatureError"

**Cause**: Wrong wallet type

**Solution**: Use a standard Sui keypair wallet, not zkLogin or multisig wallets.

---

## Resources

### Official Documentation
- [Seal Documentation](https://seal-docs.wal.app/)
- [Sui Documentation](https://docs.sui.io/)
- [Mysten Labs SDK](https://sdk.mystenlabs.com/)

### Key Server
- [Verified Key Servers](https://seal-docs.wal.app/Pricing#verified-key-servers)
- [Decentralized Key Server](https://blog.sui.io/introducing-decentralized-seal-key-server-testnet/)

### Community
- [Sui Discord](https://discord.gg/sui)
- [Sui Forum](https://forum.sui.io/)

---

## Security Considerations

1. **Backup Keys**: Save backup keys securely - they cannot be recovered
2. **Wallet Type**: Use keypair wallets (not zkLogin) for Seal operations
3. **Session TTL**: Session keys expire after configured time
4. **Network**: Currently only Testnet - not for production use

---

## License

MIT License - See LICENSE file for details

---

## Acknowledgments

- [Mysten Labs](https://mystenlabs.com/) - For Seal protocol and SDK
- [Sui Foundation](https://sui.io/) - For blockchain infrastructure
- [Next.js](https://nextjs.org/) - For the web framework
