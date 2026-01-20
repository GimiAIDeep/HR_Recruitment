// src/hooks/useAuth.js
import { useState, useEffect } from 'react';
import { toast } from 'react-hot-toast';

export const useAuth = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = JSON.parse(localStorage.getItem('hr_user'));
    if (savedUser) {
      setIsAuthenticated(true);
      setUser(savedUser);
    }
  }, []);

  const login = (email, password) => {
    // Simple authentication - in production, use proper auth
    const users = JSON.parse(localStorage.getItem('hr_users') || '[]');
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
      setIsAuthenticated(true);
      setUser({ email: user.email, name: user.name });
      localStorage.setItem('hr_user', JSON.stringify({ email: user.email, name: user.name }));
      toast.success('Login successful!');
      return true;
    } else {
      toast.error('Invalid credentials');
      return false;
    }
  };

  const signup = (name, email, password) => {
    const users = JSON.parse(localStorage.getItem('hr_users') || '[]');
    
    if (users.some(u => u.email === email)) {
      toast.error('Email already registered');
      return false;
    }

    users.push({ name, email, password });
    localStorage.setItem('hr_users', JSON.stringify(users));
    
    setIsAuthenticated(true);
    setUser({ email, name });
    localStorage.setItem('hr_user', JSON.stringify({ email, name }));
    
    toast.success('Account created successfully!');
    return true;
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUser(null);
    localStorage.removeItem('hr_user');
    toast.success('Logged out successfully');
  };

  return { isAuthenticated, user, login, signup, logout };
};