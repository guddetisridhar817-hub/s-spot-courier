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

export interface RideGoDriverProfile {
  id: string;
  driver_code: string;
  full_name: string;
  phone: string;
  vehicle_details: string;
  status: string;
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
  ridegoToken: string | null;
  ridegoDriver: RideGoDriverProfile | null;
  setRideGoSession: (token: string, profile: RideGoDriverProfile) => void;
  logoutRideGo: () => void;
}

const AuthContext = createContext<AuthState | null>(null);

export function AuthProvider({children}: {children: ReactNode}) {
  const [token, setToken] = useState<string | null>(null);
  const [email, setEmail] = useState<string | null>(null);
  const [riderToken, setRiderToken] = useState<string | null>(null);
  const [riderProfile, setRiderProfile] = useState<RiderProfile | null>(null);
  const [ridegoToken, setRidegoToken] = useState<string | null>(null);
  const [ridegoDriver, setRidegoDriver] = useState<RideGoDriverProfile | null>(null);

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

  const setRideGoSession = useCallback((nextToken: string, profile: RideGoDriverProfile) => {
    setRidegoToken(nextToken);
    setRidegoDriver(profile);
  }, []);

  const logoutRideGo = useCallback(() => {
    setRidegoToken(null);
    setRidegoDriver(null);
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
        ridegoToken,
        ridegoDriver,
        setRideGoSession,
        logoutRideGo,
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
