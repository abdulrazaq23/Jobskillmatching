import React, { createContext, useContext, useState, useEffect } from 'react';

export type UserRole = 'graduate' | 'employer' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  organization?: string; // Company name or University
  degree?: string;
  avatar?: string;
  mfaEnabled: boolean;
  mfaVerified: boolean;
  emailVerified: boolean;
  lastLogin: string;
  securityScore: number;
}

export interface SecurityEvent {
  id: string;
  timestamp: string;
  type: 'LOGIN_SUCCESS' | 'LOGIN_FAILED' | 'MFA_TOGGLED' | 'PASSWORD_CHANGED' | 'LOGOUT';
  ip: string;
  device: string;
  location: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  failedAttempts: number;
  lockoutTimer: number | null;
  securityLogs: SecurityEvent[];
  login: (email: string, pass: string, role: UserRole, mfaCode?: string) => Promise<{ success: boolean; requiresMFA?: boolean; error?: string }>;
  register: (data: { name: string; email: string; pass: string; role: UserRole; organization?: string; degree?: string }) => Promise<{ success: boolean; error?: string }>;
  demoLogin: (role: UserRole) => void;
  logout: () => void;
  toggleMFA: () => void;
  verifyMFACode: (code: string) => boolean;
  clearLockout: () => void;
}

const DEFAULT_USERS: Record<UserRole, User> = {
  graduate: {
    id: 'grad-101',
    name: 'Alex Rivera',
    email: 'alex.rivera@university.edu',
    role: 'graduate',
    organization: 'Stanford University',
    degree: 'B.S. Computer Science',
    mfaEnabled: false,
    mfaVerified: false,
    emailVerified: true,
    lastLogin: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    securityScore: 85,
  },
  employer: {
    id: 'emp-202',
    name: 'Sarah Jenkins',
    email: 'sarah.jenkins@techcorp.com',
    role: 'employer',
    organization: 'TechCorp Global',
    mfaEnabled: true,
    mfaVerified: true,
    emailVerified: true,
    lastLogin: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    securityScore: 95,
  },
  admin: {
    id: 'admin-303',
    name: 'Dr. Marcus Vance',
    email: 'm.vance@gradmatch.edu',
    role: 'admin',
    organization: 'Global University Network',
    mfaEnabled: true,
    mfaVerified: true,
    emailVerified: true,
    lastLogin: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    securityScore: 100,
  }
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('gradmatch_auth_user');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return null;
      }
    }
    return null;
  });

  const [isLoading, setIsLoading] = useState(false);
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [lockoutTimer, setLockoutTimer] = useState<number | null>(null);
  const [pendingMfaUser, setPendingMfaUser] = useState<User | null>(null);

  const [securityLogs, setSecurityLogs] = useState<SecurityEvent[]>(() => {
    const savedLogs = localStorage.getItem('gradmatch_security_logs');
    if (savedLogs) {
      try {
        return JSON.parse(savedLogs);
      } catch (e) {
        return [];
      }
    }
    return [
      {
        id: 'sec-1',
        timestamp: new Date(Date.now() - 3600000).toLocaleString(),
        type: 'LOGIN_SUCCESS',
        ip: '192.168.1.104',
        device: 'Chrome / macOS Sonoma',
        location: 'San Francisco, CA, USA',
      },
    ];
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem('gradmatch_auth_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('gradmatch_auth_user');
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem('gradmatch_security_logs', JSON.stringify(securityLogs));
  }, [securityLogs]);

  // Lockout countdown timer handler
  useEffect(() => {
    if (lockoutTimer !== null && lockoutTimer > 0) {
      const interval = setInterval(() => {
        setLockoutTimer((prev) => (prev && prev > 1 ? prev - 1 : null));
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [lockoutTimer]);

  const addSecurityLog = (type: SecurityEvent['type']) => {
    const newLog: SecurityEvent = {
      id: `sec-${Date.now()}`,
      timestamp: new Date().toLocaleString(),
      type,
      ip: '192.168.1.104',
      device: 'Chrome 122.0 / Web App',
      location: 'Local Secure Session',
    };
    setSecurityLogs((prev) => [newLog, ...prev.slice(0, 19)]);
  };

  const login = async (email: string, pass: string, role: UserRole, mfaCode?: string) => {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 800)); // Simulate async auth API request

    if (lockoutTimer) {
      setIsLoading(false);
      return { success: false, error: `Account locked due to multiple failed attempts. Try again in ${lockoutTimer}s.` };
    }

    // Basic password validation
    if (pass.length < 6) {
      const newFailed = failedAttempts + 1;
      setFailedAttempts(newFailed);
      addSecurityLog('LOGIN_FAILED');

      if (newFailed >= 5) {
        setLockoutTimer(30); // 30 second lockout
        setIsLoading(false);
        return { success: false, error: 'Too many failed login attempts. Account temporarily locked for 30 seconds.' };
      }

      setIsLoading(false);
      return { success: false, error: `Invalid credentials. (${5 - newFailed} attempts remaining)` };
    }

    // Determine target user
    const targetUser: User = {
      id: `usr-${Date.now()}`,
      name: email.split('@')[0].replace('.', ' ').replace(/\b\w/g, (l) => l.toUpperCase()),
      email,
      role,
      organization: role === 'employer' ? 'Global Enterprise Inc' : role === 'graduate' ? 'University Graduate' : 'Education Board',
      mfaEnabled: role === 'admin' || role === 'employer',
      mfaVerified: false,
      emailVerified: true,
      lastLogin: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      securityScore: 90,
    };

    // Check 2FA requirement
    if (targetUser.mfaEnabled && !mfaCode) {
      setPendingMfaUser(targetUser);
      setIsLoading(false);
      return { success: false, requiresMFA: true };
    }

    if (targetUser.mfaEnabled && mfaCode) {
      if (mfaCode !== '123456' && mfaCode !== '654321') {
        setIsLoading(false);
        return { success: false, requiresMFA: true, error: 'Invalid 2FA code. Use 123456 for demo.' };
      }
      targetUser.mfaVerified = true;
    }

    setUser(targetUser);
    setFailedAttempts(0);
    setPendingMfaUser(null);
    addSecurityLog('LOGIN_SUCCESS');
    setIsLoading(false);
    return { success: true };
  };

  const verifyMFACode = (code: string) => {
    if (!pendingMfaUser) return false;
    if (code === '123456' || code === '654321') {
      const updatedUser = { ...pendingMfaUser, mfaVerified: true };
      setUser(updatedUser);
      setPendingMfaUser(null);
      addSecurityLog('LOGIN_SUCCESS');
      return true;
    }
    return false;
  };

  const register = async (data: { name: string; email: string; pass: string; role: UserRole; organization?: string; degree?: string }) => {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 800));

    if (data.pass.length < 8) {
      setIsLoading(false);
      return { success: false, error: 'Password must be at least 8 characters long.' };
    }

    const newUser: User = {
      id: `usr-${Date.now()}`,
      name: data.name,
      email: data.email,
      role: data.role,
      organization: data.organization || (data.role === 'graduate' ? 'University' : 'Company'),
      degree: data.degree,
      mfaEnabled: false,
      mfaVerified: false,
      emailVerified: true,
      lastLogin: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      securityScore: 80,
    };

    setUser(newUser);
    addSecurityLog('LOGIN_SUCCESS');
    setIsLoading(false);
    return { success: true };
  };

  const demoLogin = (role: UserRole) => {
    const demoUser = DEFAULT_USERS[role];
    setUser(demoUser);
    setFailedAttempts(0);
    setLockoutTimer(null);
    addSecurityLog('LOGIN_SUCCESS');
  };

  const logout = () => {
    addSecurityLog('LOGOUT');
    setUser(null);
    setPendingMfaUser(null);
  };

  const toggleMFA = () => {
    if (!user) return;
    const updated = { ...user, mfaEnabled: !user.mfaEnabled, securityScore: !user.mfaEnabled ? 98 : 75 };
    setUser(updated);
    addSecurityLog('MFA_TOGGLED');
  };

  const clearLockout = () => {
    setLockoutTimer(null);
    setFailedAttempts(0);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        failedAttempts,
        lockoutTimer,
        securityLogs,
        login,
        register,
        demoLogin,
        logout,
        toggleMFA,
        verifyMFACode,
        clearLockout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
