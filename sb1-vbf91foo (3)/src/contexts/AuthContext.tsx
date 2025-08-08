import React, { createContext, useContext, useEffect, useState } from 'react';
import { User } from '@supabase/supabase-js';
import { User as AppUser } from '../types';

interface AuthContextType {
  user: User | null;
  profile: AppUser | null;
  loading: boolean;
  signIn: (username: string, password: string) => Promise<{ error?: string }>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<AppUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Initialize with no user, loading complete
    setLoading(false);
  }, []);

  const signIn = async (username: string, password: string) => {
    // Mock authentication only - no network calls
    const mockUsers = [
      { email: 'student@smartedu.com', password: 'password123', role: 'student', id: '1', full_name: 'John Student', username: 'student' },
      { email: 'lecturer@smartedu.com', password: 'password123', role: 'lecturer', id: '2', full_name: 'Dr. Sarah Lecturer', username: 'lecturer' },
      { email: 'admin@smartedu.com', password: 'password123', role: 'admin', id: '3', full_name: 'Admin User', username: 'admin' },
      { email: 'accountant@smartedu.com', password: 'password123', role: 'accountant', id: '4', full_name: 'Finance Manager', username: 'accountant' },
    ];
    
    const mockUser = mockUsers.find(u => u.email === username && u.password === password);
    if (mockUser) {
      // Simulate successful login
      const mockAuthUser = {
        id: mockUser.id,
        email: mockUser.email,
        user_metadata: {},
        app_metadata: {},
        aud: 'authenticated',
        created_at: new Date().toISOString(),
      } as any;
      
      const mockProfile = {
        id: mockUser.id,
        username: mockUser.username,
        email: mockUser.email,
        full_name: mockUser.full_name,
        role: mockUser.role as 'student' | 'lecturer' | 'admin' | 'accountant',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };
      
      setUser(mockAuthUser);
      setProfile(mockProfile);
      return {};
    } else {
      return { error: 'Invalid credentials' };
    }
  };

  const signOut = async () => {
    setUser(null);
    setProfile(null);
  };

  const value = {
    user,
    profile,
    loading,
    signIn,
    signOut,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};