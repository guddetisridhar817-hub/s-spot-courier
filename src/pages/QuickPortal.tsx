import {useCallback, useEffect, useMemo, useState} from 'react';
import type {FormEvent} from 'react';
import {Link} from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  Lock,
  LogOut,
  Mail,
  Phone,
  RefreshCw,
  Trash2,
} from 'lucide-react';
import {SmartLangInput} from '@/src/components/SmartLangInput';
import {useAuth} from '@/src/context/AuthContext';
import {API, PHONE} from '@/src/site';

type QuickTab = 'home' | 'register' | 'admin';
type QuickRole = 'Customer' | 'Courier Boy' | 'Driver';
type QuickRoleFilter = 'All' | QuickRole;

interface QuickRegistrationItem {
  id: string;
  name: string;
  phone: string;
  role: QuickRole;
  location: string;
  created_at: string;
}

const ROLE_OPTIONS: Array<{value: QuickRole; label: string}> = [
  {value: 'Customer', label: 'కస్టమర్ (Customer)'},
  {value: 'Courier Boy', label: 'కొరియర్ బాయ్ (Courier Boy)'},
  {value: 'Driver', label: 'డ్రైవర్ (Driver)'},
];

const ROLE_FILTERS: Array<{value: QuickRoleFilter; label: string}> = [
  {value: 'All', label: 'అందరూ'},
  {value: 'Customer', label: 'కస్టమర్లు'},
  {value: 'Courier Boy', label: 'కొరియర్ బాయ్స్'},
  {value: 'Driver', label: 'డ్రైవర్లు'},
];

export default function QuickPortal() {
  const {token: adminToken, email: adminEmail, setSession: setAdminSession, logout: logoutAdmin} =
    useAuth();

  const [activeTab, setActiveTab] = useState<QuickTab>('home');

  // Registration state
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [role, setRole] = useState<QuickRole>('Customer');
  const [location, setLocation] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [regError, setRegError] = useState('');
  const [regSuccessMsg, setRegSuccessMsg] = useState('');
  const [recentSessionSubmissions, setRecentSessionSubmissions] = useState<QuickRegistrationItem[]>(
    []
  );

  // Admin state
  const [roleFilter, setRoleFilter] = useState<QuickRoleFilter>('All');
  const [records, setRecords] = useState<QuickRegistrationItem[]>([]);
  const [loadingRecords, setLoadingRecords] = useState(false);
  const [adminError, setAdminError] = useState('');
  const [deletingId, setDeletingId] = useState<string | null>(null);

  // Inline staff admin auth
  const [adminNeedsSetup, setAdminNeedsSetup] = useState(false);
  const [staffEmail, setStaffEmail] = useState('');
  const [staffPassword, setStaffPassword] = useState('');
  const [staffAuthLoading, setStaffAuthLoading] = useState(false);
  const [staffAuthError, setStaffAuthError] = useState('');

  useEffect(() => {
    fetch(`${API}/admin/status`)
      .then((r) => r.json())
      .then((data) => setAdminNeedsSetup(Boolean(data?.needsSetup)))
      .catch(() => {});
  }, []);

  const loadRecords = useCallback(async () => {
    if (!adminToken) return;
    setLoadingRecords(true);
    setAdminError('');
    try {
      const res = await fetch(`${API}/admin/quick-registrations`, {
        headers: {Authorization: `Bearer ${adminToken}`},
      });
      if (res.status === 401) {
        logoutAdmin();
        return;
      }
      const data = (await res.json()) as QuickRegistrationItem[] | {detail?: string};
      if (!res.ok) {
        setAdminError((data as {detail?: string}).detail || 'రికార్డులు లోడ్ కాలేదు.');
        return;
      }
      setRecords(Array.isArray(data) ? data : []);
    } catch {
      setAdminError('సర్వర్‌తో కనెక్ట్ కాలేదు. మళ్ళీ ప్రయత్నించండి.');
    } finally {
      setLoadingRecords(false);
    }
  }, [adminToken, logoutAdmin]);

  useEffect(() => {
    if (activeTab === 'admin' && adminToken) {
      loadRecords();
    }
  }, [activeTab, adminToken, loadRecords]);

  const handleRegistration = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setRegError('');
    setRegSuccessMsg('');

    try {
      const res = await fetch(`${API}/quick-registrations`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          role,
          location: location.trim(),
        }),
      });
      const data = (await res.json()) as QuickRegistrationItem & {detail?: string};
      if (!res.ok) {
        setRegError(data.detail || 'రిజిస్ట్రేషన్ సేవ్ కాలేదు. వివరాలను సరిచూడండి.');
        return;
      }

      setRegSuccessMsg('వివరాలు విజయవంతంగా సేవ్ అయ్యాయి!');
      setRecentSessionSubmissions((prev) => [data, ...prev]);
      setName('');
      setPhone('');
      setRole('Customer');
      setLocation('');
      setActiveTab('admin');
      if (adminToken) {
        loadRecords();
      }
    } catch {
      setRegError('సర్వర్‌తో కనెక్ట్ కాలేదు. దయచేసి మళ్ళీ ప్రయత్నించండి.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleStaffAuth = async (e: FormEvent) => {
    e.preventDefault();
    setStaffAuthLoading(true);
    setStaffAuthError('');
    try {
      const endpoint = adminNeedsSetup ? `${API}/admin/setup` : `${API}/admin/login`;
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          email: staffEmail.trim(),
          password: staffPassword,
        }),
      });
      const data = (await res.json()) as {token?: string; email?: string; detail?: string};
      if (!res.ok || !data.token || !data.email) {
        setStaffAuthError(data.detail || 'లాగిన్ విఫలమైంది. వివరాలను సరిచూడండి.');
        return;
      }
      setAdminNeedsSetup(false);
      setAdminSession(data.token, data.email);
      setStaffPassword('');
    } catch {
      setStaffAuthError('అడ్మిన్ సర్వర్‌తో కనెక్ట్ కాలేదు.');
    } finally {
      setStaffAuthLoading(false);
    }
  };

  const handleDeleteRecord = async (id: string) => {
    if (!adminToken) return;
    setDeletingId(id);
    setAdminError('');
    try {
      const res = await fetch(`${API}/admin/quick-registrations/${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: {Authorization: `Bearer ${adminToken}`},
      });
      if (res.status === 401) {
        logoutAdmin();
        return;
      }
      if (!res.ok) {
        const data = (await res.json()) as {detail?: string};
        setAdminError(data.detail || 'రికార్డ్ డిలీట్ కాలేదు.');
        return;
      }
      setRecords((prev) => prev.filter((item) => item.id !== id));
      setRecentSessionSubmissions((prev) => prev.filter((item) => item.id !== id));
    } catch {
      setAdminError('రికార్డ్ డిలీట్ చేయడంలో లోపం జరిగింది.');
    } finally {
      setDeletingId(null);
    }
  };

  const filteredRecords = useMemo(() => {
    if (roleFilter === 'All') return records;
    return records.filter((r) => r.role === roleFilter);
  }, [records, roleFilter]);

  return (
    <div className="min-h-screen bg-[#0d1117] text-[#f0f6fc] pb-20">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-[#30363d] bg-[#161b22] px-4 py-3.5">
        <div className="mx-auto flex max-w-[680px] items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <Link
              to="/"
              aria-label="Back to main site"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#30363d] bg-[#0d1117] text-[#8b949e] hover:border-[#ff8c00] hover:text-[#ff8c00] transition-colors shrink-0"
            >
              <ArrowLeft size={15} />
            </Link>
            <span className="truncate font-display text-[19px] font-bold text-[#ff8c00]">
              ⚡ S Spot Courier
            </span>
          </div>

          <a
            href={`tel:${PHONE}`}
            data-testid="quick-portal-helpline"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#ff8c00] hover:text-[#ffa500] whitespace-nowrap shrink-0 tabular-nums"
          >
            <Phone size={15} />
            <span>📞 Helpline</span>
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-[680px] px-4 py-5">
        {regSuccessMsg && activeTab === 'admin' && (
          <div
            data-testid="quick-reg-success-banner"
            className="mb-4 flex items-center justify-between gap-3 rounded-xl border border-emerald-500/40 bg-emerald-950/50 px-4 py-3 text-sm font-semibold text-emerald-300"
          >
            <span className="inline-flex items-center gap-2">
              <CheckCircle2 size={17} className="shrink-0 text-emerald-400" />
              {regSuccessMsg}
            </span>
            <button
              type="button"
              onClick={() => setRegSuccessMsg('')}
              className="text-xs text-emerald-300/80 hover:text-white cursor-pointer"
            >
              మూసివేయి
            </button>
          </div>
        )}

        {/* 1. HOME SECTION */}
        {activeTab === 'home' && (
          <div data-testid="quick-home-section" className="space-y-4">
            <section className="rounded-[12px] border border-[#30363d] bg-gradient-to-br from-[#ff8c00]/15 to-[#161b22] p-5">
              <h1 className="font-display text-[20px] font-bold text-[#ff8c00]">
                హైపర్-లోకల్ సేమ్-డే డెలివరీ
              </h1>
              <p className="mt-2.5 text-[14px] leading-relaxed text-[#8b949e]">
                తక్షణమే పార్శిళ్లు, డాక్యుమెంట్లు మరియు హోమ్ మేడ్ ఫుడ్ డెలివరీ చేయించుకోండి.
              </p>
              <button
                type="button"
                onClick={() => {
                  setRegSuccessMsg('');
                  setActiveTab('register');
                }}
                data-testid="quick-home-register-cta"
                className="mt-4 w-full rounded-[6px] bg-[#ff8c00] px-4 py-3 text-[15px] font-bold text-black transition-colors duration-150 hover:bg-[#ffa500] cursor-pointer"
              >
                ఇప్పుడే రిజిస్టర్ చేసుకోండి
              </button>
            </section>

            <section className="rounded-[12px] border border-[#30363d] bg-[#161b22] p-5">
              <h2 className="font-display text-[18px] font-bold text-[#ff8c00]">మా సేవలు</h2>
              <ul className="mt-3 space-y-2 text-[14px] text-[#8b949e]">
                <li>• పార్శిల్స్ &amp; డాక్యుమెంట్స్</li>
                <li>• ఆహారం &amp; టిఫిన్స్</li>
                <li>• ఎసెన్షియల్స్ &amp; ఎర్రండ్స్</li>
                <li>• EV రైడర్ రెంటల్స్</li>
              </ul>
            </section>
          </div>
        )}

        {/* 2. REGISTRATION SECTION */}
        {activeTab === 'register' && (
          <section
            data-testid="quick-register-section"
            className="rounded-[12px] border border-[#30363d] bg-[#161b22] p-5"
          >
            <h1 className="font-display text-[19px] font-bold text-[#ff8c00] mb-4">
              రిజిస్ట్రేషన్ ఫారమ్
            </h1>

            {regError && (
              <p
                data-testid="quick-reg-error"
                className="mb-4 rounded-lg border border-red-500/40 bg-red-950/40 px-3.5 py-2.5 text-xs font-semibold text-red-300"
              >
                {regError}
              </p>
            )}

            <form onSubmit={handleRegistration} className="space-y-3.5">
              <div>
                <label
                  htmlFor="quick-reg-name"
                  className="mb-1.5 block text-[13px] font-medium text-[#8b949e]"
                >
                  మీ పూర్తి పేరు
                </label>
                <SmartLangInput
                  id="quick-reg-name"
                  type="text"
                  required
                  value={name}
                  onValueChange={setName}
                  placeholder="ఉదా: రమేష్"
                  data-testid="quick-reg-name"
                  className="w-full rounded-[6px] border border-[#30363d] bg-[#0d1117] px-3 py-2.5 text-[14px] text-white placeholder:text-slate-500 focus:border-[#ff8c00] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="quick-reg-phone"
                  className="mb-1.5 block text-[13px] font-medium text-[#8b949e]"
                >
                  ఫోన్ నంబర్
                </label>
                <input
                  id="quick-reg-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="10 అంకెల నంబర్"
                  data-testid="quick-reg-phone"
                  className="w-full rounded-[6px] border border-[#30363d] bg-[#0d1117] px-3 py-2.5 font-mono text-[14px] text-white tabular-nums placeholder:text-slate-500 focus:border-[#ff8c00] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="quick-reg-role"
                  className="mb-1.5 block text-[13px] font-medium text-[#8b949e]"
                >
                  మీ హోదా (Role)
                </label>
                <select
                  id="quick-reg-role"
                  value={role}
                  onChange={(e) => setRole(e.target.value as QuickRole)}
                  data-testid="quick-reg-role"
                  className="w-full rounded-[6px] border border-[#30363d] bg-[#0d1117] px-3 py-2.5 text-[14px] text-white focus:border-[#ff8c00] focus:outline-none"
                >
                  {ROLE_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="quick-reg-location"
                  className="mb-1.5 block text-[13px] font-medium text-[#8b949e]"
                >
                  ప్రాంతం / లొకేషన్
                </label>
                <SmartLangInput
                  id="quick-reg-location"
                  type="text"
                  required
                  value={location}
                  onValueChange={setLocation}
                  placeholder="ఉదా: వనస్థలిపురం, నాగోల్"
                  data-testid="quick-reg-location"
                  className="w-full rounded-[6px] border border-[#30363d] bg-[#0d1117] px-3 py-2.5 text-[14px] text-white placeholder:text-slate-500 focus:border-[#ff8c00] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                data-testid="quick-reg-submit"
                className="mt-1 w-full rounded-[6px] bg-[#ff8c00] px-4 py-3 text-[15px] font-bold text-black transition-colors duration-150 hover:bg-[#ffa500] disabled:opacity-60 cursor-pointer"
              >
                {submitting ? 'సేవ్ అవుతోంది...' : 'సబ్మిట్ చేయండి'}
              </button>
            </form>
          </section>
        )}

        {/* 3. ADMIN PANEL SECTION */}
        {activeTab === 'admin' && (
          <section
            data-testid="quick-admin-section"
            className="rounded-[12px] border border-[#30363d] bg-[#161b22] p-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h2 className="font-display text-[18px] font-bold text-[#ff8c00]">
                అడ్మిన్ ప్యానెల్ - రికార్డ్స్
              </h2>
              {adminToken && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={loadRecords}
                    className="inline-flex items-center gap-1 rounded border border-[#30363d] bg-[#21262d] px-2.5 py-1 text-xs font-semibold text-white hover:border-[#ff8c00] cursor-pointer"
                  >
                    <RefreshCw size={12} className={loadingRecords ? 'animate-spin' : ''} />
                    Refresh
                  </button>
                  <button
                    type="button"
                    onClick={logoutAdmin}
                    className="inline-flex items-center gap-1 rounded border border-red-500/40 bg-red-950/40 px-2.5 py-1 text-xs font-semibold text-red-300 hover:bg-red-900/50 cursor-pointer"
                  >
                    <LogOut size={12} />
                    Logout
                  </button>
                </div>
              )}
            </div>

            {adminToken ? (
              <>
                <div
                  data-testid="quick-admin-filters"
                  className="mb-3 flex flex-wrap gap-1.5 overflow-x-auto pb-1"
                >
                  {ROLE_FILTERS.map((f) => (
                    <button
                      key={f.value}
                      type="button"
                      onClick={() => setRoleFilter(f.value)}
                      data-testid={`quick-filter-${f.value}`}
                      className={`rounded-[4px] border px-3 py-1.5 text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        roleFilter === f.value
                          ? 'border-[#ff8c00] bg-[#ff8c00] font-bold text-black'
                          : 'border-[#30363d] bg-[#21262d] text-white hover:border-slate-500'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>

                {adminError && (
                  <p className="mb-3 rounded-lg border border-red-500/40 bg-red-950/40 px-3 py-2 text-xs text-red-300">
                    {adminError}
                  </p>
                )}

                <div className="overflow-x-auto">
                  <table className="w-full border-collapse text-[13px]">
                    <thead>
                      <tr className="bg-[#0d1117] text-[#ff8c00]">
                        <th className="border-b border-[#30363d] px-2.5 py-2 text-left">పేరు</th>
                        <th className="border-b border-[#30363d] px-2.5 py-2 text-left">ఫోన్</th>
                        <th className="border-b border-[#30363d] px-2.5 py-2 text-left">రోల్</th>
                        <th className="border-b border-[#30363d] px-2.5 py-2 text-left">లొకేషన్</th>
                        <th className="border-b border-[#30363d] px-2.5 py-2 text-left">యాక్షన్</th>
                      </tr>
                    </thead>
                    <tbody data-testid="quick-admin-table-body">
                      {loadingRecords ? (
                        <tr>
                          <td colSpan={5} className="px-3 py-6 text-center text-[#8b949e]">
                            రికార్డులు లోడ్ అవుతున్నాయి...
                          </td>
                        </tr>
                      ) : filteredRecords.length === 0 ? (
                        <tr>
                          <td colSpan={5} className="px-3 py-6 text-center text-[#8b949e]">
                            ఎటువంటి రికార్డ్స్ లేవు.
                          </td>
                        </tr>
                      ) : (
                        filteredRecords.map((item) => (
                          <tr
                            key={item.id}
                            data-testid={`quick-record-row-${item.id}`}
                            className="border-b border-[#30363d] hover:bg-[#0d1117]/60"
                          >
                            <td className="px-2.5 py-2.5 font-semibold text-white">{item.name}</td>
                            <td className="px-2.5 py-2.5 font-mono tabular-nums">
                              <a
                                href={`tel:${item.phone}`}
                                className="text-[#58a6ff] hover:underline"
                              >
                                {item.phone}
                              </a>
                            </td>
                            <td className="px-2.5 py-2.5 font-medium text-[#ff8c00] whitespace-nowrap">
                              {item.role}
                            </td>
                            <td className="px-2.5 py-2.5 text-slate-300">{item.location}</td>
                            <td className="px-2.5 py-2.5">
                              <button
                                type="button"
                                disabled={deletingId === item.id}
                                onClick={() => handleDeleteRecord(item.id)}
                                data-testid={`quick-delete-${item.id}`}
                                className="inline-flex items-center gap-1 rounded-[4px] bg-[#da3633] px-2.5 py-1 text-xs font-semibold text-white hover:bg-red-700 disabled:opacity-50 cursor-pointer whitespace-nowrap"
                              >
                                <Trash2 size={11} />
                                {deletingId === item.id ? '...' : 'డిలీట్'}
                              </button>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>

                {adminEmail && (
                  <p className="mt-3 text-[11px] text-[#8b949e]">
                    Signed in as <span className="text-slate-300">{adminEmail}</span>
                  </p>
                )}
              </>
            ) : (
              <div className="space-y-4">
                {recentSessionSubmissions.length > 0 && (
                  <div className="rounded-lg border border-[#30363d] bg-[#0d1117] p-3.5">
                    <p className="mb-2 text-xs font-bold text-[#ff8c00]">
                      ఈ సెషన్‌లో మీరు పంపిన వివరాలు:
                    </p>
                    <div className="space-y-2 text-xs">
                      {recentSessionSubmissions.map((item) => (
                        <div
                          key={item.id}
                          className="flex flex-wrap items-center justify-between gap-2 border-b border-[#30363d] pb-2 last:border-none last:pb-0"
                        >
                          <div>
                            <strong className="text-white">{item.name}</strong>{' '}
                            <span className="font-mono text-[#58a6ff] tabular-nums">
                              ({item.phone})
                            </span>
                          </div>
                          <span className="text-[#ff8c00] font-semibold">
                            {item.role} · {item.location}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="rounded-lg border border-[#30363d] bg-[#0d1117] p-4">
                  <div className="flex items-center gap-2 text-sm font-bold text-white">
                    <Lock size={15} className="text-[#ff8c00]" />
                    <span>
                      {adminNeedsSetup
                        ? 'First-Time Staff Admin Setup'
                        : 'అడ్మిన్ లాగిన్ (రికార్డులు చూడటానికి)'}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#8b949e]">
                    కస్టమర్లు, కొరియర్ బాయ్స్ &amp; డ్రైవర్ల పూర్తి జాబితా చూడటానికి స్టాఫ్ అడ్మిన్ లాగిన్ అవ్వండి.
                  </p>

                  {staffAuthError && (
                    <p className="mt-3 rounded border border-red-500/40 bg-red-950/40 px-3 py-2 text-xs text-red-300">
                      {staffAuthError}
                    </p>
                  )}

                  <form onSubmit={handleStaffAuth} className="mt-3 space-y-3">
                    <div>
                      <label className="mb-1 block text-xs font-medium text-[#8b949e]">
                        Staff Email
                      </label>
                      <div className="relative">
                        <Mail
                          size={14}
                          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
                        />
                        <input
                          type="email"
                          required
                          value={staffEmail}
                          onChange={(e) => setStaffEmail(e.target.value)}
                          placeholder="admin@sspartcourier.in"
                          data-testid="quick-admin-email"
                          className="w-full rounded-[6px] border border-[#30363d] bg-[#161b22] py-2 pl-9 pr-3 text-sm text-white focus:border-[#ff8c00] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="mb-1 block text-xs font-medium text-[#8b949e]">
                        Password
                      </label>
                      <input
                        type="password"
                        required
                        minLength={6}
                        value={staffPassword}
                        onChange={(e) => setStaffPassword(e.target.value)}
                        placeholder="Password"
                        data-testid="quick-admin-password"
                        className="w-full rounded-[6px] border border-[#30363d] bg-[#161b22] px-3 py-2 text-sm text-white focus:border-[#ff8c00] focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={staffAuthLoading}
                      data-testid="quick-admin-login-btn"
                      className="w-full rounded-[6px] bg-[#ff8c00] px-4 py-2.5 text-sm font-bold text-black hover:bg-[#ffa500] disabled:opacity-60 cursor-pointer"
                    >
                      {staffAuthLoading
                        ? 'Signing in...'
                        : adminNeedsSetup
                        ? 'Create Admin & View Records'
                        : 'అడ్మిన్ లాగిన్ (View Records)'}
                    </button>
                  </form>
                </div>
              </div>
            )}
          </section>
        )}
      </main>

      {/* Bottom Navigation Bar */}
      <nav
        aria-label="S Spot Courier & RideGo Navigation"
        data-testid="quick-portal-bottom-nav"
        className="fixed bottom-0 left-0 right-0 z-40 border-t border-[#30363d] bg-[#161b22]"
      >
        <div className="mx-auto flex h-14 max-w-[680px] items-center justify-around px-2">
          <button
            type="button"
            onClick={() => setActiveTab('home')}
            data-testid="quick-nav-home"
            className={`flex-1 py-2 text-center text-xs transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === 'home' ? 'font-bold text-[#ff8c00]' : 'text-[#8b949e] hover:text-white'
            }`}
          >
            🏠 హోమ్
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('register')}
            data-testid="quick-nav-register"
            className={`flex-1 py-2 text-center text-xs transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === 'register'
                ? 'font-bold text-[#ff8c00]'
                : 'text-[#8b949e] hover:text-white'
            }`}
          >
            📝 రిజిస్టర్
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('admin')}
            data-testid="quick-nav-admin"
            className={`flex-1 py-2 text-center text-xs transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === 'admin' ? 'font-bold text-[#ff8c00]' : 'text-[#8b949e] hover:text-white'
            }`}
          >
            ⚙️ అడ్మిన్ ప్యానెల్
          </button>
        </div>
      </nav>
    </div>
  );
}
