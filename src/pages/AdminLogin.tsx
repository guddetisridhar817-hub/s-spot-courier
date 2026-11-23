import {useEffect, useState} from 'react';
import type {FormEvent} from 'react';
import {Link, useNavigate} from 'react-router-dom';
import {KeyRound, Lock, LogIn, Mail} from 'lucide-react';
import {Logo} from '@/src/components/Chrome';
import {useAuth} from '@/src/context/AuthContext';
import {API} from '@/src/site';

export default function AdminLogin() {
  const [needsSetup, setNeedsSetup] = useState<boolean | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const {token, setSession} = useAuth();

  useEffect(() => {
    if (token) {
      navigate('/admin', {replace: true});
      return;
    }

    let cancelled = false;
    fetch(`${API}/auth/status`)
      .then((r) => r.json())
      .then((data) => {
        if (!cancelled) {
          setNeedsSetup(Boolean(data.needsSetup));
        }
      })
      .catch(() => {
        if (!cancelled) setNeedsSetup(false);
      });

    return () => {
      cancelled = true;
    };
  }, [navigate, token]);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (needsSetup && password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);
    try {
      const endpoint = needsSetup ? `${API}/auth/setup` : `${API}/auth/login`;
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({email, password}),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(typeof data.detail === 'string' ? data.detail : 'Could not authenticate.');
        return;
      }
      setSession(data.token, data.email);
      navigate('/admin');
    } catch {
      setError('Could not connect to the operations server.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0F17] flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-white p-8 shadow-xl">
        <Logo />

        {needsSetup === null ? (
          <div className="py-10 text-center text-sm text-slate-500">
            Checking staff authentication status…
          </div>
        ) : (
          <>
            <h1 className="mt-6 font-display text-2xl font-bold text-[#0B0F17]">
              {needsSetup ? 'Claim staff admin access' : 'Staff sign in'}
            </h1>
            <p className="mt-1.5 text-sm text-slate-600">
              {needsSetup
                ? 'First-time setup: choose your staff email and password to lock and manage the Sspart Courier operations dashboard.'
                : 'Manage bookings, update delivery status, and review rider applications.'}
            </p>

            <form
              onSubmit={submit}
              data-testid="admin-login-form"
              className="mt-6 space-y-4"
            >
              <label className="block text-xs font-semibold text-slate-700">
                Staff email
                <div className="relative mt-1.5">
                  <Mail
                    size={15}
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@sspartcourier.in"
                    data-testid="admin-email-input"
                    className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-10 pr-3.5 text-sm text-[#0B0F17] focus:border-[#0B0F17] focus:outline-none focus:ring-2 focus:ring-amber-400/40"
                  />
                </div>
              </label>

              <label className="block text-xs font-semibold text-slate-700">
                {needsSetup ? 'Create password (min 8 characters)' : 'Password'}
                <div className="relative mt-1.5">
                  <Lock
                    size={15}
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    required
                    type="password"
                    minLength={needsSetup ? 8 : 1}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    data-testid="admin-password-input"
                    className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-10 pr-3.5 text-sm text-[#0B0F17] focus:border-[#0B0F17] focus:outline-none focus:ring-2 focus:ring-amber-400/40"
                  />
                </div>
              </label>

              {needsSetup && (
                <label className="block text-xs font-semibold text-slate-700">
                  Confirm password
                  <div className="relative mt-1.5">
                    <KeyRound
                      size={15}
                      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                    <input
                      required
                      type="password"
                      minLength={8}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-10 pr-3.5 text-sm text-[#0B0F17] focus:border-[#0B0F17] focus:outline-none focus:ring-2 focus:ring-amber-400/40"
                    />
                  </div>
                </label>
              )}

              {error && (
                <p
                  data-testid="admin-login-error"
                  className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700"
                >
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                data-testid="admin-login-button"
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#0B0F17] py-3 text-sm font-semibold text-amber-400 transition-colors hover:bg-slate-800 disabled:opacity-60"
              >
                {loading
                  ? needsSetup
                    ? 'Creating staff account…'
                    : 'Signing in…'
                  : needsSetup
                  ? 'Claim admin & sign in'
                  : 'Sign in'}
                <LogIn size={16} />
              </button>
            </form>
          </>
        )}

        <Link
          to="/"
          data-testid="back-to-site-link"
          className="mt-6 inline-block text-xs font-medium text-slate-500 hover:text-[#0B0F17]"
        >
          ← Back to website
        </Link>
      </div>
    </div>
  );
}
