import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useWallet } from '../contexts/WalletContext';
import { useAlert } from '../contexts/AlertContext';
import { Wallet, CheckCircle, AlertCircle, Loader } from 'lucide-react';
import api from '../services/api';

const WalletConnect = () => {
  const navigate = useNavigate();
  const { account, connectWallet, isConnecting, registerUser, user } = useWallet();
  const { showSuccess, showError } = useAlert();
  const [selectedRole, setSelectedRole] = useState(null);
  const [ngoData, setNgoData] = useState({ name: '', description: '' });
  const [isRegistering, setIsRegistering] = useState(false);
  const [networkInfo, setNetworkInfo] = useState(null);

  useEffect(() => {
    if (account && user) {
      // Redirect based on role
      if (user.role === 'donor') navigate('/donor');
      else if (user.role === 'ngo') navigate('/ngo');
      else if (user.role === 'validator') navigate('/validator');
    }
  }, [account, user, navigate]);

  useEffect(() => {
    if (account && window.ethereum) {
      checkNetwork();
    }
  }, [account]);

  const checkNetwork = async () => {
    try {
      const chainId = await window.ethereum.request({ method: 'eth_chainId' });
      const networkMap = {
        '0x1': 'Ethereum Mainnet',
        '0x5': 'Goerli Testnet',
        '0xaa36a7': 'Sepolia Testnet',
        '0x13881': 'Mumbai Testnet',
        '0x89': 'Polygon Mainnet'
      };
      setNetworkInfo({
        chainId,
        name: networkMap[chainId] || `Chain ${parseInt(chainId, 16)}`
      });
    } catch (error) {
      console.error('Error checking network:', error);
    }
  };

  const handleConnect = async () => {
    try {
      await connectWallet();
      showSuccess('Wallet connected successfully!');
    } catch (error) {
      showError('Failed to connect wallet');
    }
  };

  const handleRoleSelect = async () => {
    if (!selectedRole) {
      showError('Please select a role');
      return;
    }

    if (selectedRole === 'ngo' && !ngoData.name.trim()) {
      showError('Please enter NGO name');
      return;
    }

    setIsRegistering(true);
    try {
      await registerUser(selectedRole, selectedRole === 'ngo' ? ngoData : null);
      showSuccess(`Registered as ${selectedRole}!`);
      
      // Redirect based on role
      setTimeout(() => {
        if (selectedRole === 'donor') navigate('/donor');
        else if (selectedRole === 'ngo') navigate('/ngo');
        else if (selectedRole === 'validator') navigate('/validator');
      }, 1000);
    } catch (error) {
      showError(error.message || 'Failed to register user');
    } finally {
      setIsRegistering(false);
    }
  };

  const roles = [
    {
      id: 'donor',
      title: 'Donor',
      description: 'Contribute funds and track utilization',
      icon: '💰'
    },
    {
      id: 'ngo',
      title: 'NGO',
      description: 'Create milestones and submit expense proofs',
      icon: '🏥'
    },
    {
      id: 'validator',
      title: 'Validator',
      description: 'Verify milestones and approve fund releases',
      icon: '✅'
    }
  ];

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Connect Your Wallet
          </h1>
          <p className="text-xl text-gray-600">
            Get started with transparent fund tracking
          </p>
        </motion.div>

        {/* Wallet Connection Step */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="card mb-8"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Step 1: Connect Wallet</h2>
            {account && (
              <div className="flex items-center space-x-2 text-green-600">
                <CheckCircle className="w-5 h-5" />
                <span className="font-medium">Connected</span>
              </div>
            )}
          </div>

          {!account ? (
            <div>
              <p className="text-gray-600 mb-4">
                Connect your MetaMask wallet to get started. Make sure you have MetaMask installed.
              </p>
              <button
                onClick={handleConnect}
                disabled={isConnecting}
                className="btn-primary flex items-center space-x-2 mx-auto"
              >
                {isConnecting ? (
                  <>
                    <Loader className="w-5 h-5 animate-spin" />
                    <span>Connecting...</span>
                  </>
                ) : (
                  <>
                    <Wallet className="w-5 h-5" />
                    <span>Connect MetaMask</span>
                  </>
                )}
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="bg-primary-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">Wallet Address</p>
                <p className="font-mono text-primary-700 font-semibold">{account}</p>
              </div>
              {networkInfo && (
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Network</p>
                  <p className="font-medium text-gray-900">{networkInfo.name}</p>
                </div>
              )}
            </div>
          )}
        </motion.div>

        {/* Role Selection Step */}
        {account && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="card"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Step 2: Select Your Role</h2>
              {user && (
                <div className="flex items-center space-x-2 text-green-600">
                  <CheckCircle className="w-5 h-5" />
                  <span className="font-medium">Registered as {user.role}</span>
                </div>
              )}
            </div>

            {!user ? (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {roles.map((role) => (
                    <motion.button
                      key={role.id}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setSelectedRole(role.id)}
                      className={`p-6 rounded-xl border-2 transition-all text-left ${
                        selectedRole === role.id
                          ? 'border-primary-500 bg-primary-50'
                          : 'border-gray-200 hover:border-primary-300'
                      }`}
                    >
                      <div className="text-4xl mb-3">{role.icon}</div>
                      <h3 className="text-lg font-bold text-gray-900 mb-2">{role.title}</h3>
                      <p className="text-sm text-gray-600">{role.description}</p>
                      {selectedRole === role.id && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="mt-3"
                        >
                          <CheckCircle className="w-5 h-5 text-primary-600" />
                        </motion.div>
                      )}
                    </motion.button>
                  ))}
                </div>

                {selectedRole === 'ngo' && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="space-y-4 bg-gray-50 p-6 rounded-lg"
                  >
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        NGO Name *
                      </label>
                      <input
                        type="text"
                        value={ngoData.name}
                        onChange={(e) => setNgoData({ ...ngoData, name: e.target.value })}
                        className="input-field"
                        placeholder="Enter NGO name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Description
                      </label>
                      <textarea
                        value={ngoData.description}
                        onChange={(e) => setNgoData({ ...ngoData, description: e.target.value })}
                        className="input-field"
                        rows="3"
                        placeholder="Enter NGO description"
                      />
                    </div>
                  </motion.div>
                )}

                <button
                  onClick={handleRoleSelect}
                  disabled={isRegistering || !selectedRole}
                  className="btn-primary w-full flex items-center justify-center space-x-2"
                >
                  {isRegistering ? (
                    <>
                      <Loader className="w-5 h-5 animate-spin" />
                      <span>Registering...</span>
                    </>
                  ) : (
                    <>
                      <span>Complete Registration</span>
                      <CheckCircle className="w-5 h-5" />
                    </>
                  )}
                </button>
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-gray-600 mb-4">
                  You are registered as <span className="font-semibold text-primary-600">{user.role}</span>
                </p>
                <button
                  onClick={() => {
                    if (user.role === 'donor') navigate('/donor');
                    else if (user.role === 'ngo') navigate('/ngo');
                    else if (user.role === 'validator') navigate('/validator');
                  }}
                  className="btn-primary"
                >
                  Go to Dashboard
                </button>
              </div>
            )}
          </motion.div>
        )}

        {/* MetaMask Installation Notice */}
        {!window.ethereum && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="card bg-yellow-50 border-yellow-200 mt-8"
          >
            <div className="flex items-start space-x-3">
              <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-yellow-900 mb-1">MetaMask Not Detected</h3>
                <p className="text-sm text-yellow-800 mb-3">
                  Please install MetaMask browser extension to continue.
                </p>
                <a
                  href="https://metamask.io/download/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-600 hover:text-primary-700 font-medium text-sm"
                >
                  Install MetaMask →
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default WalletConnect;

