import { Link, useLocation } from 'react-router-dom';
import { useWallet } from '../contexts/WalletContext';
import { useAuth } from '../contexts/AuthContext';
import { Wallet, LogOut, Home, User } from 'lucide-react';

const Layout = ({ children }) => {
  const location = useLocation();
  const { account, disconnectWallet, user } = useWallet();
  const { currentUser, userData, logout } = useAuth();

  const isActive = (path) => location.pathname === path;

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className="bg-white shadow-lg border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-3">
              <img 
                src="/sevafi-logo.svg" 
                alt="SevaFi Logo" 
                className="w-10 h-10"
              />
              <div className="flex flex-col leading-tight">
                <span className="text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  SevaFi
                </span>
                <span className="text-xs text-gray-500 font-semibold">Service Meets Blockchain</span>
              </div>
            </Link>

            {/* Navigation Links */}
            <div className="hidden md:flex items-center space-x-1">
              <Link
                to="/"
                className={`px-4 py-2 rounded-lg transition-colors ${
                  isActive('/') ? 'bg-primary-100 text-primary-700' : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <Home className="w-4 h-4 inline mr-2" />
                Home
              </Link>
              {currentUser && userData && (
                <>
                  {userData.role === 'donor' && (
                    <Link
                      to="/donor"
                      className={`px-4 py-2 rounded-lg transition-colors ${
                        isActive('/donor') ? 'bg-primary-100 text-primary-700' : 'text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      Donor Dashboard
                    </Link>
                  )}
                  {userData.role === 'ngo' && (
                    <Link
                      to="/ngo"
                      className={`px-4 py-2 rounded-lg transition-colors ${
                        isActive('/ngo') ? 'bg-primary-100 text-primary-700' : 'text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      NGO Dashboard
                    </Link>
                  )}
                  {userData.role === 'validator' && (
                    <Link
                      to="/validator"
                      className={`px-4 py-2 rounded-lg transition-colors ${
                        isActive('/validator') ? 'bg-primary-100 text-primary-700' : 'text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      Validator Dashboard
                    </Link>
                  )}
                </>
              )}
            </div>

            {/* Right Section */}
            <div className="flex items-center space-x-4">
              {currentUser ? (
                <div className="flex items-center space-x-3">
                  {/* User Profile */}
                  <div className="hidden sm:flex items-center space-x-2 bg-primary-50 px-3 py-2 rounded-lg">
                    {userData?.photoURL ? (
                      <img 
                        src={userData.photoURL} 
                        alt={userData.displayName}
                        className="w-6 h-6 rounded-full"
                      />
                    ) : (
                      <User className="w-4 h-4 text-primary-600" />
                    )}
                    <span className="text-sm font-medium text-primary-700">
                      {userData?.displayName || 'User'}
                    </span>
                  </div>
                  {/* Logout Button */}
                  <button
                    onClick={handleLogout}
                    className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    <span className="hidden sm:inline">Logout</span>
                  </button>
                </div>
              ) : (
                <div className="flex items-center space-x-2">
                  <Link
                    to="/login"
                    className="px-4 py-2 text-primary-600 font-semibold hover:bg-primary-50 rounded-lg transition-colors"
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/signup"
                    className="px-4 py-2 bg-gradient-to-r from-primary-600 to-primary-700 text-white font-semibold rounded-lg hover:shadow-lg transition-all"
                  >
                    Sign Up
                  </Link>
                </div>
              )}

              {/* Wallet Connection */}
              {account && (
                <div className="flex items-center space-x-3 border-l border-gray-200 pl-4">
                  <div className="hidden sm:flex items-center space-x-2 bg-primary-50 px-4 py-2 rounded-lg">
                    <Wallet className="w-4 h-4 text-primary-600" />
                    <span className="text-sm font-medium text-primary-700">
                      {account.slice(0, 6)}...{account.slice(-4)}
                    </span>
                  </div>
                  <button
                    onClick={disconnectWallet}
                    className="text-gray-600 hover:text-gray-900 transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-gray-400">
              SevaFi - Service Meets Blockchain
            </p>
            <p className="text-gray-500 text-sm mt-2">
              © 2024 SevaFi. Transparent NGO fund tracking powered by blockchain.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;

