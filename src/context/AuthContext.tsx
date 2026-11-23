import {createContext, useCallback, useContext, useState} from 'react';
import type {ReactNode} from 'react';

export interface RiderProfile {
  id: string;
  application_id: string;
  full_name: string;
  phone: string;
  area: string;
  vehicle_type: string;
}

interface AuthState {
  token: string | null;
  email: string | null;
  setSession: (token: string, email: string) => void;
  logout: () => void;
  riderToken: string | null;
  riderProfile: RiderProfile | null;
  setRiderSession: (token: string, profile: RiderProfile) => void;
  logoutRider: () => void;
}

const AuthContext = createContext<AuthState | null>(null);

export function AuthProvider({children}: {children: ReactNode}) {
  const [token, setToken] = useState<string | null>(null);
  const [email, setEmail] = useState<string | null>(null);
  const [riderToken, setRiderToken] = useState<string | null>(null);
  const [riderProfile, setRiderProfile] = useState<RiderProfile | null>(null);

  const setSession = useCallback((nextToken: string, nextEmail: string) => {
    setToken(nextToken);
    setEmail(nextEmail);
  }, []);

  const logout = useCallback(() => {
    setToken(null);
    setEmail(null);
  }, []);

  const setRiderSession = useCallback((nextToken: string, profile: RiderProfile) => {
    setRiderToken(nextToken);
    setRiderProfile(profile);
  }, []);

  const logoutRider = useCallback(() => {
    setRiderToken(null);
    setRiderProfile(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        token,
        email,
        setSession,
        logout,
        riderToken,
        riderProfile,
        setRiderSession,
        logoutRider,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
