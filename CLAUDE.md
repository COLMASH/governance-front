# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a governance dApp (decentralized application) built with Next.js, allowing users to create and view governance proposals on the Sepolia testnet. The application uses MetaMask for wallet connectivity and interacts with a deployed Solidity smart contract.

**Deployed Contract**: `0xbd3D40e383084103eFfdE098e5234d96d5807Ed8` on Sepolia testnet

## Commands

```bash
# Development
npm run dev          # Start development server on localhost:3000

# Build
npm run build        # Production build with TypeScript compilation

# Production
npm start            # Start production server

# Linting
npm run lint         # Run ESLint
```

## Architecture

### State Management (Redux Toolkit)

The app uses Redux Toolkit for global state with two main slices:

- **`lib/store/walletSlice.ts`**: Manages wallet connection state (address, chainId, isConnected)
- **`lib/store/proposalsSlice.ts`**: Manages proposals state (proposals array, loading, error)
- **`lib/store/hooks.ts`**: Provides typed `useAppDispatch` and `useAppSelector` hooks

The Redux store is wrapped around the app via `components/StoreProvider.tsx` in the root layout.

### Smart Contract Integration

- **`lib/contract.ts`**: Contains the contract ABI, deployed address, and Sepolia chain ID constants
- **`lib/types.ts`**: TypeScript interfaces for blockchain data structures (Proposal)
- **`lib/ethereum.d.ts`**: Window type extensions for MetaMask's `window.ethereum`

All contract interactions use ethers.js v6 (`BrowserProvider`, `Contract`).

### Component Structure

**Client Components** (all marked with `'use client'`):

1. **`app/page.tsx`**: Main page orchestrating the dApp layout with network validation warnings
2. **`components/WalletConnect.tsx`**: Handles MetaMask connection, network switching, and listens for account/chain changes
3. **`components/ProposalForm.tsx`**: Form to create proposals (validates network before submission)
4. **`components/ProposalList.tsx`**: Fetches and displays all proposals from the smart contract

### Network Validation Pattern

The app enforces Sepolia testnet usage throughout:

- Components check `chainId === SEPOLIA_CHAIN_ID` before blockchain operations
- `WalletConnect` provides a "Switch to Sepolia" button when on wrong network
- Page displays a yellow warning banner when on incorrect network
- Contract calls validate network and show specific error messages (e.g., "Contract not found" for BAD_DATA errors)

### Key Technical Details

1. **MetaMask Event Listeners**: `WalletConnect` listens for `accountsChanged` and `chainChanged` events, reloading the page on changes for clean state

2. **Proposal Refresh Pattern**: Main page uses `refreshTrigger` state to force `ProposalList` re-fetch after new proposals are created

3. **Type Safety**: All blockchain interactions properly type ethers.js responses using TypeScript interfaces

4. **Path Aliases**: Uses `@/*` to reference root directory (configured in `tsconfig.json`)

## Configuration Files

- **Contract address**: Update `CONTRACT_ADDRESS` in `lib/contract.ts` when redeploying
- **Chain ID**: Currently hardcoded to Sepolia (`11155111` / `0xaa36a7`)
- **Network RPC**: Uses MetaMask's default provider (not custom RPC)

## Important Notes

- All components are client-side (`'use client'`) due to browser APIs (window.ethereum, Redux)
- The app will not function without MetaMask extension installed
- Users need Sepolia testnet ETH to submit proposals (read operations are free)
- Smart contract deployment is handled separately in the `../test` directory (not part of this codebase)
