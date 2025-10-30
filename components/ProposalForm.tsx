'use client';

import { useState } from 'react';
import { useAppSelector } from '@/lib/store/hooks';
import { BrowserProvider, Contract } from 'ethers';
import { GOVERNANCE_CONTRACT_ABI, CONTRACT_ADDRESS, SEPOLIA_CHAIN_ID } from '@/lib/contract';

interface ProposalFormProps {
  onProposalCreated: () => void;
}

export default function ProposalForm({ onProposalCreated }: ProposalFormProps) {
  const { isConnected, chainId } = useAppSelector((state) => state.wallet);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim() || !description.trim()) {
      alert('Please fill in all fields');
      return;
    }

    if (!isConnected) {
      alert('Please connect your wallet first');
      return;
    }

    if (chainId !== SEPOLIA_CHAIN_ID) {
      alert('Please switch to Sepolia testnet');
      return;
    }

    try {
      setLoading(true);

      const provider = new BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const contract = new Contract(CONTRACT_ADDRESS, GOVERNANCE_CONTRACT_ABI, signer);

      const tx = await contract.createProposal(title, description);
      await tx.wait();

      setTitle('');
      setDescription('');
      onProposalCreated();
      alert('Proposal created successfully!');
    } catch (error: any) {
      console.error('Error creating proposal:', error);
      alert(error?.message || 'Failed to create proposal');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
        Create New Proposal
      </h2>

      <div className="mb-4">
        <label htmlFor="title" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Title
        </label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
          placeholder="Enter proposal title"
          disabled={loading}
        />
      </div>

      <div className="mb-4">
        <label htmlFor="description" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Description
        </label>
        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={4}
          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
          placeholder="Enter proposal description"
          disabled={loading}
        />
      </div>

      <button
        type="submit"
        disabled={loading || !isConnected || chainId !== SEPOLIA_CHAIN_ID}
        className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
      >
        {loading ? 'Creating...' : !isConnected ? 'Connect Wallet First' : chainId !== SEPOLIA_CHAIN_ID ? 'Switch to Sepolia' : 'Submit Proposal'}
      </button>
    </form>
  );
}
