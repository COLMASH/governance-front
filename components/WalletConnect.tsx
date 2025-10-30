'use client';

import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '@/lib/store/hooks';
import { setWallet, disconnectWallet } from '@/lib/store/walletSlice';
import { BrowserProvider } from 'ethers';
import { SEPOLIA_CHAIN_ID, SEPOLIA_CHAIN_ID_HEX } from '@/lib/contract';

export default function WalletConnect() {
  const dispatch = useAppDispatch();
  const { address, isConnected, chainId } = useAppSelector((state) => state.wallet);

  useEffect(() => {
    // Listen for account changes
    if (typeof window.ethereum !== 'undefined') {
      const handleAccountsChanged = (accounts: string[]) => {
        if (accounts.length === 0) {
          dispatch(disconnectWallet());
        } else if (accounts[0] !== address) {
          window.location.reload();
        }
      };

      const handleChainChanged = () => {
        window.location.reload();
      };

      window.ethereum.on('accountsChanged', handleAccountsChanged);
      window.ethereum.on('chainChanged', handleChainChanged);

      return () => {
        window.ethereum.removeListener('accountsChanged', handleAccountsChanged);
        window.ethereum.removeListener('chainChanged', handleChainChanged);
      };
    }
  }, [address, dispatch]);

  const switchToSepolia = async () => {
    try {
      await window.ethereum.request({
        method: 'wallet_switchEthereumChain',
        params: [{ chainId: SEPOLIA_CHAIN_ID_HEX }],
      });
      // Page will reload via chainChanged event listener
    } catch (error: any) {
      // Error code 4902 means the chain has not been added to MetaMask
      if (error.code === 4902) {
        try {
          await window.ethereum.request({
            method: 'wallet_addEthereumChain',
            params: [
              {
                chainId: SEPOLIA_CHAIN_ID_HEX,
                chainName: 'Sepolia Testnet',
                nativeCurrency: {
                  name: 'ETH',
                  symbol: 'ETH',
                  decimals: 18,
                },
                rpcUrls: ['https://sepolia.infura.io/v3/60df5cdcfdc342cf997f8cca9c3e19aa'],
                blockExplorerUrls: ['https://sepolia.etherscan.io'],
              },
            ],
          });
          // Page will reload via chainChanged event listener
        } catch (addError: any) {
          console.error('Failed to add Sepolia network:', addError);
          if (addError.code === 4001) {
            // User rejected the request
            alert('You need to switch to Sepolia testnet to use this dApp. Please try again.');
          }
        }
      } else if (error.code === 4001) {
        // User rejected the request
        alert('You need to switch to Sepolia testnet to use this dApp. Please approve the network switch in MetaMask.');
      } else {
        console.error('Failed to switch to Sepolia:', error);
      }
    }
  };

  const connectWallet = async () => {
    try {
      if (typeof window.ethereum === 'undefined') {
        alert('Please install MetaMask to use this dApp');
        return;
      }

      const provider = new BrowserProvider(window.ethereum);
      const accounts = await provider.send('eth_requestAccounts', []);
      const network = await provider.getNetwork();

      const currentChainId = Number(network.chainId);

      dispatch(
        setWallet({
          address: accounts[0],
          chainId: currentChainId,
        })
      );

      // Auto-switch to Sepolia if on wrong network
      if (currentChainId !== SEPOLIA_CHAIN_ID) {
        await switchToSepolia();
      }
    } catch (error) {
      console.error('Failed to connect wallet:', error);
    }
  };

  const handleDisconnect = () => {
    dispatch(disconnectWallet());
  };

  const isWrongNetwork = isConnected && chainId !== SEPOLIA_CHAIN_ID;

  return (
    <div className="flex items-center gap-4">
      {isConnected ? (
        <>
          {isWrongNetwork && (
            <button
              onClick={switchToSepolia}
              className="px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition-colors"
            >
              Switch to Sepolia
            </button>
          )}
          <span className="text-sm text-gray-600 dark:text-gray-400">
            {address?.slice(0, 6)}...{address?.slice(-4)}
          </span>
          <button
            onClick={handleDisconnect}
            className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
          >
            Disconnect
          </button>
        </>
      ) : (
        <button
          onClick={connectWallet}
          className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Connect Wallet
        </button>
      )}
    </div>
  );
}
