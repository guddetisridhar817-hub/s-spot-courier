import {useCallback, useEffect, useRef, useState} from 'react';
import type {FormEvent} from 'react';
import {Link} from 'react-router-dom';
import {
  ArrowUpRight,
  Bell,
  BellOff,
  Bike,
  CheckCircle2,
  Clock,
  ExternalLink,
  LogOut,
  MapPin,
  Navigation,
  Package,
  Phone,
  RefreshCw,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import {Footer, Nav} from '@/src/components/Chrome';
import {useAuth} from '@/src/context/AuthContext';
import {API, STATUS_LABELS, playOrderRingTone} from '@/src/site';

interface RiderOrder {
  id: string;
  tracking_id: string;
  sender_name: string;
  phone: string;
  receiver_name: string;
  receiver_phone: string;
  pickup_location: string;
  drop_location: string;
  item_category: string;
  parcel_weight: string;
  delivery_option: 'standard' | 'express';
  parcel_details: string;
  status: string;
  fare: number | null;
  created_at: string;
  updated_at: string;
}

function getSafeHttpUrl(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed.startsWith('http://') && !trimmed.startsWith('https://')) {
    return null;
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

function formatTime(value: string): string {
  try {
    return new Date(value).toLocaleString('en-IN', {
      day: 'numeric',
      month: 'short',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });
  } catch {
    return value;
  }
}

function playNewOrderChime() {
  playOrderRingTone();
}

export default function RiderPortal() {
  const {riderToken, riderProfile, setRiderSession, logoutRider} = useAuth();
  const [phoneInput, setPhoneInput] = useState('');
  const [loginMode, setLoginMode] = useState<'password' | 'id'>('password');
  const [passwordInput, setPasswordInput] = useState('');
  const [riderIdInput, setRiderIdInput] = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState('');

  const [tab, setTab] = useState<'available' | 'mine'>('available');
  const [available, setAvailable] = useState<RiderOrder[]>([]);
  const [myOrders, setMyOrders] = useState<RiderOrder[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [banner, setBanner] = useState<{type: 'success' | 'error'; text: string} | null>(null);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const prevAvailableCountRef = useRef<number | null>(null);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setAuthLoading(true);
    setAuthError('');
    try {
      const payload =
        loginMode === 'password'
          ? {phone: phoneInput.trim(), password: passwordInput}
          : {phone: phoneInput.trim(), application_id: riderIdInput.trim().toUpperCase()};
      const res = await fetch(`${API}/rider/login`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.detail || 'రైడర్ లాగిన్ విఫలమైంది (Sign-in failed).');
        return;
      }
      setRiderSession(data.token, data.rider);
      setPasswordInput('');
    } catch {
      setAuthError('నెట్‌వర్క్ లోపం. దయచేసి మళ్లీ ప్రయత్నించండి.');
    } finally {
      setAuthLoading(false);
    }
  };

  const fetchOrders = useCallback(
    async (silent = false) => {
      if (!riderToken) return;
      if (!silent) setLoadingOrders(true);
      try {
        const res = await fetch(`${API}/rider/orders`, {
          headers: {Authorization: `Bearer ${riderToken}`},
        });
        if (res.status === 401 || res.status === 403) {
          logoutRider();
          return;
        }
        if (!res.ok) return;
        const data = (await res.json()) as {
          available: RiderOrder[];
          myOrders: RiderOrder[];
        };
        const nextAvailable = Array.isArray(data.available) ? data.available : [];
        const nextMine = Array.isArray(data.myOrders) ? data.myOrders : [];

        if (
          prevAvailableCountRef.current !== null &&
          nextAvailable.length > prevAvailableCountRef.current &&
          soundEnabled
        ) {
          playNewOrderChime();
        }
        prevAvailableCountRef.current = nextAvailable.length;

        setAvailable(nextAvailable);
        setMyOrders(nextMine);
      } catch {
        if (!silent) {
          setBanner({type: 'error', text: 'ఆర్డర్లు లోడ్ చేయడంలో సమస్య వచ్చింది.'});
        }
      } finally {
        if (!silent) setLoadingOrders(false);
      }
    },
    [logoutRider, riderToken, soundEnabled]
  );

  useEffect(() => {
    if (!riderToken) {
      prevAvailableCountRef.current = null;
      return;
    }
    fetchOrders(false);
    const timer = window.setInterval(() => {
      fetchOrders(true);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [fetchOrders, riderToken]);

  const acceptOrder = async (orderId: string) => {
    if (!riderToken) return;
    setBusyId(orderId);
    setBanner(null);
    try {
      const res = await fetch(`${API}/rider/orders/${encodeURIComponent(orderId)}/accept`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${riderToken}`,
        },
      });
      const data = await res.json();
      if (res.status === 401 || res.status === 403) {
        logoutRider();
        return;
      }
      if (!res.ok) {
        setBanner({
          type: 'error',
          text: data.detail || 'ఆర్డర్ తీసుకోవడంలో సమస్య వచ్చింది.',
        });
        await fetchOrders(true);
        return;
      }
      setBanner({
        type: 'success',
        text: `ఆర్డర్ (${data.tracking_id}) మీ పేరుతో కన్ఫర్మ్ అయింది! "నా డెలివరీలు" ట్యాబ్‌లో వివరాలు చూడండి.`,
      });
      await fetchOrders(true);
      setTab('mine');
    } catch {
      setBanner({type: 'error', text: 'నెట్‌వర్క్ లోపం. మళ్లీ ప్రయత్నించండి.'});
    } finally {
      setBusyId(null);
    }
  };

  const updateOrderStatus = async (
    orderId: string,
    status: 'picked_up' | 'in_transit' | 'out_for_delivery' | 'delivered'
  ) => {
    if (!riderToken) return;
    setBusyId(orderId);
    setBanner(null);
    try {
      const res = await fetch(`${API}/rider/orders/${encodeURIComponent(orderId)}/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${riderToken}`,
        },
        body: JSON.stringify({status}),
      });
      const data = await res.json();
      if (res.status === 401 || res.status === 403) {
        logoutRider();
        return;
      }
      if (!res.ok) {
        setBanner({type: 'error', text: data.detail || 'స్టేటస్ అప్డేట్ చేయలేకపోయాము.'});
        return;
      }
      setBanner({
        type: 'success',
        text: `ఆర్డర్ (${data.tracking_id}) స్టేటస్ "${STATUS_LABELS[status] || status}" గా అప్డేట్ అయింది.`,
      });
      await fetchOrders(true);
    } catch {
      setBanner({type: 'error', text: 'నెట్‌వర్క్ లోపం. మళ్లీ ప్రయత్నించండి.'});
    } finally {
      setBusyId(null);
    }
  };

  const renderLocationRow = (label: string, value: string, accent: 'amber' | 'green') => {
    const safeMapUrl = getSafeHttpUrl(value);
    return (
      <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-start gap-2 min-w-0">
            <MapPin
              size={15}
              className={`mt-0.5 shrink-0 ${
                accent === 'amber' ? 'text-[#FF6B00]' : 'text-[#10B981]'
              }`}
            />
            <div className="min-w-0">
              <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-500">
                {label}
              </span>
              <span className="mt-0.5 block break-words text-sm font-medium text-slate-900">
                {safeMapUrl ? 'Google Maps లైవ్ లొకేషన్' : value}
              </span>
            </div>
          </div>

          {safeMapUrl && (
            <a
              href={safeMapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-blue-200 bg-blue-50 px-2.5 py-1.5 text-xs font-bold text-blue-700 hover:bg-blue-100 whitespace-nowrap"
            >
              <Navigation size={12} />
              <span>మ్యాప్ ఓపెన్</span>
              <ExternalLink size={11} />
            </a>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 flex flex-col">
      <Nav />

      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-8 sm:px-6 lg:py-12">
        {!riderToken || !riderProfile ? (
          <section
            data-testid="rider-login-card"
            className="mx-auto max-w-md rounded-2xl border-2 border-slate-200 bg-white p-6 sm:p-8 shadow-md"
          >
            <div className="flex items-center gap-3">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-[#FF6B00] shrink-0">
                <Bike size={22} />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#FF6B00]">
                  Sspart Rider Portal
                </p>
                <h1 className="font-display text-2xl font-extrabold text-slate-900">
                  రైడర్ లైవ్ ఆర్డర్ల లాగిన్
                </h1>
              </div>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              కొత్త బుకింగ్ రాగానే ఇక్కడే చూసి <strong>Accept</strong> చేయడానికి మీ నమోదైన మొబైల్ నంబర్
              మరియు <strong>పాస్వర్డ్</strong> లేదా <strong>Rider ID</strong> తో లాగిన్ అవ్వండి.
            </p>

            <div className="mt-4 grid grid-cols-2 gap-1.5 rounded-xl border border-slate-200 bg-slate-100 p-1">
              <button
                type="button"
                onClick={() => {
                  setLoginMode('password');
                  setAuthError('');
                }}
                className={`rounded-lg py-2 text-xs font-bold transition-colors cursor-pointer ${
                  loginMode === 'password'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                🔑 పాస్వర్డ్ లాగిన్
              </button>
              <button
                type="button"
                onClick={() => {
                  setLoginMode('id');
                  setAuthError('');
                }}
                className={`rounded-lg py-2 text-xs font-bold transition-colors cursor-pointer ${
                  loginMode === 'id'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                🪪 Rider ID లాగిన్
              </button>
            </div>

            <form onSubmit={handleLogin} data-testid="rider-login-form" className="mt-5 space-y-4">
              <label className="block text-xs font-semibold text-slate-700">
                నమోదైన ఫోన్ నంబర్ (Registered Mobile Number) *
                <input
                  required
                  type="tel"
                  value={phoneInput}
                  onChange={(e) => setPhoneInput(e.target.value)}
                  placeholder="10-digit mobile number"
                  data-testid="rider-login-phone"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#FF6B00] focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                />
              </label>

              {loginMode === 'password' ? (
                <label className="block text-xs font-semibold text-slate-700">
                  పాస్వర్డ్ (Password) *
                  <input
                    required
                    type="password"
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    placeholder="మీరు సెట్ చేసిన పాస్వర్డ్"
                    data-testid="rider-login-password"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#FF6B00] focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                  />
                </label>
              ) : (
                <label className="block text-xs font-semibold text-slate-700">
                  రైడర్ ID (Rider Application ID) *
                  <input
                    required
                    type="text"
                    value={riderIdInput}
                    onChange={(e) => setRiderIdInput(e.target.value.toUpperCase())}
                    placeholder="ఉదా: RID-2048"
                    data-testid="rider-login-id"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 font-mono text-sm uppercase text-slate-900 placeholder:normal-case placeholder:font-sans placeholder:text-slate-400 focus:border-[#FF6B00] focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                  />
                </label>
              )}

              {authError && (
                <p
                  role="alert"
                  data-testid="rider-login-error"
                  className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700"
                >
                  {authError}
                </p>
              )}

              <button
                type="submit"
                disabled={authLoading}
                data-testid="rider-login-submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#FF6B00] px-5 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-orange-600 disabled:opacity-60 cursor-pointer"
              >
                <ShieldCheck size={17} />
                <span>{authLoading ? 'లాగిన్ అవుతోంది…' : 'లైవ్ ఆర్డర్లు చూడండి (Sign In)'}</span>
              </button>
            </form>

            <div className="mt-6 border-t border-slate-200 pt-5 text-xs text-slate-600 flex flex-wrap items-center justify-between gap-3">
              <Link
                to="/driver-portal"
                className="inline-flex items-center gap-1 font-bold text-slate-800 hover:text-[#FF6B00]"
              >
                ఓనర్ &amp; డ్రైవర్ పోర్టల్ <ArrowUpRight size={14} />
              </Link>
              <Link
                to="/join-rider"
                className="inline-flex items-center gap-1 font-bold text-[#FF6B00] hover:underline"
              >
                రైడర్‌గా అప్లై చేయండి <ArrowUpRight size={14} />
              </Link>
            </div>
          </section>
        ) : (
          <div data-testid="rider-live-board" className="space-y-6">
            {/* Active Rider Header Bar */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-[#10B981] shrink-0">
                    <Bike size={22} />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h1 className="font-display text-xl font-extrabold text-slate-900">
                        {riderProfile.full_name}
                      </h1>
                      <span className="font-mono text-xs font-bold text-[#FF6B00] tabular-nums">
                        {riderProfile.application_id}
                      </span>
                      <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                        Online &amp; Ready
                      </span>
                    </div>
                    <p className="text-xs text-slate-500">
                      {riderProfile.area} · {riderProfile.vehicle_type} · ప్రతి 5 సెకన్లకు ఆటో-అప్డేట్
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setSoundEnabled((v) => !v)}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                      soundEnabled
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                        : 'border-slate-200 bg-white text-slate-600'
                    }`}
                  >
                    {soundEnabled ? <Bell size={14} /> : <BellOff size={14} />}
                    <span>{soundEnabled ? 'రింగ్టోన్ ఆన్' : 'రింగ్టోన్ ఆఫ్'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSoundEnabled(true);
                      playOrderRingTone();
                    }}
                    data-testid="rider-test-ringtone-button"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-orange-200 bg-orange-50 px-3 py-2 text-xs font-semibold text-[#c2410c] hover:bg-orange-100 cursor-pointer"
                  >
                    <span>🔔 రింగ్ టెస్ట్</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => fetchOrders(false)}
                    data-testid="rider-refresh-button"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    <RefreshCw size={14} className={loadingOrders ? 'animate-spin' : ''} />
                    <span>Refresh</span>
                  </button>
                  <button
                    type="button"
                    onClick={logoutRider}
                    data-testid="rider-logout-button"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-2 text-xs font-semibold text-white hover:bg-slate-800 cursor-pointer"
                  >
                    <LogOut size={14} />
                    <span>లాగ్ అవుట్</span>
                  </button>
                </div>
              </div>

              {/* Tabs */}
              <div className="mt-5 grid grid-cols-2 gap-2 rounded-xl border border-slate-200 bg-slate-100 p-1">
                <button
                  type="button"
                  onClick={() => setTab('available')}
                  data-testid="rider-tab-available"
                  className={`rounded-lg px-3 py-2.5 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                    tab === 'available'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  కొత్త ఆర్డర్లు ({available.length})
                </button>
                <button
                  type="button"
                  onClick={() => setTab('mine')}
                  data-testid="rider-tab-mine"
                  className={`rounded-lg px-3 py-2.5 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                    tab === 'mine'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  నా డెలివరీలు ({myOrders.length})
                </button>
              </div>
            </section>

            {banner && (
              <div
                role={banner.type === 'error' ? 'alert' : 'status'}
                data-testid="rider-action-banner"
                className={`rounded-xl border px-4 py-3 text-sm font-medium ${
                  banner.type === 'success'
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                    : 'border-red-200 bg-red-50 text-red-800'
                }`}
              >
                {banner.text}
              </div>
            )}

            {/* Order Cards */}
            {tab === 'available' ? (
              <section className="space-y-4" data-testid="rider-available-list">
                {available.length === 0 ? (
                  <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
                    <Package size={32} className="mx-auto text-slate-400" />
                    <h2 className="mt-3 font-display text-lg font-bold text-slate-900">
                      ప్రస్తుతం కొత్త ఆర్డర్లు లేవు
                    </h2>
                    <p className="mt-1 text-sm text-slate-500">
                      కస్టమర్ బుకింగ్ చేయగానే ఇక్కడ ఆటోమేటిక్‌గా కనిపిస్తుంది.
                    </p>
                  </div>
                ) : (
                  available.map((order) => (
                    <article
                      key={order.id}
                      data-testid={`available-order-${order.tracking_id}`}
                      className="rounded-2xl border-2 border-orange-200 bg-white p-5 shadow-sm space-y-4"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-3">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono text-sm font-extrabold text-[#FF6B00] tabular-nums">
                              {order.tracking_id}
                            </span>
                            <span className="text-xs text-slate-400">·</span>
                            <span className="text-xs font-semibold text-slate-700">
                              {order.item_category}
                            </span>
                          </div>
                          <p className="mt-1 inline-flex items-center gap-1 text-xs text-slate-500">
                            <Clock size={12} />
                            {formatTime(order.created_at)}
                          </p>
                        </div>

                        <div className="text-right">
                          <strong className="font-mono text-xl font-extrabold text-[#16a34a] tabular-nums">
                            {order.fare !== null ? `₹${order.fare}` : '₹30+'}
                          </strong>
                          <span className="block text-[11px] font-medium text-slate-500">
                            {order.delivery_option === 'express' ? 'Express' : 'Standard'}
                            {order.parcel_weight ? ` · ${order.parcel_weight}` : ''}
                          </span>
                        </div>
                      </div>

                      <div className="grid gap-3 sm:grid-cols-2">
                        {renderLocationRow('పిక్అప్ (Pickup)', order.pickup_location, 'amber')}
                        {renderLocationRow('డ్రాప్ (Drop)', order.drop_location, 'green')}
                      </div>

                      <div className="rounded-xl border border-slate-200 bg-white p-3 text-sm">
                        <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-500">
                          ఐటెమ్స్ / పార్సెల్ వివరాలు (Items)
                        </span>
                        <p className="mt-1 font-medium text-slate-900">{order.parcel_details}</p>
                      </div>

                      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pt-1">
                        <div className="flex items-center gap-3">
                          <div>
                            <span className="block text-xs text-slate-500">కస్టమర్ (Customer)</span>
                            <strong className="text-sm font-bold text-slate-900">
                              {order.sender_name}
                            </strong>
                          </div>
                          <a
                            href={`tel:+91${order.phone.replace(/\D/g, '').slice(-10)}`}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-xs font-bold text-slate-800 hover:bg-slate-50 tabular-nums"
                          >
                            <Phone size={13} className="text-[#FF6B00]" />
                            {order.phone}
                          </a>
                        </div>

                        <button
                          type="button"
                          onClick={() => acceptOrder(order.id)}
                          disabled={busyId === order.id}
                          data-testid={`accept-order-${order.tracking_id}`}
                          className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-br from-[#25d366] to-[#128c7e] px-6 py-3 text-sm font-bold text-white shadow-md shadow-emerald-500/25 transition-transform duration-150 hover:-translate-y-0.5 disabled:opacity-60 cursor-pointer"
                        >
                          <CheckCircle2 size={17} />
                          <span>
                            {busyId === order.id
                              ? 'తీసుకుంటోంది…'
                              : 'ఆర్డర్ తీసుకోండి (Accept Order)'}
                          </span>
                        </button>
                      </div>
                    </article>
                  ))
                )}
              </section>
            ) : (
              <section className="space-y-4" data-testid="rider-my-orders-list">
                {myOrders.length === 0 ? (
                  <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
                    <Truck size={32} className="mx-auto text-slate-400" />
                    <h2 className="mt-3 font-display text-lg font-bold text-slate-900">
                      మీరు ఇంకా ఏ ఆర్డర్ తీసుకోలేదు
                    </h2>
                    <p className="mt-1 text-sm text-slate-500">
                      &ldquo;కొత్త ఆర్డర్లు&rdquo; ట్యాబ్‌లో ఉన్న ఆర్డర్‌ను Accept చేయండి.
                    </p>
                  </div>
                ) : (
                  myOrders.map((order) => (
                    <article
                      key={order.id}
                      data-testid={`my-order-${order.tracking_id}`}
                      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-4"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-3">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono text-sm font-extrabold text-slate-900 tabular-nums">
                              {order.tracking_id}
                            </span>
                            <span className="text-xs font-semibold text-[#FF6B00]">
                              {STATUS_LABELS[order.status] || order.status}
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-slate-500">
                            {order.sender_name} ·{' '}
                            <a
                              href={`tel:+91${order.phone.replace(/\D/g, '').slice(-10)}`}
                              className="font-mono font-semibold text-slate-700 underline"
                            >
                              {order.phone}
                            </a>
                          </p>
                        </div>

                        <strong className="font-mono text-lg font-extrabold text-[#16a34a] tabular-nums">
                          {order.fare !== null ? `₹${order.fare}` : '₹30+'}
                        </strong>
                      </div>

                      <div className="grid gap-3 sm:grid-cols-2">
                        {renderLocationRow('పిక్అప్ (Pickup)', order.pickup_location, 'amber')}
                        {renderLocationRow('డ్రాప్ (Drop)', order.drop_location, 'green')}
                      </div>

                      <p className="text-sm text-slate-700">
                        <strong className="text-slate-900">ఐటెమ్స్:</strong> {order.parcel_details}
                      </p>

                      {order.status !== 'delivered' && order.status !== 'cancelled' && (
                        <div className="flex flex-wrap gap-2 pt-1">
                          {order.status === 'confirmed' && (
                            <button
                              type="button"
                              onClick={() => updateOrderStatus(order.id, 'picked_up')}
                              disabled={busyId === order.id}
                              data-testid={`mark-picked-up-${order.tracking_id}`}
                              className="rounded-xl bg-[#FF6B00] px-4 py-2.5 text-xs font-bold text-white hover:bg-orange-600 disabled:opacity-60 cursor-pointer"
                            >
                              పికప్ చేశాను (Mark Picked Up)
                            </button>
                          )}
                          {(order.status === 'confirmed' || order.status === 'picked_up') && (
                            <button
                              type="button"
                              onClick={() => updateOrderStatus(order.id, 'out_for_delivery')}
                              disabled={busyId === order.id}
                              data-testid={`mark-out-for-delivery-${order.tracking_id}`}
                              className="rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-white hover:bg-slate-800 disabled:opacity-60 cursor-pointer"
                            >
                              డెలివరీకి బయలుదేరాను (Out for Delivery)
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => updateOrderStatus(order.id, 'delivered')}
                            disabled={busyId === order.id}
                            data-testid={`mark-delivered-${order.tracking_id}`}
                            className="rounded-xl bg-[#16a34a] px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-700 disabled:opacity-60 cursor-pointer"
                          >
                            డెలివరీ పూర్తయింది (Mark Delivered)
                          </button>
                        </div>
                      )}
                    </article>
                  ))
                )}
              </section>
            )}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
