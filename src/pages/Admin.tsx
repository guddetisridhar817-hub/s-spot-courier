import {useCallback, useEffect, useMemo, useState} from 'react';
import {Link, useNavigate} from 'react-router-dom';
import {
  Bike,
  Car,
  Check,
  FileText,
  IndianRupee,
  LogOut,
  PackageCheck,
  PackagePlus,
  RefreshCw,
  Search,
  Send,
  Share2,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import {Logo} from '@/src/components/Chrome';
import {useAuth} from '@/src/context/AuthContext';
import {
  API,
  STATUS_LABELS,
  STATUS_ORDER,
  WA,
  buildAdminInvoice,
  buildRiderSafeInvoice,
} from '@/src/site';
import {getSafeImageDataUrl} from '@/src/utils/imageUpload';

interface BookingItem {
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
  parcel_dimensions: string;
  parcel_details: string;
  delivery_option: 'standard' | 'express';
  status: string;
  fare: number | null;
  assigned_rider?: {
    rider_id: string;
    application_id: string;
    name: string;
    phone: string;
    accepted_at: string;
  } | null;
  created_at: string;
}

interface RiderItem {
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

interface RideGoDriverItem {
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
    driver_code: string;
    name: string;
    phone: string;
  } | null;
  created_at: string;
}

interface QuickRegistrationItem {
  id: string;
  name: string;
  phone: string;
  role: 'Customer' | 'Courier Boy' | 'Driver';
  location: string;
  created_at: string;
}

interface MetricsData {
  total_bookings: number;
  new_bookings: number;
  active_deliveries: number;
  delivered: number;
  revenue: number;
  total_riders: number;
  pending_riders: number;
}

const FILTERS = ['', ...STATUS_ORDER, 'cancelled'];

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

function BookingRow({
  booking,
  token,
  onSaved,
  onUnauthorized,
}: {
  booking: BookingItem;
  token: string;
  onSaved: () => void;
  onUnauthorized: () => void;
}) {
  const [status, setStatus] = useState(booking.status);
  const [fare, setFare] = useState(booking.fare !== null ? String(booking.fare) : '');
  const [note, setNote] = useState('');
  const [saving, setSaving] = useState(false);
  const [justSaved, setJustSaved] = useState(false);

  const save = async () => {
    setSaving(true);
    try {
      const res = await fetch(`${API}/admin/bookings/${booking.id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          status,
          note,
          fare: fare === '' ? null : Number(fare),
        }),
      });
      if (res.status === 401) {
        onUnauthorized();
        return;
      }
      if (res.ok) {
        setNote('');
        setJustSaved(true);
        setTimeout(() => setJustSaved(false), 1500);
        onSaved();
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <tr
      data-testid={`booking-row-${booking.tracking_id || booking.id}`}
      className="border-b border-slate-200 text-xs hover:bg-slate-50/70"
    >
      <td className="px-4 py-3 align-top">
        <strong className="block font-mono text-sm font-bold text-[#0B0F17] tabular-nums">
          {booking.tracking_id}
        </strong>
        <span className="mt-0.5 block font-mono text-[11px] text-slate-500 tabular-nums">
          {formatTime(booking.created_at)}
        </span>
      </td>
      <td className="px-4 py-3 align-top">
        <strong className="block text-sm font-semibold text-[#0B0F17]">
          {booking.sender_name}
        </strong>
        <span className="block font-mono text-slate-600 tabular-nums">{booking.phone}</span>
        {booking.receiver_name && (
          <span className="mt-0.5 block text-slate-500">
            → {booking.receiver_name}
            {booking.receiver_phone ? ` (${booking.receiver_phone})` : ''}
          </span>
        )}
      </td>
      <td className="px-4 py-3 align-top max-w-[220px]">
        <span className="block font-medium text-[#0B0F17]">{booking.pickup_location}</span>
        <span className="mt-0.5 block text-slate-500">→ {booking.drop_location}</span>
      </td>
      <td className="px-4 py-3 align-top max-w-[210px]">
        <span className="block font-medium text-[#0B0F17]">{booking.item_category}</span>
        <span className="mt-0.5 block text-slate-500">
          {[booking.parcel_weight, booking.parcel_dimensions].filter(Boolean).join(' · ') ||
            booking.parcel_details}
        </span>
        <span className="mt-0.5 block text-slate-500">
          {booking.delivery_option === 'express' ? 'Express priority' : 'Standard'}
        </span>
        {booking.assigned_rider && (
          <span className="mt-1 block font-medium text-emerald-700">
            Rider: {booking.assigned_rider.name} ({booking.assigned_rider.phone})
          </span>
        )}
      </td>
      <td className="px-4 py-3 align-top">
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          data-testid={`status-select-${booking.tracking_id || booking.id}`}
          className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-[#0B0F17] focus:border-[#0B0F17] focus:outline-none"
        >
          {[...STATUS_ORDER, 'cancelled'].map((s) => (
            <option key={s} value={s}>
              {STATUS_LABELS[s]}
            </option>
          ))}
        </select>
      </td>
      <td className="px-4 py-3 align-top">
        <input
          type="number"
          min="0"
          value={fare}
          onChange={(e) => setFare(e.target.value)}
          placeholder="₹"
          data-testid={`fare-input-${booking.tracking_id || booking.id}`}
          className="w-20 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-mono text-xs text-right text-[#0B0F17] tabular-nums focus:border-[#0B0F17] focus:outline-none"
        />
      </td>
      <td className="px-4 py-3 align-top">
        <input
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Dispatch note"
          data-testid={`note-input-${booking.tracking_id || booking.id}`}
          className="w-40 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-[#0B0F17] focus:border-[#0B0F17] focus:outline-none"
        />
      </td>
      <td className="px-4 py-3 align-top text-right">
        <div className="flex flex-col items-end gap-1.5">
          <button
            type="button"
            onClick={save}
            disabled={saving}
            data-testid={`update-status-button-${booking.tracking_id || booking.id}`}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B0F17] px-3 py-1.5 text-xs font-semibold text-amber-400 hover:bg-slate-800 disabled:opacity-60 whitespace-nowrap"
          >
            {justSaved ? <Check size={13} /> : <Send size={13} />}
            {saving ? 'Saving…' : justSaved ? 'Saved' : 'Save'}
          </button>
          <div className="flex items-center gap-1.5">
            <a
              href={`${WA}?text=${encodeURIComponent(
                buildAdminInvoice({
                  orderId: booking.tracking_id,
                  dateStr: new Date(booking.created_at).toLocaleDateString('te-IN'),
                  customerName: booking.sender_name,
                  customerPhone: booking.phone,
                  pickupLocation: booking.pickup_location,
                  dropLocation: booking.drop_location,
                  items: booking.parcel_details || booking.item_category,
                  amount: fare ? `₹${fare}` : '₹30+',
                })
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              title="Send full Office Invoice to WhatsApp"
              className="inline-flex items-center gap-1 rounded-md border border-emerald-200 bg-emerald-50 px-2 py-1 text-[11px] font-semibold text-emerald-800 hover:bg-emerald-100 whitespace-nowrap"
            >
              <FileText size={11} />
              Invoice
            </a>
            <a
              href={`https://api.whatsapp.com/send?text=${encodeURIComponent(
                buildRiderSafeInvoice({
                  orderId: booking.tracking_id,
                  customerName: booking.sender_name,
                  pickupLocation: booking.pickup_location,
                  dropLocation: booking.drop_location,
                  items: booking.parcel_details || booking.item_category,
                  amount: fare ? `₹${fare}` : '₹30+',
                })
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              title="Share to Rider Group without customer phone"
              className="inline-flex items-center gap-1 rounded-md border border-blue-200 bg-blue-50 px-2 py-1 text-[11px] font-semibold text-blue-700 hover:bg-blue-100 whitespace-nowrap"
            >
              <Share2 size={11} />
              Rider Safe
            </a>
          </div>
        </div>
      </td>
    </tr>
  );
}

export default function Admin() {
  const navigate = useNavigate();
  const {token, email, logout} = useAuth();
  const [metrics, setMetrics] = useState<MetricsData | null>(null);
  const [bookings, setBookings] = useState<BookingItem[]>([]);
  const [riders, setRiders] = useState<RiderItem[]>([]);
  const [ridegoDrivers, setRidegoDrivers] = useState<RideGoDriverItem[]>([]);
  const [ridegoRides, setRidegoRides] = useState<RideGoRideItem[]>([]);
  const [quickRegs, setQuickRegs] = useState<QuickRegistrationItem[]>([]);
  const [quickRoleFilter, setQuickRoleFilter] = useState<'All' | 'Customer' | 'Courier Boy' | 'Driver'>('All');
  const [filter, setFilter] = useState('');
  const [search, setSearch] = useState('');
  const [tab, setTab] = useState<'bookings' | 'riders' | 'ridego' | 'quick'>('bookings');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [zoomPhoto, setZoomPhoto] = useState<{title: string; src: string} | null>(null);

  const handleLogout = useCallback(() => {
    logout();
    navigate('/admin/login');
  }, [logout, navigate]);

  const load = useCallback(async () => {
    if (!token) return;
    setLoading(true);
    try {
      const bookingUrl = filter
        ? `${API}/admin/bookings?status=${encodeURIComponent(filter)}`
        : `${API}/admin/bookings`;
      const headers = {Authorization: `Bearer ${token}`};

      const [mRes, bRes, rRes, rgRes, qrRes] = await Promise.all([
        fetch(`${API}/admin/metrics`, {headers}),
        fetch(bookingUrl, {headers}),
        fetch(`${API}/admin/riders`, {headers}),
        fetch(`${API}/admin/ridego/drivers`, {headers}),
        fetch(`${API}/admin/quick-registrations`, {headers}),
      ]);

      if (
        mRes.status === 401 ||
        bRes.status === 401 ||
        rRes.status === 401 ||
        rgRes.status === 401 ||
        qrRes.status === 401
      ) {
        handleLogout();
        return;
      }

      const [mData, bData, rData, rgData, qrData] = await Promise.all([
        mRes.json(),
        bRes.json(),
        rRes.json(),
        rgRes.json(),
        qrRes.json(),
      ]);

      setMetrics(mData);
      setBookings(bData);
      setRiders(rData);
      setRidegoDrivers(Array.isArray(rgData.drivers) ? rgData.drivers : []);
      setRidegoRides(Array.isArray(rgData.rides) ? rgData.rides : []);
      setQuickRegs(Array.isArray(qrData) ? qrData : []);
      setError('');
    } catch {
      setError('Could not load dashboard data. Please retry.');
    } finally {
      setLoading(false);
    }
  }, [filter, handleLogout, token]);

  useEffect(() => {
    if (!token) {
      navigate('/admin/login', {replace: true});
      return;
    }
    load();
  }, [load, navigate, token]);

  const updateRiderStatus = async (riderId: string, status: 'pending' | 'approved' | 'rejected') => {
    if (!token) return;
    const res = await fetch(`${API}/admin/riders/${riderId}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({status}),
    });
    if (res.status === 401) {
      handleLogout();
      return;
    }
    if (res.ok) load();
  };

  const updateRideGoDriverStatus = async (
    driverId: string,
    status: 'pending' | 'approved' | 'rejected'
  ) => {
    if (!token) return;
    const res = await fetch(`${API}/admin/ridego/drivers/${driverId}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({status}),
    });
    if (res.status === 401) {
      handleLogout();
      return;
    }
    if (res.ok) load();
  };

  const deleteQuickReg = async (id: string) => {
    if (!token) return;
    const res = await fetch(`${API}/admin/quick-registrations/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      headers: {Authorization: `Bearer ${token}`},
    });
    if (res.status === 401) {
      handleLogout();
      return;
    }
    if (res.ok) setQuickRegs((prev) => prev.filter((q) => q.id !== id));
  };

  const filteredBookings = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return bookings;
    return bookings.filter(
      (b) =>
        b.tracking_id.toLowerCase().includes(q) ||
        b.sender_name.toLowerCase().includes(q) ||
        b.phone.toLowerCase().includes(q) ||
        b.pickup_location.toLowerCase().includes(q) ||
        b.drop_location.toLowerCase().includes(q)
    );
  }, [bookings, search]);

  const cards = metrics
    ? [
        {Icon: PackagePlus, label: 'Total bookings', value: metrics.total_bookings, testid: 'metric-total'},
        {Icon: Send, label: 'New requests', value: metrics.new_bookings, testid: 'metric-new'},
        {Icon: Bike, label: 'Active deliveries', value: metrics.active_deliveries, testid: 'metric-active'},
        {Icon: PackageCheck, label: 'Delivered', value: metrics.delivered, testid: 'metric-delivered'},
        {Icon: IndianRupee, label: 'Revenue (delivered)', value: `₹${metrics.revenue}`, testid: 'metric-revenue'},
      ]
    : [];

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0B0F17]">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6">
          <div className="flex items-center gap-4">
            <Logo />
            <span className="hidden text-xs text-slate-400 sm:inline">/ Operations</span>
          </div>
          <div className="flex items-center gap-3">
            {email && <span className="hidden text-xs text-slate-500 md:inline">{email}</span>}
            <Link
              to="/rider"
              className="inline-flex items-center gap-1.5 rounded-lg border border-orange-200 bg-orange-50 px-3 py-1.5 text-xs font-semibold text-[#FF6B00] hover:bg-orange-100 whitespace-nowrap"
            >
              <Bike size={14} />
              Rider Board
            </Link>
            <button
              type="button"
              onClick={load}
              data-testid="admin-refresh-button"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap"
            >
              <RefreshCw size={14} />
              Refresh
            </button>
            <button
              type="button"
              onClick={handleLogout}
              data-testid="admin-logout-button"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B0F17] px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 whitespace-nowrap"
            >
              <LogOut size={14} />
              Sign out
            </button>
          </div>
        </div>
      </header>

      <main data-testid="admin-dashboard" className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-wider text-amber-600">
              Sspart Courier · Dispatch Console
            </p>
            <h1 className="mt-1 font-display text-3xl font-bold text-[#0B0F17]">Operations</h1>
          </div>

          <div className="inline-flex flex-wrap rounded-lg border border-slate-200 bg-slate-100 p-1 self-start">
            <button
              type="button"
              onClick={() => setTab('bookings')}
              className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                tab === 'bookings'
                  ? 'bg-white text-[#0B0F17] shadow-sm'
                  : 'text-slate-600 hover:text-[#0B0F17]'
              }`}
            >
              Bookings ({metrics?.total_bookings ?? 0})
            </button>
            <button
              type="button"
              onClick={() => setTab('riders')}
              className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                tab === 'riders'
                  ? 'bg-white text-[#0B0F17] shadow-sm'
                  : 'text-slate-600 hover:text-[#0B0F17]'
              }`}
            >
              Rider Applications ({metrics?.total_riders ?? 0})
            </button>
            <button
              type="button"
              onClick={() => setTab('ridego')}
              data-testid="admin-tab-ridego"
              className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                tab === 'ridego'
                  ? 'bg-white text-[#0B0F17] shadow-sm'
                  : 'text-slate-600 hover:text-[#0B0F17]'
              }`}
            >
              <Car size={13} />
              RideGo Drivers ({ridegoDrivers.length})
            </button>
            <button
              type="button"
              onClick={() => setTab('quick')}
              data-testid="admin-tab-quick"
              className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                tab === 'quick'
                  ? 'bg-white text-[#0B0F17] shadow-sm'
                  : 'text-slate-600 hover:text-[#0B0F17]'
              }`}
            >
              <Users size={13} />
              Quick Registrations ({quickRegs.length})
            </button>
          </div>
        </div>

        {error && (
          <p
            data-testid="admin-error"
            className="mt-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
          >
            {error}
          </p>
        )}

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {cards.map(({Icon, label, value, testid}) => (
            <div
              key={label}
              data-testid={testid}
              className="rounded-xl border border-slate-200 bg-white p-5"
            >
              <div className="flex items-center justify-between text-slate-500">
                <span className="text-xs font-medium">{label}</span>
                <Icon size={16} />
              </div>
              <strong
                data-testid={`${testid}-value`}
                className="mt-3 block font-mono text-2xl font-bold text-[#0B0F17] tabular-nums"
              >
                {value}
              </strong>
            </div>
          ))}
        </div>

        {tab === 'bookings' ? (
          <section className="mt-8 rounded-xl border border-slate-200 bg-white">
            <div className="flex flex-col gap-4 border-b border-slate-200 p-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-wrap items-center gap-1.5" data-testid="booking-filters">
                {FILTERS.map((f) => (
                  <button
                    key={f || 'all'}
                    type="button"
                    onClick={() => setFilter(f)}
                    data-testid={`filter-${f || 'all'}`}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                      filter === f
                        ? 'bg-[#0B0F17] text-amber-400'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-[#0B0F17]'
                    }`}
                  >
                    {f ? STATUS_LABELS[f] : 'All'}
                  </button>
                ))}
              </div>

              <div className="relative w-full lg:w-64">
                <Search
                  size={14}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search ID, sender, area…"
                  className="w-full rounded-lg border border-slate-300 bg-white py-1.5 pl-8 pr-3 text-xs text-[#0B0F17] focus:border-[#0B0F17] focus:outline-none"
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left" data-testid="bookings-table">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    <th className="px-4 py-3">Tracking</th>
                    <th className="px-4 py-3">People</th>
                    <th className="px-4 py-3">Route</th>
                    <th className="px-4 py-3">Parcel</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3 text-right">Fare</th>
                    <th className="px-4 py-3">Note</th>
                    <th className="px-4 py-3" />
                  </tr>
                </thead>
                <tbody>
                  {loading && bookings.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="px-4 py-10 text-center text-sm text-slate-500">
                        Loading bookings…
                      </td>
                    </tr>
                  ) : filteredBookings.length === 0 ? (
                    <tr>
                      <td
                        colSpan={8}
                        data-testid="bookings-empty"
                        className="px-4 py-10 text-center text-sm text-slate-500"
                      >
                        No bookings found for this filter.
                      </td>
                    </tr>
                  ) : (
                    filteredBookings.map((b) => (
                      <BookingRow
                        key={b.id}
                        booking={b}
                        token={token || ''}
                        onSaved={load}
                        onUnauthorized={handleLogout}
                      />
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </section>
        ) : tab === 'riders' ? (
          <section className="mt-8 rounded-xl border border-slate-200 bg-white overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  <th className="px-4 py-3">Application ID</th>
                  <th className="px-4 py-3">Applicant</th>
                  <th className="px-4 py-3">Zone &amp; Shift</th>
                  <th className="px-4 py-3">Vehicle &amp; Licence</th>
                  <th className="px-4 py-3">Aadhaar Photo</th>
                  <th className="px-4 py-3">Vehicle Photo</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody>
                {riders.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="px-4 py-10 text-center text-sm text-slate-500">
                      No rider applications yet.
                    </td>
                  </tr>
                ) : (
                  riders.map((r) => {
                    const safeAadhaar = getSafeImageDataUrl(r.aadhaar_photo);
                    const safeVehicle = getSafeImageDataUrl(r.vehicle_photo);
                    return (
                      <tr key={r.id} className="border-b border-slate-200 text-xs hover:bg-slate-50/70">
                        <td className="px-4 py-3">
                          <strong className="font-mono text-sm font-bold text-[#0B0F17] tabular-nums">
                            {r.application_id}
                          </strong>
                          <span className="mt-0.5 block font-mono text-[11px] text-slate-500 tabular-nums">
                            {formatTime(r.created_at)}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <strong className="block text-sm font-semibold text-[#0B0F17]">
                            {r.full_name}
                          </strong>
                          <span className="font-mono text-slate-600 tabular-nums">{r.phone}</span>
                        </td>
                        <td className="px-4 py-3">
                          <span className="block font-medium text-[#0B0F17]">{r.area}</span>
                          <span className="text-slate-500">{r.availability}</span>
                        </td>
                        <td className="px-4 py-3">
                          <span className="block font-medium text-[#0B0F17]">{r.vehicle_type}</span>
                          <span className="font-mono text-slate-500">
                            {r.license_number || 'Not provided'}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          {safeAadhaar ? (
                            <button
                              type="button"
                              onClick={() =>
                                setZoomPhoto({
                                  title: `${r.full_name} — Aadhaar Card`,
                                  src: safeAadhaar,
                                })
                              }
                              className="rounded border border-slate-300 p-0.5 hover:border-[#FF6B00] cursor-pointer"
                            >
                              <img
                                src={safeAadhaar}
                                alt="Aadhaar"
                                className="h-11 w-11 rounded object-cover"
                              />
                            </button>
                          ) : (
                            <span className="text-slate-400">—</span>
                          )}
                        </td>
                        <td className="px-4 py-3">
                          {safeVehicle ? (
                            <button
                              type="button"
                              onClick={() =>
                                setZoomPhoto({
                                  title: `${r.full_name} — Vehicle Photo`,
                                  src: safeVehicle,
                                })
                              }
                              className="rounded border border-slate-300 p-0.5 hover:border-[#FF6B00] cursor-pointer"
                            >
                              <img
                                src={safeVehicle}
                                alt="Vehicle"
                                className="h-11 w-11 rounded object-cover"
                              />
                            </button>
                          ) : (
                            <span className="text-slate-400">—</span>
                          )}
                        </td>
                        <td className="px-4 py-3 font-semibold capitalize">
                          <span
                            className={
                              r.status === 'approved'
                                ? 'text-emerald-700'
                                : r.status === 'rejected'
                                ? 'text-red-700'
                                : 'text-amber-700'
                            }
                          >
                            {r.status}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-right space-x-2 whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => updateRiderStatus(r.id, 'approved')}
                            className="rounded-lg bg-emerald-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-emerald-500 cursor-pointer"
                          >
                            Approve &amp; Give ID
                          </button>
                          <button
                            type="button"
                            onClick={() => updateRiderStatus(r.id, 'rejected')}
                            className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
                          >
                            Reject
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </section>
        ) : (
          <div className="mt-8 space-y-6">
            <section className="rounded-xl border border-slate-200 bg-white overflow-x-auto">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-4 py-3">
                <h2 className="text-sm font-bold text-[#0B0F17]">
                  RideGoCabs Driver Registrations &amp; Verification
                </h2>
                <Link
                  to="/ridego-portal"
                  className="text-xs font-semibold text-[#1a73e8] hover:underline"
                >
                  Open RideGo Portal →
                </Link>
              </div>
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    <th className="px-4 py-3">Driver ID</th>
                    <th className="px-4 py-3">Driver</th>
                    <th className="px-4 py-3">DL &amp; Aadhaar</th>
                    <th className="px-4 py-3">Vehicle</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {ridegoDrivers.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="px-4 py-10 text-center text-sm text-slate-500">
                        No RideGo drivers registered yet.
                      </td>
                    </tr>
                  ) : (
                    ridegoDrivers.map((d) => (
                      <tr key={d.id} className="border-b border-slate-200 text-xs hover:bg-slate-50/70">
                        <td className="px-4 py-3">
                          <strong className="font-mono text-sm font-bold text-[#0B0F17] tabular-nums">
                            {d.driver_code}
                          </strong>
                          <span className="mt-0.5 block font-mono text-[11px] text-slate-500 tabular-nums">
                            {formatTime(d.created_at)}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <strong className="block text-sm font-semibold text-[#0B0F17]">
                            {d.full_name}
                          </strong>
                          <span className="font-mono text-slate-600 tabular-nums">{d.phone}</span>
                        </td>
                        <td className="px-4 py-3">
                          <span className="block font-mono text-[#0B0F17]">{d.license_number}</span>
                          <span className="font-mono text-slate-500">{d.aadhaar_masked}</span>
                        </td>
                        <td className="px-4 py-3 font-medium text-[#0B0F17]">{d.vehicle_details}</td>
                        <td className="px-4 py-3 font-semibold capitalize">
                          <span
                            className={
                              d.status === 'approved'
                                ? 'text-emerald-700'
                                : d.status === 'rejected'
                                ? 'text-red-700'
                                : 'text-amber-700'
                            }
                          >
                            {d.status}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-right space-x-2 whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => updateRideGoDriverStatus(d.id, 'approved')}
                            className="rounded-lg bg-emerald-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-emerald-500"
                          >
                            Approve &amp; Give ID
                          </button>
                          <button
                            type="button"
                            onClick={() => updateRideGoDriverStatus(d.id, 'rejected')}
                            className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                          >
                            Reject
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </section>

            <section className="rounded-xl border border-slate-200 bg-white overflow-x-auto">
              <div className="border-b border-slate-200 px-4 py-3">
                <h2 className="text-sm font-bold text-[#0B0F17]">
                  RideGoCabs Customer Ride Bookings ({ridegoRides.length})
                </h2>
              </div>
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    <th className="px-4 py-3">Booking</th>
                    <th className="px-4 py-3">Customer</th>
                    <th className="px-4 py-3">Pickup → Drop</th>
                    <th className="px-4 py-3">Driver</th>
                    <th className="px-4 py-3">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {ridegoRides.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="px-4 py-8 text-center text-sm text-slate-500">
                        No RideGo customer bookings yet.
                      </td>
                    </tr>
                  ) : (
                    ridegoRides.map((ride) => (
                      <tr key={ride.id} className="border-b border-slate-200 text-xs">
                        <td className="px-4 py-3 font-mono font-bold text-[#0B0F17]">
                          {ride.ride_code}
                          <span className="block text-[11px] font-normal text-slate-500">
                            {formatTime(ride.created_at)}
                          </span>
                        </td>
                        <td className="px-4 py-3 font-semibold text-[#0B0F17]">
                          {ride.customer_name}
                        </td>
                        <td className="px-4 py-3 text-slate-700">
                          {ride.pickup_location} → {ride.drop_location}
                        </td>
                        <td className="px-4 py-3 text-slate-700">
                          {ride.assigned_driver
                            ? `${ride.assigned_driver.name} (${ride.assigned_driver.driver_code})`
                            : 'Awaiting driver'}
                        </td>
                        <td className="px-4 py-3 font-semibold capitalize text-slate-700">
                          {ride.status}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </section>
          </div>
        )}

        {tab === 'quick' && (
          <section className="mt-8 rounded-xl border border-slate-200 bg-white overflow-x-auto">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-4 py-3">
              <div>
                <h2 className="text-sm font-bold text-[#0B0F17]">
                  S Spot Courier &amp; RideGo Quick Registrations ({quickRegs.length})
                </h2>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                {(['All', 'Customer', 'Courier Boy', 'Driver'] as const).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setQuickRoleFilter(r)}
                    className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                      quickRoleFilter === r
                        ? 'bg-[#0B0F17] text-amber-400'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Phone</th>
                  <th className="px-4 py-3">Role</th>
                  <th className="px-4 py-3">Location</th>
                  <th className="px-4 py-3">Registered</th>
                  <th className="px-4 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody>
                {(quickRoleFilter === 'All'
                  ? quickRegs
                  : quickRegs.filter((q) => q.role === quickRoleFilter)
                ).length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-8 text-center text-sm text-slate-500">
                      No quick registrations found.
                    </td>
                  </tr>
                ) : (
                  (quickRoleFilter === 'All'
                    ? quickRegs
                    : quickRegs.filter((q) => q.role === quickRoleFilter)
                  ).map((item) => (
                    <tr key={item.id} className="border-b border-slate-200 text-xs hover:bg-slate-50/70">
                      <td className="px-4 py-3 font-semibold text-[#0B0F17]">{item.name}</td>
                      <td className="px-4 py-3 font-mono tabular-nums">
                        <a href={`tel:${item.phone}`} className="text-blue-600 hover:underline">
                          {item.phone}
                        </a>
                      </td>
                      <td className="px-4 py-3 font-semibold text-[#FF6B00]">{item.role}</td>
                      <td className="px-4 py-3 text-slate-700">{item.location}</td>
                      <td className="px-4 py-3 font-mono text-[11px] text-slate-500 tabular-nums">
                        {formatTime(item.created_at)}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button
                          type="button"
                          onClick={() => deleteQuickReg(item.id)}
                          className="inline-flex items-center gap-1 rounded-lg bg-red-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-red-500 cursor-pointer"
                        >
                          <Trash2 size={12} />
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </section>
        )}
      </main>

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
    </div>
  );
}
