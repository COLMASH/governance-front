# Governance dApp - Setup Instructions

## Overview
This is a simple decentralized application (dApp) for creating and viewing governance proposals. Built with Next.js, TypeScript, Ethers.js, Redux Toolkit, and Tailwind CSS.

## Prerequisites
- MetaMask browser extension installed
- Test ETH on Goerli or Sepolia testnet

## Setup Steps

### 1. Deploy the Smart Contract
The contract is already in the `test` folder. You need to deploy it to a test network:

```bash
cd ../test
npx hardhat run scripts/deploy.js --network goerli
```

Copy the deployed contract address from the console output.

### 2. Update Contract Address
Edit `lib/contract.ts` and replace the placeholder with your deployed contract address:

```typescript
export const CONTRACT_ADDRESS = "0xYourContractAddressHere";
```

### 3. Run the Application

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## How to Use

1. **Connect Wallet**: Click the "Connect Wallet" button in the header to connect your MetaMask wallet
2. **Create Proposal**: Fill in the title and description in the form on the left, then click "Submit Proposal"
3. **View Proposals**: All proposals appear on the right side, showing ID, title, description, proposer address, and timestamp

## Features
- Connect/disconnect MetaMask wallet
- Create new governance proposals
- View all submitted proposals
- Responsive design with Tailwind CSS
- Global state management with Redux Toolkit
- Type-safe with TypeScript

## Tech Stack
- **Frontend**: Next.js 16, React 19, TypeScript
- **Blockchain**: Ethers.js
- **State Management**: Redux Toolkit
- **Styling**: Tailwind CSS
- **Smart Contract**: Solidity 0.8.28

## Important Notes
- Make sure you're connected to the correct network (same as contract deployment)
- You need test ETH to submit proposals
- Proposals are stored on-chain permanently
