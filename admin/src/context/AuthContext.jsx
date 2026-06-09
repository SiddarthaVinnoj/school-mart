import React, { createContext, useState, useContext, useEffect } from 'react';
import { loginAdmin } from '../api/authApi';

const AuthContext = createContext({
  isAuthenticated: false,
  user: null,
  login: async () => ({}),
  logout: () => {},
  isLoading: true,
});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Clear any previously persisted admin session on page load so login is always required.
    localStorage.removeItem('adminAuth');
    localStorage.removeItem('token');
    setIsAuthenticated(false);
    setUser(null);
    setIsLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      console.log('Attempting login with:', email);
      const { data } = await loginAdmin({ email, password });
      console.log('Login response:', data);
      
      const userData = data.user;
      const token = data.token;
      setIsAuthenticated(true);
      setUser(userData);
      localStorage.setItem('adminAuth', JSON.stringify({ user: userData, token }));
      localStorage.setItem('token', token);
      return { success: true };
    } catch (error) {
      console.error('Login error:', error);
      
      // Handle different error types
      let errorMessage = 'Invalid credentials';
      
      if (error.response?.data?.message) {
        errorMessage = error.response.data.message;
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      return {
        success: false,
        message: errorMessage,
      };
    }
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUser(null);
    localStorage.removeItem('adminAuth');
    localStorage.removeItem('token');
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};
