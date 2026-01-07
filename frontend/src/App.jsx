import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { WalletProvider } from './contexts/WalletContext';
import { AlertProvider } from './contexts/AlertContext';
import { AuthProvider } from './contexts/AuthContext';
import LandingPage from './pages/LandingPage';
import FeatureDetail from './pages/FeatureDetail';
import WalletConnect from './pages/WalletConnect';
import DonorDashboard from './pages/DonorDashboard';
import NGODashboard from './pages/NGODashboard';
import ValidatorDashboard from './pages/ValidatorDashboard';
import Login from './pages/Login';
import Signup from './pages/Signup';
import RoleSelection from './pages/RoleSelection';
import Layout from './components/Layout';
import GlobalAlerts from './components/GlobalAlerts';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <AuthProvider>
      <WalletProvider>
        <AlertProvider>
          <Router>
            <Layout>
              <GlobalAlerts />
              <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/role-selection" element={<ProtectedRoute><RoleSelection /></ProtectedRoute>} />
                <Route path="/" element={<LandingPage />} />
                <Route path="/feature/:featureName" element={<FeatureDetail />} />
                <Route path="/connect" element={<ProtectedRoute><WalletConnect /></ProtectedRoute>} />
                <Route path="/donor" element={<ProtectedRoute requiredRole="donor"><DonorDashboard /></ProtectedRoute>} />
                <Route path="/ngo" element={<ProtectedRoute requiredRole="ngo"><NGODashboard /></ProtectedRoute>} />
                <Route path="/validator" element={<ProtectedRoute requiredRole="validator"><ValidatorDashboard /></ProtectedRoute>} />
              </Routes>
            </Layout>
          </Router>
        </AlertProvider>
      </WalletProvider>
    </AuthProvider>
  );
}

export default App;

