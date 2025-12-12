import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '../types';
import { mockUsers } from '../data/mockData';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  register: (username: string, email: string, password: string) => Promise<boolean>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  
  // Check for saved user in localStorage on initial load
  useEffect(() => {
    const savedUser = localStorage.getItem('quizzy_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setIsAuthenticated(true);
    }
  }, []);

  // Mock login function
  const login = async (email: string, _password: string): Promise<boolean> => {
    // In a real app, this would make an API call to verify credentials
    const foundUser = mockUsers.find(u => u.email === email);
    
    if (foundUser) {
      setUser(foundUser);
      setIsAuthenticated(true);
      localStorage.setItem('quizzy_user', JSON.stringify(foundUser));
      return true;
    }
    
    return false;
  };

  // Mock logout function
  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('quizzy_user');
  };

  // Mock register function
  const register = async (username: string, email: string, _password: string): Promise<boolean> => {
    // Check if user already exists
    const userExists = mockUsers.some(u => u.email === email);
    
    if (userExists) {
      return false;
    }
    
    // In a real app, this would make an API call to create a new user
    const newUser: User = {
      id: `${mockUsers.length + 1}`,
      username,
      email,
      role: 'player',
      createdAt: new Date().toISOString(),
    };
    
    // Add to mock users (in a real app, this would be saved to a database)
    mockUsers.push(newUser);
    
    // Log in the new user
    setUser(newUser);
    setIsAuthenticated(true);
    localStorage.setItem('quizzy_user', JSON.stringify(newUser));
    
    return true;
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};