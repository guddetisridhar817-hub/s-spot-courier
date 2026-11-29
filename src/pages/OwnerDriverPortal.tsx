import {useCallback, useEffect, useState} from 'react';
import type {ChangeEvent, FormEvent} from 'react';
import {Link} from 'react-router-dom';
import {
  Bike,
  CheckCircle2,
  ClipboardCheck,
  Image as ImageIcon,
  KeyRound,
  Lock,
  LogOut,
  Mail,
  MapPin,
  Navigation,
  RefreshCw,
  ShieldCheck,
  UserPlus,
  X,
} from 'lucide-react';
import {Footer, Nav} from '@/src/components/Chrome';
import {useAuth} from '@/src/context/AuthContext';
import {API, BUSINESS_INFO, STATUS_LABELS} from '@/src/site';
import {compressImageFileToDataUrl, getSafeImageDataUrl} from '@/src/utils/imageUpload';

type TabKey = 'riderReg' | 'riderLogin' | 'adminPanel';

interface RiderOrder {
  id: string;
  tracking_id: string;
  sender_name: string;
  phone: string;
  pickup_location: string;
  drop_location: string;
  item_category: string;
  parcel_details: string;
  fare: number | null;
  status: string;
  created_at: string;
}

interface AdminRiderItem {
  id: string;
  application_id: string;
  full_name: string;
  phone: string;
  area: string;
  vehicle_type: string;
  license_number: string;
  availability: string;
  aadhaar_photo?: string;
  vehicle_photo?: string;
  status: 'pending' | 'approved' | 'rejected';
  created_at: string;
}

const ZONE_OPTIONS = Array.from(
  new Set([
    ...BUSINESS_INFO.areas,
    'Dilshuknagar',
    'Uppal',
  ])
);

export default function OwnerDriverPortal() {
  const {
    token: adminToken,
    email: adminEmail,
    setSession,
    logout: logoutAdmin,
    riderToken,
    riderProfile,
    setRiderSession,
    logoutRider,
  } = useAuth();

  const [activeTab, setActiveTab] = useState<TabKey>('riderReg');

  // 1. Registration form state
  const [rName, setRName] = useState('');
  const [rPhone, setRPhone] = useState('');
  const [rPassword, setRPassword] = useState('');
  const [rZone, setRZone] = useState('Vanasthalipuram');
  const [rVehicleType, setRVehicleType] = useState('Two-Wheeler (Petrol)');
  const [rLicense, setRLicense] = useState('');
  const [rShift, setRShift] = useState('Full day (6 AM – 10 PM)');
  const [aadhaarDataUrl, setAadhaarDataUrl] = useState('');
  const [vehicleDataUrl, setVehicleDataUrl] = useState('');
  const [regBusy, setRegBusy] = useState(false);
  const [regError, setRegError] = useState('');
  const [regSuccess, setRegSuccess] = useState<{application_id: string; name: string} | null>(null);

  // 2. Rider Login & Orders state
  const [loginPhone, setLoginPhone] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginBusy, setLoginBusy] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [availableOrders, setAvailableOrders] = useState<RiderOrder[]>([]);
  const [myOrders, setMyOrders] = useState<RiderOrder[]>([]);
  const [ordersBusy, setOrdersBusy] = useState(false);
  const [ordersNotice, setOrdersNotice] = useState('');
  const [ordersError, setOrdersError] = useState('');

  // 3. Owner Admin state
  const [adminNeedsSetup, setAdminNeedsSetup] = useState<boolean | null>(null);
  const [staffEmail, setStaffEmail] = useState('');
  const [staffPassword, setStaffPassword] = useState('');
  const [staffConfirm, setStaffConfirm] = useState('');
  const [staffError, setStaffError] = useState('');
  const [staffBusy, setStaffBusy] = useState(false);
  const [adminRiders, setAdminRiders] = useState<AdminRiderItem[]>([]);
  const [adminLoading, setAdminLoading] = useState(false);
  const [adminNotice, setAdminNotice] = useState('');
  const [adminError, setAdminError] = useState('');
  const [zoomPhoto, setZoomPhoto] = useState<{title: string; src: string} | null>(null);

  const handlePhotoSelect = async (
    e: ChangeEvent<HTMLInputElement>,
    setter: (dataUrl: string) => void
  ) => {
    const file = e.target.files?.[0];
    if (!file) {
      setter('');
      return;
    }
    setRegError('');
    try {
      const dataUrl = await compressImageFileToDataUrl(file);
      setter(dataUrl);
    } catch (err) {
      setter('');
      setRegError(err instanceof Error ? err.message : 'ఫోటో అప్లోడ్ లోపం.');
    }
  };

  const handleRegisterRider = async (e: FormEvent) => {
    e.preventDefault();
    setRegError('');
    setRegSuccess(null);

    if (!aadhaarDataUrl || !vehicleDataUrl) {
      setRegError('దయచేసి ఆధార్ కార్డ్ ఫోటో మరియు బండి ఫోటో రెండూ అప్లోడ్ చేయండి.');
      return;
    }

    setRegBusy(true);
    try {
      const res = await fetch(`${API}/riders`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          full_name: rName,
          phone: rPhone,
          password: rPassword,
          area: rZone,
          vehicle_type: rVehicleType,
          license_number: rLicense,
          availability: rShift,
          aadhaar_photo: aadhaarDataUrl,
          vehicle_photo: vehicleDataUrl,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setRegError(data.detail || 'రిజిస్ట్రేషన్ విఫలమైంది.');
        return;
      }
      setRegSuccess({application_id: data.application_id, name: rName});
      setRName('');
      setRPhone('');
      setRPassword('');
      setRLicense('');
      setAadhaarDataUrl('');
      setVehicleDataUrl('');
    } catch {
      setRegError('సర్వర్‌తో కనెక్ట్ కాలేదు. దయచేసి మళ్ళీ ప్రయత్నించండి.');
    } finally {
      setRegBusy(false);
    }
  };

  const loadRiderOrders = useCallback(async () => {
    if (!riderToken) return;
    setOrdersBusy(true);
    try {
      const res = await fetch(`${API}/rider/orders`, {
        headers: {Authorization: `Bearer ${riderToken}`},
      });
      if (res.status === 401 || res.status === 403) {
        logoutRider();
        return;
      }
      const data = await res.json();
      if (!res.ok) {
        setOrdersError(data.detail || 'ఆర్డర్లు లోడ్ కాలేదు.');
        return;
      }
      setAvailableOrders(Array.isArray(data.available) ? data.available : []);
      setMyOrders(Array.isArray(data.myOrders) ? data.myOrders : []);
      setOrdersError('');
    } catch {
      setOrdersError('ఆర్డర్లు లోడ్ చేయడంలో నెట్‌వర్క్ లోపం.');
    } finally {
      setOrdersBusy(false);
    }
  }, [logoutRider, riderToken]);

  useEffect(() => {
    if (!riderToken || activeTab !== 'riderLogin') return;
    loadRiderOrders();
    const timer = window.setInterval(loadRiderOrders, 8000);
    return () => window.clearInterval(timer);
  }, [activeTab, loadRiderOrders, riderToken]);

  const handleRiderLogin = async (e: FormEvent) => {
    e.preventDefault();
    setLoginError('');
    setOrdersNotice('');
    setLoginBusy(true);
    try {
      const res = await fetch(`${API}/rider/login`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          phone: loginPhone.trim(),
          password: loginPassword,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setLoginError(
          data.detail || 'తప్పు మొబైల్ నెంబర్, పాస్వర్డ్ లేదా అడ్మిన్ ఇంకా అప్రూవ్ చేయలేదు!'
        );
        return;
      }
      setRiderSession(data.token, data.rider);
      setLoginPassword('');
    } catch {
      setLoginError('సర్వర్‌తో కనెక్ట్ కాలేదు. మళ్ళీ ప్రయత్నించండి.');
    } finally {
      setLoginBusy(false);
    }
  };

  const acceptOrder = async (orderId: string) => {
    if (!riderToken) return;
    setOrdersError('');
    setOrdersNotice('');
    try {
      const res = await fetch(`${API}/rider/orders/${encodeURIComponent(orderId)}/accept`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${riderToken}`,
        },
      });
      const data = await res.json();
      if (!res.ok) {
        setOrdersError(data.detail || 'ఆర్డర్ తీసుకోవడంలో లోపం జరిగింది.');
        return;
      }
      setOrdersNotice(`ఆర్డర్ (${data.tracking_id}) మీ పేరుతో కన్ఫర్మ్ అయింది!`);
      await loadRiderOrders();
    } catch {
      setOrdersError('నెట్‌వర్క్ లోపం.');
    }
  };

  const loadAdminRiders = useCallback(async () => {
    if (!adminToken) return;
    setAdminLoading(true);
    try {
      const res = await fetch(`${API}/admin/riders`, {
        headers: {Authorization: `Bearer ${adminToken}`},
      });
      if (res.status === 401) {
        logoutAdmin();
        return;
      }
      const data = await res.json();
      if (!res.ok) {
        setAdminError(data.detail || 'రైడర్ జాబితా లోడ్ కాలేదు.');
        return;
      }
      setAdminRiders(Array.isArray(data) ? data : []);
      setAdminError('');
    } catch {
      setAdminError('అడ్మిన్ సర్వర్‌తో కనెక్ట్ కాలేదు.');
    } finally {
      setAdminLoading(false);
    }
  }, [adminToken, logoutAdmin]);

  useEffect(() => {
    if (activeTab !== 'adminPanel') return;
    if (adminToken) {
      loadAdminRiders();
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
  }, [activeTab, adminToken, loadAdminRiders]);

  const handleStaffLogin = async (e: FormEvent) => {
    e.preventDefault();
    setStaffError('');
    if (adminNeedsSetup && staffPassword !== staffConfirm) {
      setStaffError('Passwords do not match.');
      return;
    }
    setStaffBusy(true);
    try {
      const endpoint = adminNeedsSetup ? `${API}/auth/setup` : `${API}/auth/login`;
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({email: staffEmail, password: staffPassword}),
      });
      const data = await res.json();
      if (!res.ok) {
        setStaffError(data.detail || 'Authentication failed.');
        return;
      }
      setSession(data.token, data.email);
      setStaffPassword('');
      setStaffConfirm('');
    } catch {
      setStaffError('Could not connect to server.');
    } finally {
      setStaffBusy(false);
    }
  };

  const approveOrRejectRider = async (
    riderId: string,
    status: 'approved' | 'rejected'
  ) => {
    if (!adminToken) return;
    setAdminError('');
    setAdminNotice('');
    try {
      const res = await fetch(`${API}/admin/riders/${encodeURIComponent(riderId)}`, {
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
        setAdminError(data.detail || 'స్టేటస్ అప్డేట్ విఫలమైంది.');
        return;
      }
      setAdminNotice(
        status === 'approved'
          ? `రైడర్ ${data.full_name} అప్రూవ్ చేయబడ్డారు! ID: ${data.application_id}`
          : `రైడర్ ${data.full_name} తిరస్కరించబడ్డారు.`
      );
      await loadAdminRiders();
    } catch {
      setAdminError('నెట్‌వర్క్ లోపం.');
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] text-[#202124] flex flex-col">
      <Nav />

      {/* Top Portal Tabs */}
      <div
        data-testid="sspart-owner-driver-tabs"
        className="sticky top-16 z-30 border-b border-slate-800 bg-[#202124] px-3 py-3 shadow-md"
      >
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-center gap-2.5">
          <button
            type="button"
            onClick={() => setActiveTab('riderReg')}
            data-testid="sspart-tab-register"
            className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2.5 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
              activeTab === 'riderReg'
                ? 'bg-[#f26822] text-white shadow'
                : 'bg-[#444] text-white hover:bg-[#5a5a5a]'
            }`}
          >
            <UserPlus size={15} />
            📝 రైడర్ రిజిస్ట్రేషన్
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('riderLogin')}
            data-testid="sspart-tab-login"
            className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2.5 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
              activeTab === 'riderLogin'
                ? 'bg-[#f26822] text-white shadow'
                : 'bg-[#444] text-white hover:bg-[#5a5a5a]'
            }`}
          >
            <KeyRound size={15} />
            🔑 రైడర్ లాగిన్
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('adminPanel')}
            data-testid="sspart-tab-admin"
            className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2.5 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
              activeTab === 'adminPanel'
                ? 'bg-[#f26822] text-white shadow'
                : 'bg-[#444] text-white hover:bg-[#5a5a5a]'
            }`}
          >
            <ShieldCheck size={15} />
            🛡️ అడ్మిన్ పోర్టల్
          </button>
        </div>
      </div>

      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-8 sm:px-6">
        {/* 1. RIDER REGISTRATION */}
        {activeTab === 'riderReg' && (
          <section
            data-testid="sspart-rider-reg-section"
            className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm"
          >
            <h1 className="border-b-2 border-slate-100 pb-3 font-display text-xl sm:text-2xl font-bold text-[#f26822]">
              SSPART COURIER - Rider Application
            </h1>

            {regSuccess && (
              <div
                data-testid="sspart-rider-reg-success"
                className="mt-5 rounded-xl border border-emerald-300 bg-emerald-50 p-4 text-sm text-emerald-900"
              >
                <div className="flex items-center gap-2 font-bold">
                  <CheckCircle2 size={18} className="text-emerald-600 shrink-0" />
                  <span>రిజిస్ట్రేషన్ విజయవంతమైంది!</span>
                </div>
                <p className="mt-1.5 text-xs sm:text-sm">
                  దరఖాస్తుదారు: <strong>{regSuccess.name}</strong> · Rider Reference ID:{' '}
                  <strong className="font-mono">{regSuccess.application_id}</strong>
                </p>
                <p className="mt-1 text-xs text-emerald-800">
                  అడ్మిన్ మీ ఆధార్ &amp; బండి ఫోటోను పరిశీలించి అప్రూవల్ ఇచ్చిన తర్వాత మీరు మీ ఫోన్ నెంబర్ మరియు పాస్వర్డ్‌తో లాగిన్ కావచ్చు.
                </p>
              </div>
            )}

            {regError && (
              <p
                data-testid="sspart-rider-reg-error"
                className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs sm:text-sm font-semibold text-red-700"
              >
                {regError}
              </p>
            )}

            <form onSubmit={handleRegisterRider} className="mt-6 space-y-4">
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-slate-800">
                  Full name *
                </label>
                <input
                  type="text"
                  required
                  value={rName}
                  onChange={(e) => setRName(e.target.value)}
                  placeholder="Your full name"
                  data-testid="sspart-reg-name"
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#f26822] focus:outline-none"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-slate-800">
                    Mobile number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={rPhone}
                    onChange={(e) => setRPhone(e.target.value)}
                    placeholder="10-digit mobile"
                    data-testid="sspart-reg-phone"
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm font-mono focus:border-[#f26822] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-slate-800">
                    🔒 Create Password *
                  </label>
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={rPassword}
                    onChange={(e) => setRPassword(e.target.value)}
                    placeholder="లాగిన్ పాస్వర్డ్ ఇవ్వండి (min 6)"
                    data-testid="sspart-reg-password"
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#f26822] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-slate-800">
                    Preferred delivery zone *
                  </label>
                  <select
                    value={rZone}
                    onChange={(e) => setRZone(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#f26822] focus:outline-none"
                  >
                    {ZONE_OPTIONS.map((z) => (
                      <option key={z} value={z}>
                        {z}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-slate-800">
                    Vehicle type *
                  </label>
                  <select
                    value={rVehicleType}
                    onChange={(e) => setRVehicleType(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#f26822] focus:outline-none"
                  >
                    <option value="Two-Wheeler (Petrol)">Two-Wheeler (Petrol)</option>
                    <option value="Two-Wheeler (EV)">Two-Wheeler (EV)</option>
                    <option value="Delivery Boy Cycle">Delivery Boy Cycle</option>
                  </select>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-slate-800">
                    Driving licence number
                  </label>
                  <input
                    type="text"
                    required
                    value={rLicense}
                    onChange={(e) => setRLicense(e.target.value)}
                    placeholder="e.g. TS07-2021-001234"
                    data-testid="sspart-reg-license"
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm font-mono uppercase focus:border-[#f26822] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-slate-800">
                    Shift availability
                  </label>
                  <select
                    value={rShift}
                    onChange={(e) => setRShift(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#f26822] focus:outline-none"
                  >
                    <option value="Full day (6 AM – 10 PM)">Full day (6 AM – 10 PM)</option>
                    <option value="Morning Shift">Morning Shift</option>
                    <option value="Evening Shift">Evening Shift</option>
                  </select>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                  <label className="mb-1.5 block text-sm font-semibold text-slate-800">
                    📄 ఆధార్ కార్డ్ ఫోటో అప్లోడ్ చేయండి *
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    required
                    onChange={(e) => handlePhotoSelect(e, setAadhaarDataUrl)}
                    data-testid="sspart-reg-aadhaar-file"
                    className="w-full text-xs text-slate-600 file:mr-3 file:rounded-md file:border-0 file:bg-[#f26822] file:px-3 file:py-1.5 file:text-xs file:font-bold file:text-white hover:file:bg-[#d95719]"
                  />
                  {getSafeImageDataUrl(aadhaarDataUrl) && (
                    <img
                      src={getSafeImageDataUrl(aadhaarDataUrl)!}
                      alt="Aadhaar preview"
                      className="mt-2.5 h-20 w-full rounded-lg border border-slate-200 object-cover"
                    />
                  )}
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                  <label className="mb-1.5 block text-sm font-semibold text-slate-800">
                    🏍️ బండి ఫోటో అప్లోడ్ చేయండి *
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    required
                    onChange={(e) => handlePhotoSelect(e, setVehicleDataUrl)}
                    data-testid="sspart-reg-vehicle-file"
                    className="w-full text-xs text-slate-600 file:mr-3 file:rounded-md file:border-0 file:bg-[#f26822] file:px-3 file:py-1.5 file:text-xs file:font-bold file:text-white hover:file:bg-[#d95719]"
                  />
                  {getSafeImageDataUrl(vehicleDataUrl) && (
                    <img
                      src={getSafeImageDataUrl(vehicleDataUrl)!}
                      alt="Vehicle preview"
                      className="mt-2.5 h-20 w-full rounded-lg border border-slate-200 object-cover"
                    />
                  )}
                </div>
              </div>

              <button
                type="submit"
                disabled={regBusy}
                data-testid="sspart-reg-submit"
                className="w-full rounded-lg bg-[#f26822] py-3.5 text-sm sm:text-base font-bold text-white shadow-md shadow-[#f26822]/25 transition-colors hover:bg-[#d95719] disabled:opacity-60 cursor-pointer"
              >
                {regBusy ? 'సబ్మిట్ అవుతోంది…' : 'Submit rider application ↗'}
              </button>
            </form>
          </section>
        )}

        {/* 2. RIDER PASSWORD LOGIN & DASHBOARD */}
        {activeTab === 'riderLogin' && (
          <section
            data-testid="sspart-rider-login-section"
            className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm"
          >
            {!riderToken || !riderProfile ? (
              <div>
                <h2 className="border-b-2 border-slate-100 pb-3 font-display text-xl sm:text-2xl font-bold text-[#f26822]">
                  🔑 రైడర్ పాస్వర్డ్ లాగిన్
                </h2>

                {loginError && (
                  <p
                    data-testid="sspart-rider-login-error"
                    className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs sm:text-sm font-semibold text-red-700"
                  >
                    {loginError}
                  </p>
                )}

                <form onSubmit={handleRiderLogin} className="mt-5 space-y-4">
                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-slate-800">
                      మొబైల్ నెంబర్
                    </label>
                    <input
                      type="tel"
                      required
                      value={loginPhone}
                      onChange={(e) => setLoginPhone(e.target.value)}
                      placeholder="మీ మొబైల్ నెంబర్ ఎంటర్ చేయండి"
                      data-testid="sspart-login-phone"
                      className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm font-mono focus:border-[#f26822] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-slate-800">
                      పాస్వర్డ్
                    </label>
                    <input
                      type="password"
                      required
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      placeholder="మీ పాస్వర్డ్ ఎంటర్ చేయండి"
                      data-testid="sspart-login-password"
                      className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#f26822] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loginBusy}
                    data-testid="sspart-login-submit"
                    className="w-full rounded-lg bg-[#f26822] py-3.5 text-sm sm:text-base font-bold text-white shadow-md shadow-[#f26822]/25 transition-colors hover:bg-[#d95719] disabled:opacity-60 cursor-pointer"
                  >
                    {loginBusy ? 'లాగిన్ అవుతోంది…' : 'లాగిన్ అవ్వండి'}
                  </button>
                </form>
              </div>
            ) : (
              <div data-testid="sspart-rider-dashboard">
                <div className="rounded-xl bg-[#e8f0fe] p-5 text-center">
                  <h2 className="font-display text-xl font-bold text-[#f26822]">
                    స్వాగతం, {riderProfile.full_name}
                  </h2>
                  <p className="mt-1 text-sm">
                    <strong>రైడర్ ID:</strong>{' '}
                    <span className="font-mono font-bold text-[#28a745]">
                      {riderProfile.application_id}
                    </span>
                  </p>
                  <p className="mt-1 text-sm">
                    స్టేటస్:{' '}
                    <span className="font-bold text-emerald-700">Online &amp; Ready</span>
                  </p>
                  <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                    <button
                      type="button"
                      onClick={loadRiderOrders}
                      disabled={ordersBusy}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
                    >
                      <RefreshCw size={13} className={ordersBusy ? 'animate-spin' : ''} />
                      ఆర్డర్లు రిఫ్రెష్
                    </button>
                    <Link
                      to="/rider"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#f26822] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#d95719]"
                    >
                      <Bike size={13} />
                      పూర్తి రైడర్ బోర్డు ఓపెన్
                    </Link>
                    <button
                      type="button"
                      onClick={logoutRider}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-bold text-white hover:bg-slate-800 cursor-pointer"
                    >
                      <LogOut size={13} />
                      లాగ్ అవుట్
                    </button>
                  </div>
                </div>

                {ordersNotice && (
                  <p className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs sm:text-sm font-semibold text-emerald-800">
                    {ordersNotice}
                  </p>
                )}

                {ordersError && (
                  <p className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs sm:text-sm font-semibold text-red-700">
                    {ordersError}
                  </p>
                )}

                <h3 className="mt-6 text-base font-bold text-slate-900">
                  📥 డెలివరీ ఆర్డర్లు ({availableOrders.length})
                </h3>
                <div className="mt-3 space-y-3">
                  {availableOrders.length === 0 ? (
                    <p className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center text-sm text-slate-500">
                      ప్రస్తుతం కొత్త ఆర్డర్లు ఏవీ లేవు.
                    </p>
                  ) : (
                    availableOrders.map((order) => (
                      <div
                        key={order.id}
                        className="rounded-xl border border-slate-200 border-l-4 border-l-[#f26822] bg-slate-50 p-4"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-xs font-bold text-[#f26822]">
                            {order.tracking_id}
                          </span>
                          <span className="font-mono text-sm font-extrabold text-emerald-700">
                            {order.fare !== null ? `₹${order.fare}` : '₹30+'}
                          </span>
                        </div>
                        <p className="mt-1 text-sm font-bold text-slate-900">
                          కస్టమర్: {order.sender_name} ({order.phone})
                        </p>
                        <div className="mt-2 space-y-1 text-xs text-slate-700">
                          <p className="flex items-start gap-1.5">
                            <MapPin size={13} className="mt-0.5 text-[#f26822] shrink-0" />
                            <span>
                              <strong>పికప్:</strong> {order.pickup_location}
                            </span>
                          </p>
                          <p className="flex items-start gap-1.5">
                            <Navigation size={13} className="mt-0.5 text-emerald-600 shrink-0" />
                            <span>
                              <strong>డ్రాప్:</strong> {order.drop_location}
                            </span>
                          </p>
                          <p>
                            <strong>వివరాలు:</strong> {order.parcel_details}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => acceptOrder(order.id)}
                          className="mt-3 rounded-lg bg-[#28a745] px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700 cursor-pointer"
                        >
                          ఆర్డర్ తీసుకోండి (Accept)
                        </button>
                      </div>
                    ))
                  )}
                </div>

                {myOrders.length > 0 && (
                  <div className="mt-6 border-t border-slate-200 pt-5">
                    <h4 className="text-sm font-bold text-slate-900">
                      ✅ నా డెలివరీలు ({myOrders.length})
                    </h4>
                    <div className="mt-2.5 space-y-2.5">
                      {myOrders.map((o) => (
                        <div
                          key={o.id}
                          className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-3.5 text-xs"
                        >
                          <div className="flex items-center justify-between font-bold">
                            <span className="font-mono text-emerald-900">{o.tracking_id}</span>
                            <span className="text-[#f26822]">
                              {STATUS_LABELS[o.status] || o.status}
                            </span>
                          </div>
                          <p className="mt-1 text-slate-700">
                            {o.pickup_location} → {o.drop_location}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </section>
        )}

        {/* 3. OWNER ADMIN PORTAL */}
        {activeTab === 'adminPanel' && (
          <section
            data-testid="sspart-admin-panel-section"
            className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-slate-100 pb-3">
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#f26822]">
                🛡️ అడ్మిన్ డాష్బోర్డ్ - రైడర్ వెరిఫికేషన్
              </h2>
              {adminToken && (
                <button
                  type="button"
                  onClick={loadAdminRiders}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  <RefreshCw size={13} className={adminLoading ? 'animate-spin' : ''} />
                  Refresh
                </button>
              )}
            </div>

            {!adminToken ? (
              <div className="mt-5 rounded-xl border border-amber-200 bg-[#fff3cd] p-5 text-center">
                <div className="inline-flex items-center gap-1.5 text-base font-bold text-[#856404]">
                  <Lock size={17} />
                  <span>
                    {adminNeedsSetup
                      ? 'ఓనర్ అడ్మిన్ మొదటిసారి సెటప్ (Setup Owner Admin)'
                      : '🔒 ఓనర్ అడ్మిన్ లాగిన్'}
                  </span>
                </div>
                <p className="mt-1.5 text-xs sm:text-sm text-slate-700">
                  {adminNeedsSetup
                    ? 'ఈ ప్యానెల్ కేవలం మీకు (ఓనర్) మాత్రమే చెందుతుంది. మీ ఇమెయిల్ మరియు పాస్వర్డ్‌ను సెట్ చేయండి.'
                    : 'ఈ ప్యానెల్ కేవలం మీకు (ఓనర్) మాత్రమే చెందుతుంది. మీ అడ్మిన్ ఇమెయిల్ & పాస్వర్డ్ ఎంటర్ చేయండి.'}
                </p>

                {staffError && (
                  <p className="mx-auto mt-3 max-w-sm rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-red-700">
                    {staffError}
                  </p>
                )}

                <form
                  onSubmit={handleStaffLogin}
                  className="mx-auto mt-4 max-w-sm space-y-3 text-left"
                >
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
                      placeholder="అడ్మిన్ ఇమెయిల్ (e.g. admin@sspotcourier.in)"
                      data-testid="sspart-admin-email"
                      className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-9 pr-3 text-sm focus:border-[#856404] focus:outline-none"
                    />
                  </div>

                  <input
                    type="password"
                    required
                    minLength={adminNeedsSetup ? 8 : 1}
                    value={staffPassword}
                    onChange={(e) => setStaffPassword(e.target.value)}
                    placeholder={
                      adminNeedsSetup ? 'కొత్త పాస్వర్డ్ (min 8 chars)' : 'అడ్మిన్ పాస్వర్డ్'
                    }
                    data-testid="sspart-admin-password"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#856404] focus:outline-none"
                  />

                  {adminNeedsSetup && (
                    <input
                      type="password"
                      required
                      minLength={8}
                      value={staffConfirm}
                      onChange={(e) => setStaffConfirm(e.target.value)}
                      placeholder="పాస్వర్డ్ నిర్ధారించండి (Confirm password)"
                      className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#856404] focus:outline-none"
                    />
                  )}

                  <button
                    type="submit"
                    disabled={staffBusy}
                    data-testid="sspart-admin-login-btn"
                    className="w-full rounded-lg bg-[#856404] py-3 text-sm font-bold text-white hover:bg-[#6d5203] disabled:opacity-60 cursor-pointer"
                  >
                    {staffBusy
                      ? 'సైన్ ఇన్ అవుతోంది…'
                      : adminNeedsSetup
                      ? 'అడ్మిన్ ఖాతా సెట్ చేసి లాగిన్ అవ్వండి'
                      : 'అడ్మిన్ లాగిన్'}
                  </button>
                </form>
              </div>
            ) : (
              <div className="mt-5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
                  <span>
                    డ్రైవర్లు అప్లోడ్ చేసిన ఆధార్ మరియు బండి ఫోటోలను పరిశీలించి అప్రూవల్ ఇవ్వండి.
                  </span>
                  <span className="font-mono text-slate-500">{adminEmail}</span>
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

                <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
                  <table className="w-full border-collapse text-center text-xs">
                    <thead>
                      <tr className="bg-slate-100 text-slate-700">
                        <th className="border-b border-slate-200 px-3 py-2.5">రైడర్ వివరాలు</th>
                        <th className="border-b border-slate-200 px-3 py-2.5">లైసెన్స్ / జోన్</th>
                        <th className="border-b border-slate-200 px-3 py-2.5">ఆధార్ ఫోటో</th>
                        <th className="border-b border-slate-200 px-3 py-2.5">బండి ఫోటో</th>
                        <th className="border-b border-slate-200 px-3 py-2.5">స్టేటస్</th>
                        <th className="border-b border-slate-200 px-3 py-2.5">చర్య (Action)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {adminRiders.length === 0 ? (
                        <tr>
                          <td colSpan={6} className="px-4 py-8 text-slate-500">
                            రైడర్ అప్లికేషన్స్ ఏవీ లేవు.
                          </td>
                        </tr>
                      ) : (
                        adminRiders.map((r) => {
                          const safeAadhaar = getSafeImageDataUrl(r.aadhaar_photo);
                          const safeVehicle = getSafeImageDataUrl(r.vehicle_photo);
                          return (
                            <tr key={r.id} className="border-b border-slate-200 hover:bg-slate-50">
                              <td className="px-3 py-2.5 text-left">
                                <strong className="block text-slate-900">{r.full_name}</strong>
                                <span className="font-mono text-slate-600">{r.phone}</span>
                              </td>
                              <td className="px-3 py-2.5 text-left">
                                <span className="block font-mono text-slate-800">
                                  {r.license_number || '—'}
                                </span>
                                <span className="text-slate-500">
                                  {r.area} · {r.vehicle_type}
                                </span>
                              </td>
                              <td className="px-3 py-2.5">
                                {safeAadhaar ? (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setZoomPhoto({
                                        title: `${r.full_name} — ఆధార్ కార్డ్`,
                                        src: safeAadhaar,
                                      })
                                    }
                                    title="Zoom Aadhaar"
                                    className="inline-block rounded border border-slate-300 p-0.5 hover:border-[#f26822] cursor-pointer"
                                  >
                                    <img
                                      src={safeAadhaar}
                                      alt="Aadhaar thumbnail"
                                      className="h-12 w-12 rounded object-cover"
                                    />
                                  </button>
                                ) : (
                                  <span className="inline-flex items-center gap-1 text-slate-400">
                                    <ImageIcon size={13} /> None
                                  </span>
                                )}
                              </td>
                              <td className="px-3 py-2.5">
                                {safeVehicle ? (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setZoomPhoto({
                                        title: `${r.full_name} — బండి ఫోటో`,
                                        src: safeVehicle,
                                      })
                                    }
                                    title="Zoom Vehicle"
                                    className="inline-block rounded border border-slate-300 p-0.5 hover:border-[#f26822] cursor-pointer"
                                  >
                                    <img
                                      src={safeVehicle}
                                      alt="Vehicle thumbnail"
                                      className="h-12 w-12 rounded object-cover"
                                    />
                                  </button>
                                ) : (
                                  <span className="inline-flex items-center gap-1 text-slate-400">
                                    <ImageIcon size={13} /> None
                                  </span>
                                )}
                              </td>
                              <td className="px-3 py-2.5">
                                <span
                                  className={`inline-block rounded px-2 py-1 text-[11px] font-bold capitalize ${
                                    r.status === 'approved'
                                      ? 'bg-[#28a745] text-white'
                                      : r.status === 'rejected'
                                      ? 'bg-red-100 text-red-700'
                                      : 'bg-[#ffc107] text-black'
                                  }`}
                                >
                                  {r.status}
                                </span>
                              </td>
                              <td className="px-3 py-2.5 whitespace-nowrap">
                                {r.status === 'pending' ? (
                                  <div className="flex items-center justify-center gap-1.5">
                                    <button
                                      type="button"
                                      onClick={() => approveOrRejectRider(r.id, 'approved')}
                                      data-testid={`sspart-approve-${r.phone}`}
                                      className="inline-flex items-center gap-1 rounded bg-[#28a745] px-2.5 py-1.5 text-[11px] font-bold text-white hover:bg-emerald-700 cursor-pointer"
                                    >
                                      <ClipboardCheck size={12} />
                                      Approve &amp; Give ID
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => approveOrRejectRider(r.id, 'rejected')}
                                      className="rounded border border-slate-300 bg-white px-2 py-1.5 text-[11px] font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
                                    >
                                      Reject
                                    </button>
                                  </div>
                                ) : (
                                  <span className="font-mono font-bold text-[#28a745]">
                                    {r.application_id}
                                  </span>
                                )}
                              </td>
                            </tr>
                          );
                        })
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </section>
        )}
      </main>

      {/* Safe In-App Photo Zoom Lightbox Modal */}
      {zoomPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-xs"
          onClick={() => setZoomPhoto(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl bg-white p-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-2 border-b border-slate-200 pb-2.5">
              <strong className="text-sm font-bold text-slate-900">{zoomPhoto.title}</strong>
              <button
                type="button"
                onClick={() => setZoomPhoto(null)}
                aria-label="Close preview"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>
            <img
              src={zoomPhoto.src}
              alt={zoomPhoto.title}
              className="mt-3 max-h-[75vh] w-full rounded-xl object-contain bg-slate-100"
            />
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
