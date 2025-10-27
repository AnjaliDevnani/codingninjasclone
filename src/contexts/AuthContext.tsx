import { createContext, useContext, useState, ReactNode } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  enrolledCourses: string[];
  completedCourses: string[];
  progress: Record<string, number>;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  enrollInCourse: (courseId: string) => void;
  updateProgress: (courseId: string, progress: number) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);

  const login = async (email: string, password: string): Promise<boolean> => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Mock successful login
    if (email && password) {
      const mockUser: User = {
        id: '1',
        name: 'John Doe',
        email: email,
        avatar: 'JD',
        enrolledCourses: ['1', '3'],
        completedCourses: [],
        progress: {
          '1': 25,
          '3': 60
        }
      };
      setUser(mockUser);
      return true;
    }
    return false;
  };

  const signup = async (name: string, email: string, password: string): Promise<boolean> => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Mock successful signup
    if (name && email && password) {
      const mockUser: User = {
        id: '1',
        name: name,
        email: email,
        avatar: name.split(' ').map(n => n[0]).join('').toUpperCase(),
        enrolledCourses: [],
        completedCourses: [],
        progress: {}
      };
      setUser(mockUser);
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
  };

  const enrollInCourse = (courseId: string) => {
    if (user) {
      setUser({
        ...user,
        enrolledCourses: [...user.enrolledCourses, courseId],
        progress: { ...user.progress, [courseId]: 0 }
      });
    }
  };

  const updateProgress = (courseId: string, progress: number) => {
    if (user) {
      setUser({
        ...user,
        progress: { ...user.progress, [courseId]: progress }
      });
    }
  };

  const value: AuthContextType = {
    user,
    isAuthenticated: !!user,
    login,
    signup,
    logout,
    enrollInCourse,
    updateProgress
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}