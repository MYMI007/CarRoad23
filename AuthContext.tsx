
import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from './types';
import { auth } from './lib/firebase';
import { signInWithPopup, GoogleAuthProvider, FacebookAuthProvider, signOut } from 'firebase/auth';

interface StoredUser extends User {
  password?: string;
}

interface AuthContextType {
  isAuthenticated: boolean;
  login: (identifier: string, pass: string, rememberMe?: boolean) => Promise<{ success: boolean; message?: string }>;
  logout: () => void;
  register: (name: string, email: string, pass: string) => Promise<{ success: boolean; message?: string }>;
  socialLogin: (provider: 'google' | 'facebook') => Promise<{ success: boolean; message?: string; errorType?: 'MISSING_CONFIG' | 'AUTH_ERROR' }>;
  user: User | null;
  isFirebaseReady: boolean;

  // Admin Management
  adminUsername: string;
  updateAdminCredentials: (username: string, password?: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    // Önce kalıcı oturum (localStorage), yoksa sekmelik oturum (sessionStorage) kontrol et
    if (typeof window === 'undefined') return false;
    if (localStorage.getItem('cr_auth') === 'true') return true;
    if (sessionStorage.getItem('cr_auth') === 'true') return true;
    return false;
  });
  
  const [user, setUser] = useState<User | null>(() => {
    if (typeof window === 'undefined') return null;
    const savedUser = localStorage.getItem('cr_user_session') || sessionStorage.getItem('cr_user_session');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [registeredUsers, setRegisteredUsers] = useState<StoredUser[]>(() => {
    const saved = localStorage.getItem('cr_users_db');
    return saved ? JSON.parse(saved) : [];
  });

  // Admin Credentials State (Persisted)
  const [adminAccount, setAdminAccount] = useState(() => {
    const saved = localStorage.getItem('cr_admin_account');
    return saved ? JSON.parse(saved) : {
        username: 'admin',
        password: 'carroad2025@'
    };
  });

  const isFirebaseReady = !!auth;

  const ADMIN_USER_OBJECT: User = {
      id: 'admin-001',
      name: 'Super Admin',
      email: 'admin@carroad.com',
      role: 'admin',
      status: 'Verified',
      avatarUrl: 'https://ui-avatars.com/api/?name=Admin&background=F5C400&color=0F172A'
  };

  useEffect(() => {
    localStorage.setItem('cr_users_db', JSON.stringify(registeredUsers));
  }, [registeredUsers]);

  useEffect(() => {
    localStorage.setItem('cr_admin_account', JSON.stringify(adminAccount));
  }, [adminAccount]);

  const updateAdminCredentials = async (username: string, password?: string) => {
      setAdminAccount((prev: any) => ({
          username,
          password: password && password.length > 0 ? password : prev.password
      }));
  };

  const login = async (identifier: string, pass: string, rememberMe: boolean = false): Promise<{ success: boolean; message?: string }> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        // Check Admin
        if (identifier === adminAccount.username && pass === adminAccount.password) {
          finalizeLogin(ADMIN_USER_OBJECT, rememberMe);
          resolve({ success: true });
          return;
        }
        
        // Check Customers
        const foundUser = registeredUsers.find(u => (u.email === identifier) && u.password === pass);
        if (foundUser) {
          const { password, ...safeUser } = foundUser;
          finalizeLogin(safeUser, rememberMe);
          resolve({ success: true });
          return;
        }
        
        resolve({ success: false, message: 'Invalid username or password' });
      }, 800);
    });
  };

  const register = async (name: string, email: string, pass: string): Promise<{ success: boolean; message?: string }> => {
    return new Promise((resolve) => {
        setTimeout(() => {
            if (registeredUsers.some(u => u.email === email)) {
                resolve({ success: false, message: 'Email already registered' });
                return;
            }
            const newUser: StoredUser = {
                id: `u-${Date.now()}`,
                name,
                email,
                role: 'customer',
                status: 'Pending',
                avatarUrl: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=random`,
                password: pass
            };
            setRegisteredUsers(prev => [...prev, newUser]);
            // Kayıt olan kullanıcılarda varsayılan olarak kalıcı oturum aç
            finalizeLogin(newUser);
            resolve({ success: true });
        }, 800);
    });
  };

  // 1. Real Social Login
  const socialLogin = async (providerName: 'google' | 'facebook'): Promise<{ success: boolean; message?: string; errorType?: 'MISSING_CONFIG' | 'AUTH_ERROR' }> => {
      if (!auth) {
          return { success: false, message: 'Firebase not configured', errorType: 'MISSING_CONFIG' };
      }

      try {
          const provider = providerName === 'google' ? new GoogleAuthProvider() : new FacebookAuthProvider();
          const result = await signInWithPopup(auth, provider);
          const fbUser = result.user;
          
          const appUser: User = {
              id: fbUser.uid,
              name: fbUser.displayName || (providerName === 'google' ? 'Google User' : 'Facebook User'),
              email: fbUser.email || `user@${providerName}.com`,
              role: 'customer',
              status: 'Verified',
              avatarUrl: fbUser.photoURL || `https://ui-avatars.com/api/?name=${providerName}&background=random`
          };

          // Sosyal girişlerde varsayılan olarak kalıcı oturum aç
          finalizeLogin(appUser);
          return { success: true };

      } catch (error: any) {
          console.error("Firebase Auth Error:", error);
          if (error.code === 'auth/popup-closed-by-user') {
              return { success: false, message: 'Login cancelled.', errorType: 'AUTH_ERROR' };
          }
          return { success: false, message: error.message, errorType: 'AUTH_ERROR' };
      }
  };

  const finalizeLogin = (u: User, rememberMe: boolean = true) => {
      // "Beni hatırla" işaretlenmişse kalıcı (localStorage),
      // aksi halde sekme kapandığında silinen sessionStorage kullan
      if (rememberMe) {
          localStorage.setItem('cr_auth', 'true');
          localStorage.setItem('cr_user_session', JSON.stringify(u));
          sessionStorage.removeItem('cr_auth');
          sessionStorage.removeItem('cr_user_session');
      } else {
          sessionStorage.setItem('cr_auth', 'true');
          sessionStorage.setItem('cr_user_session', JSON.stringify(u));
          localStorage.removeItem('cr_auth');
          localStorage.removeItem('cr_user_session');
      }
      setIsAuthenticated(true);
      setUser(u);
  };

  const logout = async () => {
    if (auth) {
        try { await signOut(auth); } catch (e) { console.error("Logout error", e); }
    }
    // Hem kalıcı hem de sekmelik oturumu temizle
    localStorage.removeItem('cr_auth');
    localStorage.removeItem('cr_user_session');
    sessionStorage.removeItem('cr_auth');
    sessionStorage.removeItem('cr_user_session');
    setIsAuthenticated(false);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ 
        isAuthenticated, 
        login, 
        logout, 
        register, 
        socialLogin, 
        user, 
        isFirebaseReady,
        adminUsername: adminAccount.username,
        updateAdminCredentials
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
};
