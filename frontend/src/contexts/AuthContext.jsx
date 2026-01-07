import { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Check for mock user in localStorage
  useEffect(() => {
    const mockUser = localStorage.getItem('mockUser');
    if (mockUser) {
      const user = JSON.parse(mockUser);
      setCurrentUser(user);
      setUserData(user.userData);
    }
    setLoading(false);
  }, []);

  const signup = async (email, password, displayName = '') => {
    try {
      setError(null);
      setLoading(true);
      
      // Mock user creation
      const mockUser = {
        uid: 'mock-' + Date.now(),
        email,
        displayName: displayName || email.split('@')[0],
        photoURL: null,
        getIdToken: async () => 'mock-token-' + Date.now(),
      };

      const userData = {
        id: 'mock-id-' + Date.now(),
        firebaseUid: mockUser.uid,
        email,
        displayName: mockUser.displayName,
        photoURL: null,
        role: 'donor',
      };

      setCurrentUser(mockUser);
      setUserData(userData);
      localStorage.setItem('mockUser', JSON.stringify({ ...mockUser, userData }));
      
      return mockUser;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    try {
      setError(null);
      setLoading(true);
      
      // Mock login
      const mockUser = {
        uid: 'mock-' + Date.now(),
        email,
        displayName: email.split('@')[0],
        photoURL: null,
        getIdToken: async () => 'mock-token-' + Date.now(),
      };

      const userData = {
        id: 'mock-id-' + Date.now(),
        firebaseUid: mockUser.uid,
        email,
        displayName: mockUser.displayName,
        photoURL: null,
        role: 'donor',
      };

      setCurrentUser(mockUser);
      setUserData(userData);
      localStorage.setItem('mockUser', JSON.stringify({ ...mockUser, userData }));
      
      return mockUser;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const signInWithGoogle = async () => {
    try {
      setError(null);
      setLoading(true);
      
      // Mock Google login
      const mockUser = {
        uid: 'mock-google-' + Date.now(),
        email: 'user@gmail.com',
        displayName: 'Google User',
        photoURL: 'https://via.placeholder.com/150',
        getIdToken: async () => 'mock-token-' + Date.now(),
      };

      const userData = {
        id: 'mock-id-' + Date.now(),
        firebaseUid: mockUser.uid,
        email: mockUser.email,
        displayName: mockUser.displayName,
        photoURL: mockUser.photoURL,
        role: 'donor',
      };

      setCurrentUser(mockUser);
      setUserData(userData);
      localStorage.setItem('mockUser', JSON.stringify({ ...mockUser, userData }));
      
      return mockUser;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      setError(null);
      setCurrentUser(null);
      setUserData(null);
      localStorage.removeItem('mockUser');
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const updateUserRole = async (role) => {
    try {
      setError(null);
      const updated = { ...userData, role };
      setUserData(updated);
      
      const mockUserData = localStorage.getItem('mockUser');
      if (mockUserData) {
        const user = JSON.parse(mockUserData);
        user.userData.role = role;
        localStorage.setItem('mockUser', JSON.stringify(user));
      }
      
      return updated;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const value = {
    currentUser,
    userData,
    loading,
    error,
    signup,
    login,
    signInWithGoogle,
    logout,
    updateUserRole,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
