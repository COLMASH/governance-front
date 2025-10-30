'use client';

import { useState } from 'react';
import { useAppSelector } from '@/lib/store/hooks';
import { SEPOLIA_CHAIN_ID } from '@/lib/contract';
import WalletConnect from '@/components/WalletConnect';
import ProposalForm from '@/components/ProposalForm';
import ProposalList from '@/components/ProposalList';

export default function Home() {
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const { isConnected, chainId } = useAppSelector((state) => state.wallet);

  const handleProposalCreated = () => {
    setRefreshTrigger((prev) => prev + 1);
  };

  const isWrongNetwork = isConnected && chainId !== SEPOLIA_CHAIN_ID;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <header className="bg-white dark:bg-gray-800 shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Governance dApp
            </h1>
            <WalletConnect />
          </div>
        </div>
      </header>

      {isWrongNetwork && (
        <div className="bg-yellow-500 text-white px-4 py-3">
          <div className="max-w-7xl mx-auto">
            <p className="text-center font-medium">
              ⚠️ Wrong Network! This dApp only works on Sepolia testnet. Please click Switch to Sepolia button.
            </p>
          </div>
        </div>
      )}

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <ProposalForm onProposalCreated={handleProposalCreated} />
          </div>
          <div>
            <ProposalList refreshTrigger={refreshTrigger} />
          </div>
        </div>
      </main>
    </div>
  );
}
