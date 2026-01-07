import { createContext, useContext, useState, useEffect } from 'react';
import { ethers } from 'ethers';
import api from '../services/api';

const WalletContext = createContext();

export const useWallet = () => {
  const context = useContext(WalletContext);
  if (!context) {
    throw new Error('useWallet must be used within WalletProvider');
  }
  return context;
};

export const WalletProvider = ({ children }) => {
  const [account, setAccount] = useState(null);
  const [provider, setProvider] = useState(null);
  const [signer, setSigner] = useState(null);
  const [user, setUser] = useState(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const [network, setNetwork] = useState(null);

  // Check if wallet is already connected
  useEffect(() => {
    checkWalletConnection();
  }, []);

  // Listen for account changes
  useEffect(() => {
    if (window.ethereum) {
      window.ethereum.on('accountsChanged', handleAccountsChanged);
      window.ethereum.on('chainChanged', handleChainChanged);
      
      return () => {
        window.ethereum.removeListener('accountsChanged', handleAccountsChanged);
        window.ethereum.removeListener('chainChanged', handleChainChanged);
      };
    }
  }, []);

  const checkWalletConnection = async () => {
    if (window.ethereum) {
      try {
        const accounts = await window.ethereum.request({ method: 'eth_accounts' });
        if (accounts.length > 0) {
          await connectWallet();
        }
      } catch (error) {
        console.error('Error checking wallet connection:', error);
      }
    }
  };

  const handleAccountsChanged = (accounts) => {
    if (accounts.length === 0) {
      disconnectWallet();
    } else {
      connectWallet();
    }
  };

  const handleChainChanged = () => {
    window.location.reload();
  };

  const connectWallet = async () => {
    if (!window.ethereum) {
      alert('Please install MetaMask!');
      return;
    }

    setIsConnecting(true);
    try {
      // Request account access
      const accounts = await window.ethereum.request({
        method: 'eth_requestAccounts',
      });

      // Get provider and signer
      const providerInstance = new ethers.BrowserProvider(window.ethereum);
      const signerInstance = await providerInstance.getSigner();
      
      // Get network
      const networkInstance = await providerInstance.getNetwork();

      setAccount(accounts[0]);
      setProvider(providerInstance);
      setSigner(signerInstance);
      setNetwork(networkInstance);

      // Register or get user from backend
      try {
        const response = await api.get(`/users/${accounts[0]}`);
        setUser(response.data.user);
      } catch (error) {
        // User doesn't exist, will be registered when they select a role
        console.log('User not found, will register on role selection');
      }
    } catch (error) {
      console.error('Error connecting wallet:', error);
      alert('Failed to connect wallet');
    } finally {
      setIsConnecting(false);
    }
  };

  const disconnectWallet = () => {
    setAccount(null);
    setProvider(null);
    setSigner(null);
    setUser(null);
    setNetwork(null);
  };

  const registerUser = async (role, ngoData = null) => {
    try {
      const response = await api.post('/users/register', {
        walletAddress: account,
        role,
        ngoName: ngoData?.name,
        ngoDescription: ngoData?.description
      });
      setUser(response.data.user);
      return response.data.user;
    } catch (error) {
      console.error('Error registering user:', error);
      throw error;
    }
  };

  const value = {
    account,
    provider,
    signer,
    user,
    network,
    isConnecting,
    connectWallet,
    disconnectWallet,
    registerUser,
    refreshUser: async () => {
      if (account) {
        try {
          const response = await api.get(`/users/${account}`);
          setUser(response.data.user);
        } catch (error) {
          console.error('Error refreshing user:', error);
        }
      }
    }
  };

  return (
    <WalletContext.Provider value={value}>
      {children}
    </WalletContext.Provider>
  );
};

