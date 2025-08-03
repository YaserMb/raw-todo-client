import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getToken, setToken, clearToken } from '../utils/token';

const AuthContext = React.createContext();

const AuthProvider = ({ children }) => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = getToken();
    if (token) {
      setUser({ token });
    }
    setLoading(false);
  }, []);

  const login = (token, userData) => {
    setToken(token);
    setUser({ token, ...userData });
    navigate('/');
  };

  const logout = (userId) => {localStorage.removeItem(`todo_tasks_backup_${userId}`);
    clearToken();
    setUser(null);
    navigate('/login');
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export { AuthContext, AuthProvider };