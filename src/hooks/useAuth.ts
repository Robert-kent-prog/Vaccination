import { useState, useEffect, createContext, useContext } from 'react';
import type { User } from '../types';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string, role: User['role']) => Promise<void>;
  signUp: (userData: SignUpData) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
}

type KituiSubCounty = 
  | 'Kitui West'
  | 'Kitui Central'
  | 'Kitui East'
  | 'Kitui South'
  | 'Kitui Rural'
  | 'Mwingi North'
  | 'Mwingi West'
  | 'Mwingi Central'
  | 'Mwingi East'

const AuthContext = createContext<AuthContextType | null>(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export interface ChildData {
  name: string;
  dateOfBirth: string;
  gender: 'male' | 'female' | 'other';
}

export interface SignUpData {
  name: string;
  email: string;
  password: string;
  confirmPassword?: string;
  role: User['role'];
  phone?: string;
  location?: string;
  subCounty?: KituiSubCounty; // Use the specific type
  ward?: string;
  children?: ChildData[];
}

export interface LoginData {
  email: string;
  password: string;
  role: User['role'];
}

export const useAuthProvider = () => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for stored auth state
    const storedUser = localStorage.getItem('vaccination_tracker_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, _password: string, role: User['role']) => {
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const mockUser: User = {
      id: `user_${Date.now()}`,
      email,
      name: role === 'admin' ? 'Dr. Sarah Admin' :
        role === 'chw' ? 'Faith CHW' :
          role === 'mother' ? 'Anna Mother' : 'Clinic Staff',
      role,
      phone: '+1234567890',
      createdAt: new Date().toISOString(),
      isActive: true,
      assignedCommunities: role === 'chw' ? ['Community A', 'Community B'] : undefined,
      preferences: {
        notifications: true,
        language: 'en',
        reminderFrequency: 'weekly',
        theme: 'light',
        fontSize: 'medium',
        voiceAssist: false
      },
      mfaEnabled: false,
      permissions: []
    };
    
    setUser(mockUser);
    localStorage.setItem('vaccination_tracker_user', JSON.stringify(mockUser));
    setIsLoading(false);
  };

  const signUp = async (userData: SignUpData) => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Generate user-specific name based on role if name is not provided
      const userName = userData.name || (
        userData.role === 'admin' ? 'Dr. Admin User' :
        userData.role === 'chw' ? 'Community Health Worker' :
        userData.role === 'mother' ? 'Mother User' : 'Clinic Staff User'
      );

      const newUser: User = {
        id: `user_${Date.now()}`,
        name: userName,
        email: userData.email,
        role: userData.role,
        phone: userData.phone || '+1234567890',
        createdAt: new Date().toISOString(),
        isActive: true,
        assignedCommunities: userData.role === 'chw' ? ['Default Community'] : undefined,
        preferences: {
          notifications: true,
          language: 'en',
          reminderFrequency: 'weekly',
          theme: 'light',
          fontSize: 'medium',
          voiceAssist: false
        },
        mfaEnabled: false,
        permissions: []
      };

      // Store children data separately if it's a mother role
      if (userData.role === 'mother' && userData.children && userData.children.length > 0) {
        const childrenData = {
          userId: newUser.id,
          children: userData.children
        };
        localStorage.setItem(`children_${newUser.id}`, JSON.stringify(childrenData));
      }

      setUser(newUser);
      localStorage.setItem('vaccination_tracker_user', JSON.stringify(newUser));
      
      // Simulate successful signup
      console.log('User signed up successfully:', newUser);
      console.log('Children registered:', userData.children);
      
    } catch (error) {
      console.error('Signup error:', error);
      throw new Error('Signup failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('vaccination_tracker_user');
    // Also remove children data if exists
    if (user) {
      localStorage.removeItem(`children_${user.id}`);
    }
  };

  return {
    user,
    login,
    signUp,
    logout,
    isLoading
  };
};

export { AuthContext };