import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check for existing user on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser)); // eslint-disable-line react-hooks/set-state-in-effect
    }
    setIsLoading(false); // eslint-disable-line react-hooks/set-state-in-effect
  }, []);

  const login = (email) => {
    // Simulate authentication - in real app, this would call an API
    const mockUser = {
      id: Date.now().toString(),
      email: email,
      name: email.split('@')[0], // Simple name extraction
    };

    setUser(mockUser);
    localStorage.setItem('user', JSON.stringify(mockUser));
    return mockUser;
  };

  const signup = (name, email) => {
    // Simulate signup - in real app, this would call an API
    const mockUser = {
      id: Date.now().toString(),
      email: email,
      name: name,
    };

    setUser(mockUser);
    localStorage.setItem('user', JSON.stringify(mockUser));
    return mockUser;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  const value = {
    user,
    login,
    signup,
    logout,
    isLoading,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};