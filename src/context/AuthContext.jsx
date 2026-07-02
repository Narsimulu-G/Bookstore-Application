import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in via localStorage
    const savedUser = localStorage.getItem('bookstore_user');
    if (savedUser) {
      const parsedUser = JSON.parse(savedUser);
      setUser(parsedUser);
      setIsAuthenticated(true);
    }
    setLoading(false);
  }, []);

  const login = (email, password) => {
    // Simple mock authentication
    const mockUser = {
      name: email.split('@')[0],
      email: email,
      avatar: email.charAt(0).toUpperCase()
    };
    setUser(mockUser);
    setIsAuthenticated(true);
    localStorage.setItem('bookstore_user', JSON.stringify(mockUser));
    return true;
  };

  const register = (username, email, password) => {
    const mockUser = {
      name: username,
      email: email,
      avatar: username.charAt(0).toUpperCase()
    };
    setUser(mockUser);
    setIsAuthenticated(true);
    localStorage.setItem('bookstore_user', JSON.stringify(mockUser));
    return true;
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('bookstore_user');
  };

  const value = {
    user,
    isAuthenticated,
    loading,
    login,
    register,
    logout
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
