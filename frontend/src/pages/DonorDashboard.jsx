import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useWallet } from '../contexts/WalletContext';
import { useAlert } from '../contexts/AlertContext';
import { TrendingUp, Lock, CheckCircle, XCircle, ExternalLink, Loader } from 'lucide-react';
import { getContractStats, getDonations, getMilestone } from '../services/contractService';
import api from '../services/api';
import { ethers } from 'ethers';

const DonorDashboard = () => {
  const { account, provider, user } = useWallet();
  const { showError } = useAlert();
  const [stats, setStats] = useState(null);
  const [donations, setDonations] = useState([]);
  const [milestones, setMilestones] = useState([]);
  const [loading, setLoading] = useState(true);
  const [donationAmount, setDonationAmount] = useState('');
  const [isDonating, setIsDonating] = useState(false);

  useEffect(() => {
    if (account && provider) {
      loadData();
    }
  }, [account, provider]);

  const loadData = async () => {
    setLoading(true);
    try {
      // Load contract stats
      if (provider) {
        try {
          const contractStats = await getContractStats(provider);
          setStats(contractStats);
        } catch (error) {
          console.error('Error loading contract stats:', error);
        }

        // Load donations
        try {
          const donationsData = await getDonations(provider);
          const userDonations = donationsData.filter(d => 
            d.donor.toLowerCase() === account.toLowerCase()
          );
          setDonations(userDonations);
        } catch (error) {
          console.error('Error loading donations:', error);
        }
      }

      // Load milestones from API
      try {
        const response = await api.get('/milestones');
        setMilestones(response.data.milestones || []);
      } catch (error) {
        console.error('Error loading milestones:', error);
      }
    } catch (error) {
      showError('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const handleDonate = async () => {
    if (!donationAmount || parseFloat(donationAmount) <= 0) {
      showError('Please enter a valid donation amount');
      return;
    }

    setIsDonating(true);
    try {
      // In production, this would call the contract
      // For demo, we'll simulate it
      const mockTx = {
        hash: '0x' + Math.random().toString(16).substr(2, 64),
        blockNumber: Math.floor(Math.random() * 1000000)
      };

      // Store transaction in backend
      await api.post('/transactions', {
        transactionHash: mockTx.hash,
        blockNumber: mockTx.blockNumber,
        from: account,
        to: '0xContractAddress',
        value: ethers.parseEther(donationAmount).toString(),
        valueInEth: parseFloat(donationAmount),
        type: 'donation',
        timestamp: Math.floor(Date.now() / 1000),
        status: 'confirmed'
      });

      setDonationAmount('');
      showError('Donation successful! (Demo mode)');
      loadData();
    } catch (error) {
      showError(error.message || 'Failed to process donation');
    } finally {
      setIsDonating(false);
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'approved':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'rejected':
      case 'frozen':
        return <XCircle className="w-5 h-5 text-red-500" />;
      case 'pending':
        return <Lock className="w-5 h-5 text-yellow-500" />;
      default:
        return <Lock className="w-5 h-5 text-gray-500" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'approved':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'rejected':
      case 'frozen':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const totalDonated = donations.reduce((sum, d) => sum + parseFloat(d.amount || 0), 0);
  const utilizationRate = stats ? (parseFloat(stats.totalReleased) / parseFloat(stats.totalDonations)) * 100 : 0;

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader className="w-8 h-8 animate-spin text-primary-600" />
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Donor Dashboard</h1>
          <p className="text-gray-600">Track your donations and their impact</p>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="card"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Donated</p>
                <p className="text-3xl font-bold text-gray-900">{totalDonated.toFixed(4)} ETH</p>
              </div>
              <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-primary-600" />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="card"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Fund Utilization</p>
                <p className="text-3xl font-bold text-gray-900">{utilizationRate.toFixed(1)}%</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
            </div>
            <div className="mt-4">
              <div className="w-full bg-gray-200 rounded-full h-2">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${utilizationRate}%` }}
                  transition={{ duration: 1 }}
                  className="bg-green-500 h-2 rounded-full"
                />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="card"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Active Milestones</p>
                <p className="text-3xl font-bold text-gray-900">{milestones.length}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Lock className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Donate Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="card mb-8"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Make a Donation</h2>
          <div className="flex flex-col sm:flex-row gap-4">
            <input
              type="number"
              value={donationAmount}
              onChange={(e) => setDonationAmount(e.target.value)}
              placeholder="Amount in ETH"
              className="input-field flex-1"
              step="0.001"
              min="0"
            />
            <button
              onClick={handleDonate}
              disabled={isDonating}
              className="btn-primary flex items-center justify-center space-x-2"
            >
              {isDonating ? (
                <>
                  <Loader className="w-5 h-5 animate-spin" />
                  <span>Processing...</span>
                </>
              ) : (
                <span>Donate</span>
              )}
            </button>
          </div>
        </motion.div>

        {/* Milestones Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="card mb-8"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Fund Utilization Milestones</h2>
          <div className="space-y-4">
            {milestones.length === 0 ? (
              <p className="text-gray-500 text-center py-8">No milestones yet</p>
            ) : (
              milestones.map((milestone, index) => (
                <motion.div
                  key={milestone._id || index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`border-2 rounded-lg p-6 ${getStatusColor(milestone.status)}`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        {getStatusIcon(milestone.status)}
                        <h3 className="text-lg font-semibold">{milestone.description}</h3>
                      </div>
                      <p className="text-sm mb-2">
                        Amount: <span className="font-semibold">{milestone.amount} ETH</span>
                      </p>
                      {milestone.ipfsHash && (
                        <a
                          href={`https://gateway.pinata.cloud/ipfs/${milestone.ipfsHash}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-primary-600 hover:text-primary-700 flex items-center space-x-1"
                        >
                          <span>View Expense Proof</span>
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium capitalize">{milestone.status}</p>
                      {milestone.transactionHash && (
                        <a
                          href={`https://etherscan.io/tx/${milestone.transactionHash}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-primary-600 hover:text-primary-700 flex items-center space-x-1 mt-1"
                        >
                          <span>View TX</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </motion.div>

        {/* Blockchain Proof Panel */}
        {donations.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="card"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Your Impact</h2>
            <div className="space-y-4">
              {donations.slice(0, 5).map((donation, index) => (
                <div key={index} className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-gray-900">{donation.amount} ETH</p>
                      <p className="text-sm text-gray-600">
                        {new Date(parseInt(donation.timestamp) * 1000).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-500">Blockchain Verified</p>
                      <CheckCircle className="w-5 h-5 text-green-500 mx-auto mt-1" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default DonorDashboard;

