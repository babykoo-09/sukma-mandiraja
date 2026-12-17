import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { UserRole } from '../types';

interface AuthContextValue {
  role: UserRole;
  currentUmkmId: string;
  actorName: string;
  loginAsUmkm: (umkmId?: string) => void;
  loginAsAdmin: () => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const ROLE_STORAGE_KEY = 'gem_mandiraja_role_v1';
const UMKM_ID_STORAGE_KEY = 'gem_mandiraja_umkm_id_v1';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<UserRole>(() => {
    if (typeof window === 'undefined') return 'guest';
    const saved = window.localStorage.getItem(ROLE_STORAGE_KEY);
    if (saved === 'umkm' || saved === 'admin') return saved;
    return 'guest';
  });

  const [currentUmkmId, setCurrentUmkmId] = useState<string>(() => {
    if (typeof window === 'undefined') return 'umkm-1';
    return window.localStorage.getItem(UMKM_ID_STORAGE_KEY) || 'umkm-1';
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(ROLE_STORAGE_KEY, role);
      window.localStorage.setItem(UMKM_ID_STORAGE_KEY, currentUmkmId);
    } catch {
      // Ignore storage errors
    }
  }, [role, currentUmkmId]);

  const loginAsUmkm = (umkmId?: string) => {
    setCurrentUmkmId(umkmId || 'umkm-1');
    setRole('umkm');
  };

  const loginAsAdmin = () => setRole('admin');
  const logout = () => setRole('guest');

  const actorName =
    role === 'umkm'
      ? 'UMKM Mandiraja'
      : role === 'admin'
        ? 'Admin Kecamatan Mandiraja'
        : 'Pengunjung Publik';

  return (
    <AuthContext.Provider
      value={{
        role,
        currentUmkmId,
        actorName,
        loginAsUmkm,
        loginAsAdmin,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return ctx;
}
