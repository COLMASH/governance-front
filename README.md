# Governance dApp

A decentralized application for creating and viewing governance proposals on the Sepolia testnet. Built with Next.js, TypeScript, Ethers.js, and Redux Toolkit.

## Features

- 🔐 **MetaMask Integration** - Connect your wallet with automatic network switching
- 📝 **Create Proposals** - Submit governance proposals to the blockchain
- 👀 **View Proposals** - Browse all on-chain proposals with proposer info and timestamps
- 🌐 **Network Validation** - Auto-detect and switch to Sepolia testnet
- 💅 **Responsive Design** - Modern UI with Tailwind CSS and dark mode support
- ⚡ **Real-time Updates** - Automatic refresh after proposal creation

## Prerequisites

Before you begin, ensure you have:

- [Node.js](https://nodejs.org/) (v18 or higher)
- [MetaMask](https://metamask.io/) browser extension installed
- Sepolia testnet ETH (get from [Sepolia Faucet](https://sepoliafaucet.com/))

## Getting Started

### Installation

```bash
npm install
```

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

Create a production build:

```bash
npm run build
npm start
```

## How to Use

1. **Connect Wallet**: Click "Connect Wallet" in the header
2. **Switch Network**: If prompted, approve the network switch to Sepolia
3. **Create Proposal**: Fill in title and description, then submit
4. **View Proposals**: All proposals appear automatically on the right side

## Tech Stack

- **Frontend**: Next.js 16, React 19, TypeScript
- **Blockchain**: Ethers.js v6
- **State Management**: Redux Toolkit
- **Styling**: Tailwind CSS v4
- **Network**: Sepolia Testnet

## Smart Contract

- **Address**: `0xbd3D40e383084103eFfdE098e5234d96d5807Ed8`
- **Network**: Sepolia Testnet
- **Explorer**: [View on Etherscan](https://sepolia.etherscan.io/address/0xbd3D40e383084103eFfdE098e5234d96d5807Ed8)

## Project Structure

```
├── app/                    # Next.js app directory
│   ├── layout.tsx         # Root layout with Redux provider
│   └── page.tsx           # Main page component
├── components/            # React components
│   ├── WalletConnect.tsx  # MetaMask connection
│   ├── ProposalForm.tsx   # Create proposals
│   ├── ProposalList.tsx   # Display proposals
│   └── StoreProvider.tsx  # Redux wrapper
├── lib/                   # Utilities and configuration
│   ├── contract.ts        # Contract ABI and address
│   ├── types.ts          # TypeScript interfaces
│   └── store/            # Redux store setup
└── CLAUDE.md             # Architecture documentation
```

## Documentation

- [GOVERNANCE_DAPP.md](./GOVERNANCE_DAPP.md) - Detailed setup instructions
- [CLAUDE.md](./CLAUDE.md) - Architecture and development guide

## Troubleshooting

### "Wrong Network" Warning
Click the "Switch to Sepolia" button that appears when connected to the wrong network.

### "MetaMask not installed"
Install the [MetaMask browser extension](https://metamask.io/download/).

### Transaction Fails
Ensure you have sufficient Sepolia ETH for gas fees.

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Ethers.js Documentation](https://docs.ethers.org/v6/)
- [Redux Toolkit Documentation](https://redux-toolkit.js.org/)
- [Sepolia Testnet Info](https://sepolia.dev/)
