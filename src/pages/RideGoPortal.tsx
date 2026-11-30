import {useCallback, useEffect, useState} from 'react';
import type {FormEvent} from 'react';
import {Link} from 'react-router-dom';
import {
  Car,
  CheckCircle2,
  ClipboardCheck,
  KeyRound,
  Lock,
  LogOut,
  Mail,
  MapPin,
  Navigation,
  Phone,
  RefreshCw,
  ShieldCheck,
  UserPlus,
} from 'lucide-react';
import {Footer, Nav} from '@/src/components/Chrome';
import {useAuth} from '@/src/context/AuthContext';
import {API, RIDEGO_SARATHI_DRIVER_URL} from '@/src/site';

type PortalTab = 'register' | 'driver-login' | 'admin' | 'customer-book';

interface RideGoDriverAdminItem {
  id: string;
  driver_code: string;
  full_name: string;
  phone: string;
  license_number: string;
  aadhaar_masked: string;
  vehicle_details: string;
  status: 'pending' | 'approved' | 'rejected';
  created_at: string;
}

interface RideGoRideItem {
  id: string;
  ride_code: string;
  customer_name: string;
  pickup_location: string;
  drop_location: string;
  status: 'new' | 'accepted' | 'completed';
  assigned_driver?: {
    driver_id: string;
    driver_code: string;
    name: string;
    phone: string;
    vehicle_details: string;
    accepted_at: string;
  } | null;
  created_at: string;
}

function formatTime(iso: string): string {
  try {
    return new Date(iso).toLocaleString('en-IN', {
      day: 'numeric',
      month: 'short',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });
  } catch {
    return iso;
  }
}

export default function RideGoPortal() {
  const {
    token: adminToken,
    email: adminEmail,
    setSession,
    logout: logoutAdmin,
    ridegoToken,
    ridegoDriver,
    setRideGoSession,
    logoutRideGo,
  } = useAuth();

  const [activeTab, setActiveTab] = useState<PortalTab>('register');

  // Registration state
  const [regName, setRegName] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regPass, setRegPass] = useState('');
  const [regLicense, setRegLicense] = useState('');
  const [regAadhaar, setRegAadhaar] = useState('');
  const [regVehicle, setRegVehicle] = useState('');
  const [regSubmitting, setRegSubmitting] = useState(false);
  const [regError, setRegError] = useState('');
  const [regSuccess, setRegSuccess] = useState<{driver_code: string; full_name: string} | null>(null);

  // Driver login state
  const [loginPhone, setLoginPhone] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [loginSubmitting, setLoginSubmitting] = useState(false);
  const [loginError, setLoginError] = useState('');

  // Driver rides state
  const [availableRides, setAvailableRides] = useState<RideGoRideItem[]>([]);
  const [myRides, setMyRides] = useState<RideGoRideItem[]>([]);
  const [ridesLoading, setRidesLoading] = useState(false);
  const [ridesError, setRidesError] = useState('');
  const [ridesNotice, setRidesNotice] = useState('');

  // Admin panel state
  const [adminNeedsSetup, setAdminNeedsSetup] = useState<boolean | null>(null);
  const [staffEmail, setStaffEmail] = useState('');
  const [staffPass, setStaffPass] = useState('');
  const [staffConfirmPass, setStaffConfirmPass] = useState('');
  const [staffAuthError, setStaffAuthError] = useState('');
  const [staffAuthLoading, setStaffAuthLoading] = useState(false);
  const [adminDrivers, setAdminDrivers] = useState<RideGoDriverAdminItem[]>([]);
  const [adminRides, setAdminRides] = useState<RideGoRideItem[]>([]);
  const [adminLoading, setAdminLoading] = useState(false);
  const [adminError, setAdminError] = useState('');
  const [adminNotice, setAdminNotice] = useState('');

  // Customer booking state
  const [custName, setCustName] = useState('');
  const [custPickup, setCustPickup] = useState('');
  const [custDrop, setCustDrop] = useState('');
  const [custSubmitting, setCustSubmitting] = useState(false);
  const [custError, setCustError] = useState('');
  const [custSuccess, setCustSuccess] = useState<RideGoRideItem | null>(null);

  const loadDriverRides = useCallback(async () => {
    if (!ridegoToken) return;
    setRidesLoading(true);
    try {
      const res = await fetch(`${API}/ridego/driver/rides`, {
        headers: {Authorization: `Bearer ${ridegoToken}`},
      });
      const data = await res.json();
      if (res.status === 401 || res.status === 403) {
        logoutRideGo();
        setLoginError(data.detail || 'సెషన్ ముగిసింది. మళ్ళీ లాగిన్ చేయండి.');
        return;
      }
      if (!res.ok) {
        setRidesError(data.detail || 'రైడ్ బుకింగ్స్ లోడ్ కాలేదు.');
        return;
      }
      setAvailableRides(Array.isArray(data.available) ? data.available : []);
      setMyRides(Array.isArray(data.myRides) ? data.myRides : []);
      setRidesError('');
    } catch {
      setRidesError('సర్వర్‌తో కనెక్ట్ కాలేకపోయాము.');
    } finally {
      setRidesLoading(false);
    }
  }, [logoutRideGo, ridegoToken]);

  useEffect(() => {
    if (!ridegoToken) return;
    loadDriverRides();
    const timer = window.setInterval(loadDriverRides, 10000);
    return () => window.clearInterval(timer);
  }, [loadDriverRides, ridegoToken]);

  const loadAdminData = useCallback(async () => {
    if (!adminToken) return;
    setAdminLoading(true);
    try {
      const res = await fetch(`${API}/admin/ridego/drivers`, {
        headers: {Authorization: `Bearer ${adminToken}`},
      });
      if (res.status === 401) {
        logoutAdmin();
        return;
      }
      const data = await res.json();
      if (!res.ok) {
        setAdminError(data.detail || 'Could not load RideGo admin data.');
        return;
      }
      setAdminDrivers(Array.isArray(data.drivers) ? data.drivers : []);
      setAdminRides(Array.isArray(data.rides) ? data.rides : []);
      setAdminError('');
    } catch {
      setAdminError('Could not reach admin operations server.');
    } finally {
      setAdminLoading(false);
    }
  }, [adminToken, logoutAdmin]);

  useEffect(() => {
    if (activeTab !== 'admin') return;
    if (adminToken) {
      loadAdminData();
      return;
    }
    let cancelled = false;
    fetch(`${API}/auth/status`)
      .then((r) => r.json())
      .then((data) => {
        if (!cancelled) setAdminNeedsSetup(Boolean(data.needsSetup));
      })
      .catch(() => {
        if (!cancelled) setAdminNeedsSetup(false);
      });
    return () => {
      cancelled = true;
    };
  }, [activeTab, adminToken, loadAdminData]);

  const handleRegisterSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setRegError('');
    setRegSuccess(null);
    setRegSubmitting(true);
    try {
      const res = await fetch(`${API}/ridego/drivers/register`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          full_name: regName,
          phone: regPhone,
          password: regPass,
          license_number: regLicense,
          aadhaar_number: regAadhaar,
          vehicle_details: regVehicle,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setRegError(data.detail || 'రిజిస్ట్రేషన్ విఫలమైంది.');
        return;
      }
      setRegSuccess({driver_code: data.driver_code, full_name: data.full_name});
      setRegName('');
      setRegPhone('');
      setRegPass('');
      setRegLicense('');
      setRegAadhaar('');
      setRegVehicle('');
    } catch {
      setRegError('సర్వర్‌తో కనెక్ట్ కాలేదు. దయచేసి మళ్ళీ ప్రయత్నించండి.');
    } finally {
      setRegSubmitting(false);
    }
  };

  const handleDriverLogin = async (e: FormEvent) => {
    e.preventDefault();
    setLoginError('');
    setRidesNotice('');
    setLoginSubmitting(true);
    try {
      const res = await fetch(`${API}/ridego/drivers/login`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({phone: loginPhone, password: loginPass}),
      });
      const data = await res.json();
      if (!res.ok) {
        setLoginError(data.detail || 'లాగిన్ విఫలమైంది.');
        return;
      }
      setRideGoSession(data.token, data.driver);
      setLoginPass('');
    } catch {
      setLoginError('సర్వర్‌తో కనెక్ట్ కాలేదు. దయచేసి మళ్ళీ ప్రయత్నించండి.');
    } finally {
      setLoginSubmitting(false);
    }
  };

  const acceptRide = async (rideId: string) => {
    if (!ridegoToken) return;
    setRidesError('');
    setRidesNotice('');
    try {
      const res = await fetch(`${API}/ridego/driver/rides/${rideId}/accept`, {
        method: 'POST',
        headers: {Authorization: `Bearer ${ridegoToken}`},
      });
      const data = await res.json();
      if (!res.ok) {
        setRidesError(data.detail || 'రైడ్ యాక్సెప్ట్ చేయడంలో లోపం జరిగింది.');
        return;
      }
      setRidesNotice(`రైడ్ ${data.ride_code} విజయవంతంగా అంగీకరించబడింది!`);
      await loadDriverRides();
    } catch {
      setRidesError('నెట్‌వర్క్ లోపం. మళ్ళీ ప్రయత్నించండి.');
    }
  };

  const completeRide = async (rideId: string) => {
    if (!ridegoToken) return;
    setRidesError('');
    setRidesNotice('');
    try {
      const res = await fetch(`${API}/ridego/driver/rides/${rideId}/complete`, {
        method: 'POST',
        headers: {Authorization: `Bearer ${ridegoToken}`},
      });
      const data = await res.json();
      if (!res.ok) {
        setRidesError(data.detail || 'రైడ్ పూర్తి చేయడంలో లోపం.');
        return;
      }
      setRidesNotice(`రైడ్ ${data.ride_code} పూర్తయినట్లు గుర్తించబడింది.`);
      await loadDriverRides();
    } catch {
      setRidesError('నెట్‌వర్క్ లోపం. మళ్ళీ ప్రయత్నించండి.');
    }
  };

  const handleStaffAuth = async (e: FormEvent) => {
    e.preventDefault();
    setStaffAuthError('');
    if (adminNeedsSetup && staffPass !== staffConfirmPass) {
      setStaffAuthError('Passwords do not match.');
      return;
    }
    setStaffAuthLoading(true);
    try {
      const endpoint = adminNeedsSetup ? `${API}/auth/setup` : `${API}/auth/login`;
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({email: staffEmail, password: staffPass}),
      });
      const data = await res.json();
      if (!res.ok) {
        setStaffAuthError(data.detail || 'Authentication failed.');
        return;
      }
      setSession(data.token, data.email);
      setStaffPass('');
      setStaffConfirmPass('');
    } catch {
      setStaffAuthError('Could not connect to staff auth service.');
    } finally {
      setStaffAuthLoading(false);
    }
  };

  const updateDriverStatus = async (driverId: string, status: 'approved' | 'rejected') => {
    if (!adminToken) return;
    setAdminError('');
    setAdminNotice('');
    try {
      const res = await fetch(`${API}/admin/ridego/drivers/${driverId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({status}),
      });
      if (res.status === 401) {
        logoutAdmin();
        return;
      }
      const data = await res.json();
      if (!res.ok) {
        setAdminError(data.detail || 'Could not update driver status.');
        return;
      }
      setAdminNotice(
        status === 'approved'
          ? `డ్రైవర్ ${data.full_name} (${data.driver_code}) అప్రూవ్ చేయబడ్డారు.`
          : `డ్రైవర్ ${data.full_name} తిరస్కరించబడ్డారు.`
      );
      await loadAdminData();
    } catch {
      setAdminError('Network error while updating driver status.');
    }
  };

  const handleCustomerBook = async (e: FormEvent) => {
    e.preventDefault();
    setCustError('');
    setCustSuccess(null);
    setCustSubmitting(true);
    try {
      const res = await fetch(`${API}/ridego/bookings`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          customer_name: custName,
          pickup_location: custPickup,
          drop_location: custDrop,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setCustError(data.detail || 'బుకింగ్ విఫలమైంది.');
        return;
      }
      setCustSuccess(data);
      setCustName('');
      setCustPickup('');
      setCustDrop('');
    } catch {
      setCustError('సర్వర్‌తో కనెక్ట్ కాలేదు. మళ్ళీ ప్రయత్నించండి.');
    } finally {
      setCustSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] text-[#202124] flex flex-col">
      <Nav />

      {/* Portal Top Tabs */}
      <div
        data-testid="ridego-portal-tabs"
        className="sticky top-16 z-30 border-b border-slate-800 bg-[#202124] px-3 py-3 shadow-md"
      >
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={() => setActiveTab('register')}
            data-testid="ridego-tab-register"
            className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2.5 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
              activeTab === 'register'
                ? 'bg-[#1a73e8] text-white shadow'
                : 'bg-[#3c4043] text-white hover:bg-[#5f6368]'
            }`}
          >
            <UserPlus size={15} />
            📝 డ్రైవర్ రిజిస్ట్రేషన్
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('driver-login')}
            data-testid="ridego-tab-driver-login"
            className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2.5 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
              activeTab === 'driver-login'
                ? 'bg-[#1a73e8] text-white shadow'
                : 'bg-[#3c4043] text-white hover:bg-[#5f6368]'
            }`}
          >
            <KeyRound size={15} />
            🔑 పాస్వర్డ్ డ్రైవర్ లాగిన్
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('admin')}
            data-testid="ridego-tab-admin"
            className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2.5 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
              activeTab === 'admin'
                ? 'bg-[#1a73e8] text-white shadow'
                : 'bg-[#3c4043] text-white hover:bg-[#5f6368]'
            }`}
          >
            <ShieldCheck size={15} />
            🛡️ అడ్మిన్ ప్యానెల్
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('customer-book')}
            data-testid="ridego-tab-customer-book"
            className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2.5 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
              activeTab === 'customer-book'
                ? 'bg-[#1a73e8] text-white shadow'
                : 'bg-[#3c4043] text-white hover:bg-[#5f6368]'
            }`}
          >
            <Car size={15} />
            🚕 కస్టమర్ బుకింగ్
          </button>
        </div>
      </div>

      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-8 sm:px-6">
        {/* RideGo సారధి గ్రీన్ బటన్ మరియు లింక్ */}
        <div
          data-testid="ridego-sarathi-header-box"
          className="playstore-card mx-auto mb-6 max-w-[400px] rounded-[12px] border border-slate-200 bg-white px-5 py-6 text-center shadow-[0_4px_12px_rgba(0,0,0,0.08)]"
        >
          <p className="playstore-text mt-0 mb-[18px] text-[15px] font-medium text-[#444444]">
            సంపాదించడానికి ఇప్పుడే మా యాప్లో జాయిన్ అవ్వండి.
          </p>
          <a
            href={RIDEGO_SARATHI_DRIVER_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="ridego-sarathi-playstore-btn"
            className="btn-playstore inline-block w-full rounded-[8px] bg-[#28a745] px-6 py-3.5 text-[16px] font-bold text-white shadow-[0_2px_6px_rgba(40,167,69,0.3)] transition-colors duration-200 hover:bg-[#218838]"
          >
            📲 RideGo సారధి డ్రైవర్ యాప్
          </a>
        </div>

        {/* TAB 1: DRIVER REGISTRATION */}
        {activeTab === 'register' && (
          <section
            data-testid="ridego-register-section"
            className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm"
          >
            <div className="flex items-center justify-between gap-4 border-b-2 border-[#1a73e8] pb-3">
              <div>
                <h1 className="font-display text-xl sm:text-2xl font-bold text-[#1a73e8]">
                  🚕 డ్రైవర్ పార్టనర్ రిజిస్ట్రేషన్ (RideGo సారధి)
                </h1>
                <p className="mt-1 text-xs sm:text-sm text-slate-600">
                  మీ పేరు, ఫోన్ నంబర్, పాస్వర్డ్ మరియు వాహన వివరాలతో డ్రైవర్ పార్టనర్‌గా చేరండి.
                </p>
              </div>
              <span className="hidden sm:inline-flex items-center gap-1 rounded-lg border-2 border-[#f26822] bg-white px-2.5 py-1 text-xs font-black">
                <span className="text-[#1a365d]">Ride</span>
                <span className="text-[#f26822]">Go</span>
                <span className="text-[#1a365d]">సారధి</span>
              </span>
            </div>

            {regSuccess && (
              <div
                data-testid="ridego-register-success"
                className="mt-5 rounded-xl border border-emerald-300 bg-emerald-50 p-4 text-sm text-emerald-900"
              >
                <div className="flex items-center gap-2 font-bold">
                  <CheckCircle2 size={18} className="text-emerald-600 shrink-0" />
                  <span>రిజిస్ట్రేషన్ పూర్తయింది! (Pending Admin Approval)</span>
                </div>
                <p className="mt-1.5 text-xs sm:text-sm">
                  డ్రైవర్: <strong>{regSuccess.full_name}</strong> · కేటాయించిన ID:{' '}
                  <strong className="font-mono">{regSuccess.driver_code}</strong>
                </p>
                <p className="mt-1 text-xs text-emerald-800">
                  అడ్మిన్ వెరిఫికేషన్ చేసి Approve చేసిన తర్వాత మీరు మీ ఫోన్ నంబర్ మరియు పాస్వర్డ్‌తో డ్రైవర్ లాగిన్ చేయవచ్చు.
                </p>
              </div>
            )}

            {regError && (
              <p
                data-testid="ridego-register-error"
                className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs sm:text-sm font-semibold text-red-700"
              >
                {regError}
              </p>
            )}

            <form onSubmit={handleRegisterSubmit} className="mt-6 space-y-4">
              <div>
                <label className="mb-1.5 block text-sm font-bold text-slate-800">
                  పూర్తి పేరు (Full Name):
                </label>
                <input
                  type="text"
                  required
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                  placeholder="ఉదా: రాజు గారు"
                  data-testid="ridego-reg-name"
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#1a73e8] focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-bold text-slate-800">
                  మొబైల్ నంబర్ (లాగిన్ ID):
                </label>
                <input
                  type="tel"
                  required
                  value={regPhone}
                  onChange={(e) => setRegPhone(e.target.value)}
                  placeholder="10 అంకెల నంబర్"
                  data-testid="ridego-reg-phone"
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm font-mono focus:border-[#1a73e8] focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-bold text-slate-800">
                  కొత్త పాస్వర్డ్ సెట్ చేయండి (Create Password):
                </label>
                <input
                  type="password"
                  required
                  minLength={6}
                  value={regPass}
                  onChange={(e) => setRegPass(e.target.value)}
                  placeholder="కనీసం 6 అక్షరాలు (లాగిన్ కోసం గుర్తుంచుకోండి)"
                  data-testid="ridego-reg-pass"
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#1a73e8] focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-bold text-slate-800">
                    డ్రైవింగ్ లైసెన్స్ నంబర్ (DL No.):
                  </label>
                  <input
                    type="text"
                    required
                    value={regLicense}
                    onChange={(e) => setRegLicense(e.target.value)}
                    placeholder="TS07 2022 0012345"
                    data-testid="ridego-reg-license"
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm uppercase font-mono focus:border-[#1a73e8] focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-bold text-slate-800">
                    ఆధార్ కార్డ్ నంబర్ (Aadhaar No.):
                  </label>
                  <input
                    type="text"
                    required
                    value={regAadhaar}
                    onChange={(e) => setRegAadhaar(e.target.value)}
                    placeholder="12 అంకెల ఆధార్ నంబర్"
                    data-testid="ridego-reg-aadhaar"
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm font-mono focus:border-[#1a73e8] focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-bold text-slate-800">
                  వాహనం మోడల్ &amp; నంబర్ (Auto/Cab):
                </label>
                <input
                  type="text"
                  required
                  value={regVehicle}
                  onChange={(e) => setRegVehicle(e.target.value)}
                  placeholder="ఉదా: Swift Dzire - TS07 AB 1234"
                  data-testid="ridego-reg-vehicle"
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#1a73e8] focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              <button
                type="submit"
                disabled={regSubmitting}
                data-testid="ridego-reg-submit"
                className="w-full rounded-lg bg-[#1a73e8] py-3 text-sm sm:text-base font-bold text-white shadow transition-colors hover:bg-blue-700 disabled:opacity-60 cursor-pointer"
              >
                {regSubmitting ? 'రిజిస్టర్ అవుతోంది…' : 'రిజిస్టర్ చేయండి'}
              </button>
            </form>
          </section>
        )}

        {/* TAB 2: PASSWORD DRIVER LOGIN & DASHBOARD */}
        {activeTab === 'driver-login' && (
          <section
            data-testid="ridego-driver-login-section"
            className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm"
          >
            {!ridegoToken || !ridegoDriver ? (
              <div>
                <div className="border-b-2 border-[#1a73e8] pb-3">
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-[#1a73e8]">
                    🔑 డ్రైవర్ లాగిన్ (Password Login)
                  </h2>
                  <p className="mt-1 text-xs sm:text-sm text-slate-600">
                    అడ్మిన్ అప్రూవ్ చేసిన డ్రైవర్లు తమ మొబైల్ నంబర్ మరియు పాస్వర్డ్‌తో లాగిన్ చేయండి.
                  </p>
                </div>

                {loginError && (
                  <p
                    data-testid="ridego-login-error"
                    className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs sm:text-sm font-semibold text-red-700"
                  >
                    {loginError}
                  </p>
                )}

                <form onSubmit={handleDriverLogin} className="mt-6 space-y-4">
                  <div>
                    <label className="mb-1.5 block text-sm font-bold text-slate-800">
                      మొబైల్ నంబర్:
                    </label>
                    <input
                      type="tel"
                      required
                      value={loginPhone}
                      onChange={(e) => setLoginPhone(e.target.value)}
                      placeholder="రిజిస్టర్ చేసిన మొబైల్ నంబర్"
                      data-testid="ridego-login-phone"
                      className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm font-mono focus:border-[#1a73e8] focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-sm font-bold text-slate-800">
                      పాస్వర్డ్ (Password):
                    </label>
                    <input
                      type="password"
                      required
                      value={loginPass}
                      onChange={(e) => setLoginPass(e.target.value)}
                      placeholder="మీరు సెట్ చేసిన పాస్వర్డ్"
                      data-testid="ridego-login-pass"
                      className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#1a73e8] focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loginSubmitting}
                    data-testid="ridego-login-submit"
                    className="w-full rounded-lg bg-[#28a745] py-3 text-sm sm:text-base font-bold text-white shadow transition-colors hover:bg-emerald-700 disabled:opacity-60 cursor-pointer"
                  >
                    {loginSubmitting ? 'లాగిన్ అవుతోంది…' : 'లాగిన్ అవ్వండి'}
                  </button>
                </form>
              </div>
            ) : (
              <div data-testid="ridego-driver-dashboard">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
                  <div>
                    <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                      👋 స్వాగతం, {ridegoDriver.full_name}
                    </h2>
                    <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs">
                      <span className="rounded-md bg-blue-50 px-2.5 py-1 font-mono font-bold text-[#1a73e8]">
                        Driver ID: {ridegoDriver.driver_code}
                      </span>
                      <span className="rounded-md bg-emerald-100 px-2.5 py-1 font-bold text-emerald-800">
                        Online &amp; Ready
                      </span>
                      <span className="text-slate-600">{ridegoDriver.vehicle_details}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={loadDriverRides}
                      disabled={ridesLoading}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
                    >
                      <RefreshCw size={13} className={ridesLoading ? 'animate-spin' : ''} />
                      రిఫ్రెష్
                    </button>
                    <button
                      type="button"
                      onClick={logoutRideGo}
                      data-testid="ridego-driver-logout"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#dc3545] px-3 py-1.5 text-xs font-bold text-white hover:bg-red-700 cursor-pointer"
                    >
                      <LogOut size={13} />
                      లాగ్ అవుట్
                    </button>
                  </div>
                </div>

                {ridesNotice && (
                  <p className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs sm:text-sm font-semibold text-emerald-800">
                    {ridesNotice}
                  </p>
                )}

                {ridesError && (
                  <p className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs sm:text-sm font-semibold text-red-700">
                    {ridesError}
                  </p>
                )}

                <div className="mt-6">
                  <h3 className="text-sm sm:text-base font-bold text-slate-900">
                    🔔 కస్టమర్ రైడ్ బుకింగ్స్ ({availableRides.length})
                  </h3>

                  <div className="mt-3 space-y-3">
                    {availableRides.length === 0 ? (
                      <p className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-5 text-center text-sm text-slate-500">
                        ప్రస్తుతం కొత్త రైడ్ బుకింగ్స్ లేవు.
                      </p>
                    ) : (
                      availableRides.map((ride) => (
                        <div
                          key={ride.id}
                          data-testid={`ridego-available-ride-${ride.ride_code}`}
                          className="rounded-xl border border-slate-200 border-l-4 border-l-[#1a73e8] bg-slate-50/70 p-4"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="font-mono text-xs font-bold text-[#1a73e8]">
                              {ride.ride_code}
                            </span>
                            <span className="text-[11px] text-slate-500">
                              {formatTime(ride.created_at)}
                            </span>
                          </div>
                          <p className="mt-1.5 text-sm font-bold text-slate-900">
                            కస్టమర్: {ride.customer_name}
                          </p>
                          <div className="mt-2 space-y-1 text-xs sm:text-sm text-slate-700">
                            <p className="flex items-start gap-1.5">
                              <MapPin size={14} className="mt-0.5 shrink-0 text-emerald-600" />
                              <span>
                                <strong>పికప్:</strong> {ride.pickup_location}
                              </span>
                            </p>
                            <p className="flex items-start gap-1.5">
                              <Navigation size={14} className="mt-0.5 shrink-0 text-orange-600" />
                              <span>
                                <strong>డ్రాప్:</strong> {ride.drop_location}
                              </span>
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => acceptRide(ride.id)}
                            data-testid={`ridego-accept-ride-${ride.ride_code}`}
                            className="mt-3 w-full sm:w-auto rounded-lg bg-[#28a745] px-4 py-2 text-xs sm:text-sm font-bold text-white shadow hover:bg-emerald-700 cursor-pointer"
                          >
                            రైడ్ యాక్సప్ట్ చేయండి
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                {myRides.length > 0 && (
                  <div className="mt-8 border-t border-slate-200 pt-6">
                    <h3 className="text-sm sm:text-base font-bold text-slate-900">
                      ✅ మీరు అంగీకరించిన రైడ్స్ ({myRides.length})
                    </h3>
                    <div className="mt-3 space-y-3">
                      {myRides.map((ride) => (
                        <div
                          key={ride.id}
                          className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="font-mono text-xs font-bold text-emerald-800">
                              {ride.ride_code}
                            </span>
                            <span
                              className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase ${
                                ride.status === 'completed'
                                  ? 'bg-slate-200 text-slate-700'
                                  : 'bg-emerald-200 text-emerald-900'
                              }`}
                            >
                              {ride.status === 'completed' ? 'Completed' : 'Accepted'}
                            </span>
                          </div>
                          <p className="mt-1 text-sm font-bold text-slate-900">
                            కస్టమర్: {ride.customer_name}
                          </p>
                          <p className="mt-1 text-xs text-slate-700">
                            {ride.pickup_location} → {ride.drop_location}
                          </p>
                          {ride.status === 'accepted' && (
                            <button
                              type="button"
                              onClick={() => completeRide(ride.id)}
                              className="mt-3 rounded-lg bg-slate-900 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-slate-800 cursor-pointer"
                            >
                              రైడ్ పూర్తయింది (Complete)
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </section>
        )}

        {/* TAB 3: ADMIN VERIFICATION PANEL */}
        {activeTab === 'admin' && (
          <section
            data-testid="ridego-admin-section"
            className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#1a73e8] pb-3">
              <div>
                <h2 className="font-display text-xl sm:text-2xl font-bold text-[#1a73e8]">
                  🛡️ అడ్మిన్ వెరిఫికేషన్ ప్యానెల్
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-slate-600">
                  కొత్తగా రిజిస్టర్ అయిన RideGo సారధి డ్రైవర్లను పరిశీలించి అప్రూవ్ చేయండి.
                </p>
              </div>
              {adminToken && (
                <div className="flex items-center gap-2">
                  <Link
                    to="/admin"
                    className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    Full Admin Console
                  </Link>
                  <button
                    type="button"
                    onClick={loadAdminData}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    <RefreshCw size={13} className={adminLoading ? 'animate-spin' : ''} />
                    Refresh
                  </button>
                </div>
              )}
            </div>

            {!adminToken ? (
              <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                  <Lock size={16} className="text-[#1a73e8]" />
                  <span>
                    {adminNeedsSetup
                      ? 'First-Time Staff Admin Setup'
                      : 'Staff Authentication Required'}
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-600">
                  {adminNeedsSetup
                    ? 'Create your staff admin account to verify and approve RideGo సారధి driver documents.'
                    : 'డ్రైవర్ల ఆధార్ & లైసెన్స్ వెరిఫై చేసి అప్రూవ్ చేయడానికి స్టాఫ్ అడ్మిన్ లాగిన్ అవ్వండి.'}
                </p>

                {staffAuthError && (
                  <p className="mt-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-red-700">
                    {staffAuthError}
                  </p>
                )}

                <form onSubmit={handleStaffAuth} className="mt-4 space-y-3">
                  <div>
                    <label className="mb-1 block text-xs font-bold text-slate-700">
                      Staff Email
                    </label>
                    <div className="relative">
                      <Mail
                        size={14}
                        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                      />
                      <input
                        type="email"
                        required
                        value={staffEmail}
                        onChange={(e) => setStaffEmail(e.target.value)}
                        placeholder="admin@sspartcourier.in"
                        data-testid="ridego-admin-email"
                        className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm focus:border-[#1a73e8] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-bold text-slate-700">
                      Password
                    </label>
                    <input
                      type="password"
                      required
                      minLength={adminNeedsSetup ? 8 : 1}
                      value={staffPass}
                      onChange={(e) => setStaffPass(e.target.value)}
                      placeholder="••••••••"
                      data-testid="ridego-admin-password"
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-[#1a73e8] focus:outline-none"
                    />
                  </div>

                  {adminNeedsSetup && (
                    <div>
                      <label className="mb-1 block text-xs font-bold text-slate-700">
                        Confirm Password
                      </label>
                      <input
                        type="password"
                        required
                        minLength={8}
                        value={staffConfirmPass}
                        onChange={(e) => setStaffConfirmPass(e.target.value)}
                        placeholder="••••••••"
                        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-[#1a73e8] focus:outline-none"
                      />
                    </div>
                  )}

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="submit"
                      disabled={staffAuthLoading}
                      data-testid="ridego-admin-login-btn"
                      className="rounded-lg bg-[#0B0F17] px-5 py-2.5 text-xs sm:text-sm font-bold text-amber-400 hover:bg-slate-800 disabled:opacity-60 cursor-pointer"
                    >
                      {staffAuthLoading
                        ? 'Signing in…'
                        : adminNeedsSetup
                        ? 'Create Staff Admin & Sign In'
                        : 'Staff Sign In'}
                    </button>
                    <Link
                      to="/admin/login"
                      className="text-xs font-semibold text-[#1a73e8] hover:underline"
                    >
                      Open full Admin Login page →
                    </Link>
                  </div>
                </form>
              </div>
            ) : (
              <div className="mt-5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                  <span>Signed in as: {adminEmail}</span>
                  <span>
                    Drivers: {adminDrivers.length} · Customer Rides: {adminRides.length}
                  </span>
                </div>

                {adminNotice && (
                  <p className="mt-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs sm:text-sm font-semibold text-emerald-800">
                    {adminNotice}
                  </p>
                )}

                {adminError && (
                  <p className="mt-3 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs sm:text-sm font-semibold text-red-700">
                    {adminError}
                  </p>
                )}

                <div className="mt-4 space-y-3">
                  {adminLoading && adminDrivers.length === 0 ? (
                    <p className="py-6 text-center text-sm text-slate-500">
                      డ్రైవర్ల వివరాలు లోడ్ అవుతున్నాయి…
                    </p>
                  ) : adminDrivers.length === 0 ? (
                    <p className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center text-sm text-slate-500">
                      ఇంకా డ్రైవర్లు ఎవరూ రిజిస్టర్ కాలేదు.
                    </p>
                  ) : (
                    adminDrivers.map((d) => (
                      <div
                        key={d.id}
                        data-testid={`ridego-admin-driver-${d.phone}`}
                        className="rounded-xl border border-slate-200 border-l-4 border-l-[#1a73e8] bg-slate-50 p-4"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <strong className="text-base font-bold text-slate-900">
                              {d.full_name}
                            </strong>
                            <span className="ml-2 font-mono text-xs font-semibold text-slate-600">
                              <Phone size={11} className="mr-1 inline" />
                              {d.phone}
                            </span>
                          </div>
                          <span
                            className={`rounded-full px-2.5 py-1 text-[11px] font-bold uppercase ${
                              d.status === 'approved'
                                ? 'bg-emerald-100 text-emerald-800'
                                : d.status === 'rejected'
                                ? 'bg-red-100 text-red-700'
                                : 'bg-amber-100 text-amber-800'
                            }`}
                          >
                            {d.status === 'approved'
                              ? `Approved (${d.driver_code})`
                              : d.status === 'rejected'
                              ? 'Rejected'
                              : 'Pending'}
                          </span>
                        </div>

                        <div className="mt-2 grid gap-1 text-xs text-slate-700 sm:grid-cols-2">
                          <p>
                            <strong>DL:</strong> <span className="font-mono">{d.license_number}</span>
                          </p>
                          <p>
                            <strong>Aadhaar:</strong>{' '}
                            <span className="font-mono">{d.aadhaar_masked}</span>
                          </p>
                          <p className="sm:col-span-2">
                            <strong>Vehicle:</strong> {d.vehicle_details}
                          </p>
                        </div>

                        <div className="mt-3 flex flex-wrap items-center gap-2">
                          {d.status !== 'approved' && (
                            <button
                              type="button"
                              onClick={() => updateDriverStatus(d.id, 'approved')}
                              data-testid={`ridego-approve-${d.phone}`}
                              className="inline-flex items-center gap-1.5 rounded-lg bg-[#28a745] px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-700 cursor-pointer"
                            >
                              <ClipboardCheck size={14} />
                              Approve &amp; Give ID ({d.driver_code})
                            </button>
                          )}
                          {d.status !== 'rejected' && (
                            <button
                              type="button"
                              onClick={() => updateDriverStatus(d.id, 'rejected')}
                              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
                            >
                              Reject
                            </button>
                          )}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </section>
        )}

        {/* TAB 4: CUSTOMER RIDE BOOKING */}
        {activeTab === 'customer-book' && (
          <section
            data-testid="ridego-customer-book-section"
            className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm"
          >
            <div className="border-b-2 border-[#1a73e8] pb-3">
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#1a73e8]">
                🚕 క్యాబ్ / ఆటో బుక్ చేయండి
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-slate-600">
                మీ పికప్ మరియు డ్రాప్ వివరాలను నమోదు చేయండి — మా డ్రైవర్లు తక్షణమే స్పందిస్తారు.
              </p>
            </div>

            {custSuccess && (
              <div
                data-testid="ridego-book-success"
                className="mt-5 rounded-xl border border-emerald-300 bg-emerald-50 p-4 text-sm text-emerald-900"
              >
                <div className="flex items-center gap-2 font-bold">
                  <CheckCircle2 size={18} className="text-emerald-600 shrink-0" />
                  <span>రైడ్ బుక్ అయింది! డ్రైవర్లకు నోటిఫికేషన్ పంపబడింది.</span>
                </div>
                <p className="mt-1.5 text-xs sm:text-sm">
                  Booking Code: <strong className="font-mono">{custSuccess.ride_code}</strong> ·{' '}
                  {custSuccess.pickup_location} → {custSuccess.drop_location}
                </p>
              </div>
            )}

            {custError && (
              <p className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs sm:text-sm font-semibold text-red-700">
                {custError}
              </p>
            )}

            <form onSubmit={handleCustomerBook} className="mt-6 space-y-4">
              <div>
                <label className="mb-1.5 block text-sm font-bold text-slate-800">
                  మీ పేరు:
                </label>
                <input
                  type="text"
                  required
                  value={custName}
                  onChange={(e) => setCustName(e.target.value)}
                  placeholder="కస్టమర్ పేరు"
                  data-testid="ridego-cust-name"
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#1a73e8] focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-bold text-slate-800">
                  పికప్ లొకేషన్:
                </label>
                <input
                  type="text"
                  required
                  value={custPickup}
                  onChange={(e) => setCustPickup(e.target.value)}
                  placeholder="ఉదా: హైటెక్ సిటీ / వనస్థలిపురం"
                  data-testid="ridego-cust-pickup"
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#1a73e8] focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-bold text-slate-800">
                  డ్రాప్ లొకేషన్:
                </label>
                <input
                  type="text"
                  required
                  value={custDrop}
                  onChange={(e) => setCustDrop(e.target.value)}
                  placeholder="ఉదా: ఎల్బీ నగర్ / ఎయిర్‌పోర్ట్"
                  data-testid="ridego-cust-drop"
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#1a73e8] focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              <button
                type="submit"
                disabled={custSubmitting}
                data-testid="ridego-cust-submit"
                className="w-full rounded-lg bg-[#1a73e8] py-3 text-sm sm:text-base font-bold text-white shadow transition-colors hover:bg-blue-700 disabled:opacity-60 cursor-pointer"
              >
                {custSubmitting ? 'బుక్ అవుతోంది…' : 'రైడ్ బుక్ చేయండి'}
              </button>
            </form>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
