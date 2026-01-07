import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useWallet } from '../contexts/WalletContext';
import { useAlert } from '../contexts/AlertContext';
import { CheckCircle, XCircle, Clock, FileText, ExternalLink, Loader } from 'lucide-react';
import api from '../services/api';

const ValidatorDashboard = () => {
  const { account } = useWallet();
  const { showSuccess, showError } = useAlert();
  const [milestones, setMilestones] = useState([]);
  const [loading, setLoading] = useState(true);
  const [verifyingId, setVerifyingId] = useState(null);
  const [rejectionReason, setRejectionReason] = useState('');
  const [showRejectModal, setShowRejectModal] = useState(null);

  useEffect(() => {
    loadMilestones();
  }, []);

  const loadMilestones = async () => {
    setLoading(true);
    try {
      const response = await api.get('/milestones?status=pending');
      setMilestones(response.data.milestones || []);
    } catch (error) {
      console.error('Error loading milestones:', error);
      showError('Failed to load milestones');
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (milestoneId) => {
    setVerifyingId(milestoneId);
    try {
      // In production, this would call the contract first
      const mockTxHash = '0x' + Math.random().toString(16).substr(2, 64);
      const mockBlockNumber = Math.floor(Math.random() * 1000000);

      await api.put(`/milestones/${milestoneId}/verify`, {
        action: 'approve',
        validatorAddress: account,
        transactionHash: mockTxHash,
        blockNumber: mockBlockNumber
      });

      // Store transaction
      await api.post('/transactions', {
        transactionHash: mockTxHash,
        blockNumber: mockBlockNumber,
        from: account,
        to: '0xContractAddress',
        value: '0',
        valueInEth: 0,
        type: 'milestone_approved',
        milestoneId,
        timestamp: Math.floor(Date.now() / 1000),
        status: 'confirmed'
      });

      showSuccess('Milestone approved! Funds released.');
      loadMilestones();
    } catch (error) {
      showError(error.message || 'Failed to approve milestone');
    } finally {
      setVerifyingId(null);
    }
  };

  const handleReject = async (milestoneId) => {
    if (!rejectionReason.trim()) {
      showError('Please provide a rejection reason');
      return;
    }

    setVerifyingId(milestoneId);
    try {
      const mockTxHash = '0x' + Math.random().toString(16).substr(2, 64);
      const mockBlockNumber = Math.floor(Math.random() * 1000000);

      await api.put(`/milestones/${milestoneId}/verify`, {
        action: 'reject',
        validatorAddress: account,
        rejectionReason,
        transactionHash: mockTxHash,
        blockNumber: mockBlockNumber
      });

      // Store transaction
      await api.post('/transactions', {
        transactionHash: mockTxHash,
        blockNumber: mockBlockNumber,
        from: account,
        to: '0xContractAddress',
        value: '0',
        valueInEth: 0,
        type: 'milestone_rejected',
        milestoneId,
        timestamp: Math.floor(Date.now() / 1000),
        status: 'confirmed'
      });

      showSuccess('Milestone rejected. Funds frozen.');
      setRejectionReason('');
      setShowRejectModal(null);
      loadMilestones();
    } catch (error) {
      showError(error.message || 'Failed to reject milestone');
    } finally {
      setVerifyingId(null);
    }
  };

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
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Validator Dashboard</h1>
          <p className="text-gray-600">Review and verify milestone submissions</p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="card mb-8"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Pending Verifications</p>
              <p className="text-3xl font-bold text-gray-900">{milestones.length}</p>
            </div>
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
        </motion.div>

        {/* Milestones Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="card"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Pending Milestones</h2>
          
          {milestones.length === 0 ? (
            <div className="text-center py-12">
              <Clock className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 text-lg">No pending milestones</p>
              <p className="text-gray-400 text-sm mt-2">All milestones have been verified</p>
            </div>
          ) : (
            <div className="space-y-6">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={milestone._id || index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="border-2 border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <Clock className="w-5 h-5 text-yellow-500" />
                        <h3 className="text-lg font-semibold text-gray-900">
                          {milestone.description}
                        </h3>
                      </div>
                      <div className="grid grid-cols-2 gap-4 mt-4">
                        <div>
                          <p className="text-sm text-gray-600">Amount</p>
                          <p className="text-lg font-bold text-gray-900">{milestone.amount} ETH</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">NGO</p>
                          <p className="text-sm font-medium text-gray-900">
                            {milestone.ngoAddress?.slice(0, 10)}...
                          </p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">Created</p>
                          <p className="text-sm text-gray-900">
                            {new Date(milestone.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">Status</p>
                          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                            Pending Verification
                          </span>
                        </div>
                      </div>
                      
                      {milestone.ipfsHash ? (
                        <div className="mt-4">
                          <a
                            href={`https://gateway.pinata.cloud/ipfs/${milestone.ipfsHash}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center space-x-2 text-primary-600 hover:text-primary-700 text-sm font-medium"
                          >
                            <FileText className="w-4 h-4" />
                            <span>View Expense Proof on IPFS</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                      ) : (
                        <div className="mt-4">
                          <span className="text-sm text-yellow-600 flex items-center space-x-1">
                            <Clock className="w-4 h-4" />
                            <span>Awaiting expense proof submission</span>
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {milestone.ipfsHash && (
                    <div className="flex space-x-3 pt-4 border-t border-gray-200">
                      <button
                        onClick={() => handleApprove(milestone.milestoneId)}
                        disabled={verifyingId === milestone.milestoneId}
                        className="flex-1 btn-primary flex items-center justify-center space-x-2"
                      >
                        {verifyingId === milestone.milestoneId ? (
                          <>
                            <Loader className="w-4 h-4 animate-spin" />
                            <span>Processing...</span>
                          </>
                        ) : (
                          <>
                            <CheckCircle className="w-4 h-4" />
                            <span>Approve & Release Funds</span>
                          </>
                        )}
                      </button>
                      <button
                        onClick={() => setShowRejectModal(milestone.milestoneId)}
                        disabled={verifyingId === milestone.milestoneId}
                        className="flex-1 bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-lg transition-all flex items-center justify-center space-x-2"
                      >
                        <XCircle className="w-4 h-4" />
                        <span>Reject & Freeze</span>
                      </button>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>

        {/* Rejection Modal */}
        {showRejectModal !== null && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-xl p-6 max-w-md w-full"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Reject Milestone</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Rejection Reason *
                  </label>
                  <textarea
                    value={rejectionReason}
                    onChange={(e) => setRejectionReason(e.target.value)}
                    className="input-field"
                    rows="4"
                    placeholder="Explain why this milestone is being rejected..."
                  />
                </div>
                <div className="flex space-x-3">
                  <button
                    onClick={() => {
                      setShowRejectModal(null);
                      setRejectionReason('');
                    }}
                    className="btn-secondary flex-1"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => handleReject(showRejectModal)}
                    disabled={!rejectionReason.trim() || verifyingId === showRejectModal}
                    className="flex-1 bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-lg transition-all flex items-center justify-center space-x-2"
                  >
                    {verifyingId === showRejectModal ? (
                      <>
                        <Loader className="w-4 h-4 animate-spin" />
                        <span>Processing...</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4" />
                        <span>Reject</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ValidatorDashboard;

