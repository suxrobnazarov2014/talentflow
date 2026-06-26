import React, { createContext, useContext, useState, useEffect } from 'react';
import { authAPI, usersAPI } from '../services/api';
import toast from 'react-hot-toast';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [theme, setTheme] = useState(() => localStorage.getItem('tf_theme') || 'light');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('tf_theme', theme);
  }, [theme]);

  useEffect(() => {
    const token = localStorage.getItem('tf_token');
    const saved = localStorage.getItem('tf_user');
    if (token && saved) {
      try { setUser(JSON.parse(saved)); } catch {}
      usersAPI.me().then(r => {
        setUser(r.data);
        localStorage.setItem('tf_user', JSON.stringify(r.data));
      }).catch(() => {
        localStorage.removeItem('tf_token');
        localStorage.removeItem('tf_user');
        setUser(null);
      }).finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  const login = async (email, password) => {
    const { data } = await authAPI.login({ email, password });
    localStorage.setItem('tf_token', data.token);
    localStorage.setItem('tf_user', JSON.stringify(data.user));
    setUser(data.user);
    toast.success(`Welcome back, ${data.user.name}!`);
    return data;
  };

  const signup = async (formData) => {
    const { data } = await authAPI.signup(formData);
    localStorage.setItem('tf_token', data.token);
    localStorage.setItem('tf_user', JSON.stringify(data.user));
    setUser(data.user);
    toast.success('Account created successfully!');
    return data;
  };

  const loginWithGoogle = async (googleData) => {
    const { data } = await authAPI.google(googleData);
    localStorage.setItem('tf_token', data.token);
    localStorage.setItem('tf_user', JSON.stringify(data.user));
    setUser(data.user);
    toast.success('Signed in with Google!');
    return data;
  };

  const loginWithApple = async (appleData) => {
    const { data } = await authAPI.apple(appleData);
    localStorage.setItem('tf_token', data.token);
    localStorage.setItem('tf_user', JSON.stringify(data.user));
    setUser(data.user);
    toast.success('Signed in with Apple!');
    return data;
  };

  const logout = () => {
    localStorage.removeItem('tf_token');
    localStorage.removeItem('tf_user');
    setUser(null);
    toast.success('Logged out successfully');
  };

  const updateUser = (updated) => {
    setUser(updated);
    localStorage.setItem('tf_user', JSON.stringify(updated));
  };

  const toggleTheme = () => setTheme(t => t === 'light' ? 'dark' : 'light');

  return (
    <AuthContext.Provider value={{ user, loading, theme, login, signup, loginWithGoogle, loginWithApple, logout, updateUser, toggleTheme }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
