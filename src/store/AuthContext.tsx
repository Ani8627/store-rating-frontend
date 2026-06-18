import React, { createContext, useContext, useEffect, useState } from 'react';
import { User } from '@/types';
import { getStorageItem, setStorageItem, mockUsers } from '@/api/mockData';
import { delay } from '@/lib/utils';

interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
}

interface AuthContextType extends AuthState {
  login: (email: string) => Promise<void>;
  logout: () => void;
  updateUser: (user: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AuthState>({
    user: null,
    token: null,
    isLoading: true,
  });

  useEffect(() => {
    // Check for existing token and user
    const token = localStorage.getItem('token');
    const storedUser = localStorage.getItem('user');
    
    if (token && storedUser) {
      try {
        setState({
          user: JSON.parse(storedUser),
          token,
          isLoading: false,
        });
      } catch {
        setState({ user: null, token: null, isLoading: false });
      }
    } else {
      setState({ user: null, token: null, isLoading: false });
    }
  }, []);

  const login = async (email: string) => {
    setState(prev => ({ ...prev, isLoading: true }));
    await delay(1000); // Simulate API call

    // Real API would verify password and return token+user
    // Here we just find user by email
    const users = getStorageItem<User[]>('users', mockUsers);
    const user = users.find(u => u.email === email);

    if (!user) {
      setState(prev => ({ ...prev, isLoading: false }));
      throw new Error('User not found');
    }

    const token = `mock-jwt-token-${user.id}`;
    
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));

    setState({
      user,
      token,
      isLoading: false,
    });
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setState({
      user: null,
      token: null,
      isLoading: false,
    });
  };

  const updateUser = (updatedFields: Partial<User>) => {
    if (!state.user) return;
    
    const newUser = { ...state.user, ...updatedFields };
    localStorage.setItem('user', JSON.stringify(newUser));
    
    // Also update in the mock database
    const users = getStorageItem<User[]>('users', mockUsers);
    const updatedUsers = users.map(u => u.id === newUser.id ? newUser : u);
    setStorageItem('users', updatedUsers);

    setState(prev => ({
      ...prev,
      user: newUser,
    }));
  };

  return (
    <AuthContext.Provider value={{ ...state, login, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
