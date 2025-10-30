'use client';

import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '@/lib/store/hooks';
import { setProposals, setLoading, setError } from '@/lib/store/proposalsSlice';
import { BrowserProvider, Contract } from 'ethers';
import { GOVERNANCE_CONTRACT_ABI, CONTRACT_ADDRESS, SEPOLIA_CHAIN_ID } from '@/lib/contract';
import { Proposal } from '@/lib/types';

interface ProposalListProps {
  refreshTrigger?: number;
}

export default function ProposalList({ refreshTrigger }: ProposalListProps) {
  const dispatch = useAppDispatch();
  const { proposals, loading, error } = useAppSelector((state) => state.proposals);
  const { chainId, isConnected } = useAppSelector((state) => state.wallet);

  const fetchProposals = async () => {
    try {
      dispatch(setLoading(true));

      if (!window.ethereum) {
        dispatch(setError('MetaMask not installed'));
        return;
      }

      const provider = new BrowserProvider(window.ethereum);
      const network = await provider.getNetwork();

      if (Number(network.chainId) !== SEPOLIA_CHAIN_ID) {
        dispatch(setError('Please switch to Sepolia testnet'));
        return;
      }

      const contract = new Contract(CONTRACT_ADDRESS, GOVERNANCE_CONTRACT_ABI, provider);

      const allProposals = await contract.getAllProposals();

      const formattedProposals: Proposal[] = allProposals.map((p: any) => ({
        id: p.id.toString(),  // Convert bigint to string for Redux
        title: p.title,
        description: p.description,
        proposer: p.proposer,
        timestamp: p.timestamp.toString(),  // Convert bigint to string for Redux
      }));

      dispatch(setProposals(formattedProposals));
    } catch (err: any) {
      console.error('Error fetching proposals:', err);
      if (err.code === 'BAD_DATA') {
        dispatch(setError('Contract not found. Please ensure you are on Sepolia testnet.'));
      } else {
        dispatch(setError(err?.message || 'Failed to fetch proposals'));
      }
    }
  };

  useEffect(() => {
    if (typeof window.ethereum !== 'undefined' && chainId === SEPOLIA_CHAIN_ID) {
      fetchProposals();
    } else if (isConnected && chainId !== SEPOLIA_CHAIN_ID) {
      dispatch(setError('Please switch to Sepolia testnet'));
    }
  }, [refreshTrigger, chainId]);

  const formatDate = (timestamp: string) => {
    const date = new Date(Number(timestamp) * 1000);
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString();
  };

  if (loading) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
        <p className="text-center text-gray-600 dark:text-gray-400">Loading proposals...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
        <p className="text-center text-red-600">Error: {error}</p>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
        All Proposals ({proposals.length})
      </h2>

      {proposals.length === 0 ? (
        <p className="text-center text-gray-600 dark:text-gray-400">
          No proposals yet. Be the first to create one!
        </p>
      ) : (
        <div className="space-y-4">
          {proposals.map((proposal) => (
            <div
              key={proposal.id}
              className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:shadow-md transition-shadow"
            >
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                  #{proposal.id} - {proposal.title}
                </h3>
              </div>
              <p className="text-gray-700 dark:text-gray-300 mb-3">{proposal.description}</p>
              <div className="flex justify-between items-center text-sm text-gray-500 dark:text-gray-400">
                <span>
                  By: {proposal.proposer.slice(0, 6)}...{proposal.proposer.slice(-4)}
                </span>
                <span>{formatDate(proposal.timestamp)}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
