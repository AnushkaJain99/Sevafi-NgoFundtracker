import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useAlert } from '../contexts/AlertContext';
import { Heart, Building2, CheckCircle, Loader } from 'lucide-react';

const RoleSelection = () => {
  const [selectedRole, setSelectedRole] = useState(null);
  const [loading, setLoading] = useState(false);
  const { updateUserRole } = useAuth();
  const { showError, showSuccess } = useAlert();
  const navigate = useNavigate();

  const roles = [
    {
      id: 'donor',
      name: 'Donor',
      description: 'Contribute funds to support NGO initiatives',
      icon: Heart,
      color: 'from-pink-500 to-rose-500',
    },
    {
      id: 'ngo',
      name: 'NGO',
      description: 'Create and manage fundraising campaigns',
      icon: Building2,
      color: 'from-blue-500 to-cyan-500',
    },
    {
      id: 'validator',
      name: 'Validator',
      description: 'Verify and approve milestone completions',
      icon: CheckCircle,
      color: 'from-green-500 to-emerald-500',
    },
  ];

  const handleRoleSelect = async (roleId) => {
    setLoading(true);
    try {
      await updateUserRole(roleId);
      showSuccess(`Role set to ${roleId}`);
      navigate('/');
    } catch (error) {
      showError(error.message || 'Failed to set role');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 px-4 py-8">
      <div className="w-full max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-3">
            Choose Your Role
          </h1>
          <p className="text-gray-600 text-lg">
            Select how you'd like to participate in SevaFi
          </p>
        </div>

        {/* Role Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {roles.map((role) => {
            const Icon = role.icon;
            const isSelected = selectedRole === role.id;

            return (
              <button
                key={role.id}
                onClick={() => setSelectedRole(role.id)}
                disabled={loading}
                className={`relative p-6 rounded-2xl transition-all duration-300 ${
                  isSelected
                    ? 'ring-2 ring-primary-500 shadow-xl scale-105'
                    : 'bg-white shadow-lg hover:shadow-xl'
                } disabled:opacity-50 disabled:cursor-not-allowed`}
              >
                {/* Background gradient for selected */}
                {isSelected && (
                  <div className={`absolute inset-0 bg-gradient-to-br ${role.color} opacity-5 rounded-2xl`}></div>
                )}

                <div className="relative">
                  {/* Icon */}
                  <div
                    className={`w-16 h-16 rounded-full bg-gradient-to-br ${role.color} flex items-center justify-center mb-4 mx-auto`}
                  >
                    <Icon className="w-8 h-8 text-white" />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{role.name}</h3>
                  <p className="text-gray-600 text-sm mb-4">{role.description}</p>

                  {/* Select Button */}
                  <button
                    onClick={() => handleRoleSelect(role.id)}
                    disabled={loading || !isSelected}
                    className={`w-full py-2 rounded-lg font-semibold transition-all ${
                      isSelected
                        ? 'bg-gradient-to-r from-primary-600 to-primary-700 text-white hover:shadow-lg'
                        : 'bg-gray-100 text-gray-600 cursor-default'
                    } disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2`}
                  >
                    {loading && isSelected && <Loader className="w-4 h-4 animate-spin" />}
                    {isSelected ? 'Confirm' : 'Select'}
                  </button>
                </div>
              </button>
            );
          })}
        </div>

        {/* Info */}
        <p className="text-center text-gray-500 text-sm mt-8">
          You can change your role anytime from your profile settings
        </p>
      </div>
    </div>
  );
};

export default RoleSelection;
