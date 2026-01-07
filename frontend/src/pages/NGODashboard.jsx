import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useWallet } from '../contexts/WalletContext';
import { useAlert } from '../contexts/AlertContext';
import { Plus, Upload, Send, CheckCircle, XCircle, Lock, TrendingUp, FileText } from 'lucide-react';
import api from '../services/api';
import { Loader } from 'lucide-react';

const NGODashboard = () => {
  const { account, user, provider } = useWallet();
  const { showSuccess, showError } = useAlert();
  const [ngo, setNgo] = useState(null);
  const [milestones, setMilestones] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showProofModal, setShowProofModal] = useState(null);
  const [newMilestone, setNewMilestone] = useState({ amount: '', description: '' });
  const [proofFile, setProofFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [isCreating, setIsCreating] = useState(false);

  useEffect(() => {
    if (account) {
      loadData();
    }
  }, [account]);

  const loadData = async () => {
    setLoading(true);
    try {
      // Load NGO data
      const ngoResponse = await api.get(`/ngos/${account}`);
      setNgo(ngoResponse.data.ngo);
      setMilestones(ngoResponse.data.milestones || []);
    } catch (error) {
      console.error('Error loading NGO data:', error);
      showError('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateMilestone = async () => {
    if (!newMilestone.amount || !newMilestone.description) {
      showError('Please fill in all fields');
      return;
    }

    setIsCreating(true);
    try {
      // In production, this would call the contract first, then store in backend
      const milestoneId = milestones.length;
      
      await api.post('/milestones', {
        milestoneId,
        ngoAddress: account,
        amount: parseFloat(newMilestone.amount),
        description: newMilestone.description
      });

      showSuccess('Milestone created successfully!');
      setNewMilestone({ amount: '', description: '' });
      setShowCreateModal(false);
      loadData();
    } catch (error) {
      showError(error.message || 'Failed to create milestone');
    } finally {
      setIsCreating(false);
    }
  };

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        showError('File size must be less than 10MB');
        return;
      }
      setProofFile(file);
    }
  };

  const handleUploadProof = async (milestoneId) => {
    if (!proofFile) {
      showError('Please select a file');
      return;
    }

    setIsUploading(true);
    try {
      // Upload to IPFS
      const formData = new FormData();
      formData.append('file', proofFile);
      formData.append('uploadedBy', account);
      formData.append('type', 'expense-proof');

      const uploadResponse = await api.post('/ipfs/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });

      const ipfsHash = uploadResponse.data.ipfsHash;

      // Submit proof to milestone
      await api.put(`/milestones/${milestoneId}/submit-proof`, {
        ipfsHash
      });

      showSuccess('Expense proof uploaded successfully!');
      setProofFile(null);
      setShowProofModal(null);
      loadData();
    } catch (error) {
      showError(error.message || 'Failed to upload proof');
    } finally {
      setIsUploading(false);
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
        return 'bg-green-50 border-green-200';
      case 'rejected':
      case 'frozen':
        return 'bg-red-50 border-red-200';
      case 'pending':
        return 'bg-yellow-50 border-yellow-200';
      default:
        return 'bg-gray-50 border-gray-200';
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
          <h1 className="text-4xl font-bold text-gray-900 mb-2">NGO Dashboard</h1>
          <p className="text-gray-600">Manage milestones and track fund utilization</p>
        </motion.div>

        {/* Stats Cards */}
        {ngo && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="card"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Trust Score</p>
                  <p className="text-3xl font-bold text-gray-900">{ngo.trustScore}</p>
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
                  <p className="text-sm text-gray-600 mb-1">Total Released</p>
                  <p className="text-3xl font-bold text-gray-900">{ngo.totalReleased.toFixed(2)} ETH</p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-green-600" />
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
                  <p className="text-sm text-gray-600 mb-1">Total Frozen</p>
                  <p className="text-3xl font-bold text-gray-900">{ngo.totalFrozen.toFixed(2)} ETH</p>
                </div>
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                  <XCircle className="w-6 h-6 text-red-600" />
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="card"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Milestones</p>
                  <p className="text-3xl font-bold text-gray-900">{ngo.milestonesCount}</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <FileText className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </motion.div>
          </div>
        )}

        {/* Create Milestone Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mb-8"
        >
          <button
            onClick={() => setShowCreateModal(true)}
            className="btn-primary flex items-center space-x-2"
          >
            <Plus className="w-5 h-5" />
            <span>Create New Milestone</span>
          </button>
        </motion.div>

        {/* Milestones List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="card"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Your Milestones</h2>
          <div className="space-y-4">
            {milestones.length === 0 ? (
              <p className="text-gray-500 text-center py-8">No milestones yet. Create your first one!</p>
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
                      <p className="text-sm text-gray-600 mb-2">
                        Status: <span className="font-medium capitalize">{milestone.status}</span>
                      </p>
                      {milestone.ipfsHash && (
                        <a
                          href={`https://gateway.pinata.cloud/ipfs/${milestone.ipfsHash}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-primary-600 hover:text-primary-700 inline-flex items-center space-x-1"
                        >
                          <span>View Proof</span>
                        </a>
                      )}
                    </div>
                    <div className="flex flex-col space-y-2">
                      {milestone.status === 'pending' && !milestone.ipfsHash && (
                        <button
                          onClick={() => setShowProofModal(milestone.milestoneId)}
                          className="btn-secondary text-sm flex items-center space-x-2"
                        >
                          <Upload className="w-4 h-4" />
                          <span>Upload Proof</span>
                        </button>
                      )}
                      {milestone.status === 'pending' && milestone.ipfsHash && (
                        <div className="text-sm text-gray-600">
                          Awaiting verification
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </motion.div>

        {/* Create Milestone Modal */}
        {showCreateModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-xl p-6 max-w-md w-full"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Create Milestone</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Amount (ETH)
                  </label>
                  <input
                    type="number"
                    value={newMilestone.amount}
                    onChange={(e) => setNewMilestone({ ...newMilestone, amount: e.target.value })}
                    className="input-field"
                    placeholder="0.0"
                    step="0.001"
                    min="0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description
                  </label>
                  <textarea
                    value={newMilestone.description}
                    onChange={(e) => setNewMilestone({ ...newMilestone, description: e.target.value })}
                    className="input-field"
                    rows="4"
                    placeholder="Describe this milestone..."
                  />
                </div>
                <div className="flex space-x-3">
                  <button
                    onClick={() => {
                      setShowCreateModal(false);
                      setNewMilestone({ amount: '', description: '' });
                    }}
                    className="btn-secondary flex-1"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleCreateMilestone}
                    disabled={isCreating}
                    className="btn-primary flex-1 flex items-center justify-center space-x-2"
                  >
                    {isCreating ? (
                      <>
                        <Loader className="w-4 h-4 animate-spin" />
                        <span>Creating...</span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-4 h-4" />
                        <span>Create</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}

        {/* Upload Proof Modal */}
        {showProofModal !== null && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-xl p-6 max-w-md w-full"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Upload Expense Proof</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Select File (PDF, Image, etc.)
                  </label>
                  <input
                    type="file"
                    onChange={handleFileSelect}
                    className="input-field"
                    accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                  />
                  {proofFile && (
                    <p className="text-sm text-gray-600 mt-2">
                      Selected: {proofFile.name}
                    </p>
                  )}
                </div>
                <div className="flex space-x-3">
                  <button
                    onClick={() => {
                      setShowProofModal(null);
                      setProofFile(null);
                    }}
                    className="btn-secondary flex-1"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => handleUploadProof(showProofModal)}
                    disabled={isUploading || !proofFile}
                    className="btn-primary flex-1 flex items-center justify-center space-x-2"
                  >
                    {isUploading ? (
                      <>
                        <Loader className="w-4 h-4 animate-spin" />
                        <span>Uploading...</span>
                      </>
                    ) : (
                      <>
                        <Upload className="w-4 h-4" />
                        <span>Upload to IPFS</span>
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

export default NGODashboard;

