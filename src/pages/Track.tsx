import {useEffect, useState} from 'react';
import type {FormEvent} from 'react';
import {Link, useSearchParams} from 'react-router-dom';
import {AlertCircle, ArrowUpRight, Bike, CheckCircle2, MapPin, PackageSearch, Phone} from 'lucide-react';
import {FloatingActions, Footer, Nav, Reveal} from '@/src/components/Chrome';
import {API, STATUS_LABELS, STATUS_ORDER} from '@/src/site';

interface StatusEvent {
  status: string;
  at: string;
  note?: string;
}

interface TrackingResult {
  tracking_id: string;
  status: string;
  pickup_location: string;
  drop_location: string;
  item_category: string;
  parcel_weight: string;
  delivery_option: 'standard' | 'express';
  fare: number | null;
  assigned_rider?: {
    name: string;
    phone: string;
    accepted_at: string;
  } | null;
  created_at: string;
  status_history: StatusEvent[];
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

const SAMPLE_IDS = ['SSC-7K2P9X', 'SSC-4M8R1N', 'SSC-9W3T5Q'];

export default function Track() {
  const [params] = useSearchParams();
  const [tid, setTid] = useState(params.get('id') || '');
  const [result, setResult] = useState<TrackingResult | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const lookup = async (id: string) => {
    const clean = id.trim();
    if (!clean) return;
    setLoading(true);
    setError('');
    setResult(null);
    try {
      const res = await fetch(`${API}/track/${encodeURIComponent(clean)}`);
      const data = await res.json();
      if (!res.ok) {
        setError(
          res.status === 404
            ? 'No parcel found for this tracking ID. Check the ID and try again.'
            : data.detail || 'Tracking is unavailable right now.'
        );
        return;
      }
      setResult(data);
    } catch {
      setError('Tracking is unavailable right now. Please try again shortly.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const initial = params.get('id');
    if (initial) {
      setTid(initial);
      lookup(initial);
    }
  }, [params]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    lookup(tid);
  };

  const currentIndex = result ? STATUS_ORDER.indexOf(result.status) : -1;

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0B0F17] flex flex-col">
      <Nav />

      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-12 sm:px-6 lg:py-20">
        <section>
          <p className="text-xs font-semibold tracking-wider text-[#FF6B00]">Parcel Tracking</p>
          <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-[#0B0F17] text-balance sm:text-5xl">
            Track your delivery.
          </h1>
          <p className="mt-3 max-w-xl text-sm text-slate-600">
            Enter the tracking ID shared after your pickup request to view live status and journey
            history.
          </p>

          <form
            onSubmit={submit}
            data-testid="tracking-lookup-form"
            className="mt-7 flex flex-col gap-3 sm:flex-row"
          >
            <input
              value={tid}
              onChange={(e) => setTid(e.target.value)}
              placeholder="Enter tracking ID (e.g. SSC-7K2P9X)"
              aria-label="Tracking ID"
              data-testid="tracking-id-input"
              className="flex-1 rounded-lg border border-slate-300 bg-white px-4 py-3 font-mono text-sm uppercase text-[#0B0F17] placeholder:normal-case placeholder:font-sans placeholder:text-slate-400 focus:border-[#0B0F17] focus:outline-none focus:ring-2 focus:ring-amber-400/40"
            />
            <button
              type="submit"
              disabled={loading}
              data-testid="tracking-lookup-button"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0B0F17] px-6 py-3 text-sm font-semibold text-amber-400 transition-colors hover:bg-slate-800 disabled:opacity-60 whitespace-nowrap"
            >
              <PackageSearch size={17} />
              {loading ? 'Checking…' : 'Track parcel'}
            </button>
          </form>

          <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
            <span>Sample IDs:</span>
            {SAMPLE_IDS.map((sample) => (
              <button
                key={sample}
                type="button"
                onClick={() => {
                  setTid(sample);
                  lookup(sample);
                }}
                className="font-mono font-semibold text-slate-700 underline decoration-slate-300 underline-offset-2 hover:text-[#0B0F17]"
              >
                {sample}
              </button>
            ))}
          </div>

          {error && (
            <p
              data-testid="tracking-not-found"
              className="mt-6 inline-flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
            >
              <AlertCircle size={16} />
              {error}
            </p>
          )}
        </section>

        {result && (
          <Reveal
            data-testid="tracking-result"
            className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8"
          >
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-6">
              <div>
                <span className="block text-xs font-semibold tracking-wider text-slate-500">
                  Tracking ID
                </span>
                <strong
                  data-testid="tracking-result-id"
                  className="mt-1 block font-mono text-2xl font-bold text-[#0B0F17] tabular-nums"
                >
                  {result.tracking_id}
                </strong>
              </div>
              <div className="text-right">
                <span
                  data-testid="tracking-status-badge"
                  className={`inline-block rounded-lg px-3 py-1.5 text-xs font-semibold ${
                    result.status === 'delivered'
                      ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                      : result.status === 'cancelled'
                      ? 'bg-red-50 text-red-800 border border-red-200'
                      : 'bg-amber-50 text-amber-900 border border-amber-200'
                  }`}
                >
                  {STATUS_LABELS[result.status] || result.status}
                </span>
                {result.fare !== null && (
                  <span className="mt-1.5 block font-mono text-xs text-slate-600 tabular-nums">
                    Fare: ₹{result.fare}
                  </span>
                )}
              </div>
            </div>

            <div
              data-testid="tracking-route"
              className="mt-6 grid gap-4 rounded-xl bg-slate-50 p-4 sm:grid-cols-2"
            >
              <div className="flex items-start gap-2.5">
                <MapPin size={16} className="mt-0.5 text-amber-600 shrink-0" />
                <div>
                  <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    Pickup
                  </span>
                  <span className="text-sm font-medium text-[#0B0F17]">
                    {result.pickup_location}
                  </span>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin size={16} className="mt-0.5 text-emerald-600 shrink-0" />
                <div>
                  <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    Drop
                  </span>
                  <span className="text-sm font-medium text-[#0B0F17]">{result.drop_location}</span>
                </div>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
              <span>{result.item_category}</span>
              <span aria-hidden="true">·</span>
              <span>
                {result.delivery_option === 'express' ? 'Express priority' : 'Standard same-day'}
              </span>
              {result.parcel_weight && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{result.parcel_weight}</span>
                </>
              )}
              <span aria-hidden="true">·</span>
              <span>Booked {formatTime(result.created_at)}</span>
            </div>

            {result.assigned_rider && (
              <div
                data-testid="tracking-assigned-rider"
                className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50/70 px-4 py-3 text-sm"
              >
                <div className="flex items-center gap-2.5">
                  <Bike size={18} className="text-[#16a34a] shrink-0" />
                  <div>
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-emerald-800">
                      Assigned Rider (డెలివరీ రైడర్)
                    </span>
                    <strong className="text-slate-900">{result.assigned_rider.name}</strong>
                  </div>
                </div>
                <a
                  href={`tel:+91${result.assigned_rider.phone.replace(/\D/g, '').slice(-10)}`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-300 bg-white px-3 py-1.5 font-mono text-xs font-bold text-emerald-900 hover:bg-emerald-100 tabular-nums"
                >
                  <Phone size={13} />
                  {result.assigned_rider.phone}
                </a>
              </div>
            )}

            {result.status !== 'cancelled' && (
              <div
                data-testid="tracking-progress"
                className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6"
              >
                {STATUS_ORDER.map((step, i) => {
                  const done = i <= currentIndex;
                  const current = i === currentIndex;
                  return (
                    <div
                      key={step}
                      className={`rounded-lg border p-3 ${
                        current
                          ? 'border-[#0B0F17] bg-[#0B0F17] text-white'
                          : done
                          ? 'border-emerald-200 bg-emerald-50/70 text-emerald-900'
                          : 'border-slate-200 bg-white text-slate-400'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[11px] tabular-nums">0{i + 1}</span>
                        {done && <CheckCircle2 size={14} />}
                      </div>
                      <span className="mt-2 block text-xs font-semibold leading-tight">
                        {STATUS_LABELS[step]}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}

            <div className="mt-8 border-t border-slate-200 pt-6">
              <h2 className="text-sm font-bold text-[#0B0F17]">Journey history</h2>
              <ol data-testid="tracking-history" className="mt-4 space-y-4">
                {[...(result.status_history || [])].reverse().map((event, i) => (
                  <li
                    key={`${event.status}-${event.at}-${i}`}
                    data-testid={`tracking-event-${i}`}
                    className="flex items-start justify-between gap-4 border-b border-slate-100 pb-3 last:border-b-0 last:pb-0"
                  >
                    <div>
                      <strong className="text-sm font-semibold text-[#0B0F17]">
                        {STATUS_LABELS[event.status] || event.status}
                      </strong>
                      {event.note && <p className="mt-0.5 text-xs text-slate-600">{event.note}</p>}
                    </div>
                    <time className="font-mono text-xs text-slate-500 tabular-nums whitespace-nowrap">
                      {formatTime(event.at)}
                    </time>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        )}

        <div className="mt-10 flex items-center justify-between rounded-xl border border-slate-200 bg-white px-5 py-4 text-sm">
          <span className="text-slate-600">Need to send another parcel today?</span>
          <Link
            to="/#book"
            className="inline-flex items-center gap-1.5 font-semibold text-[#0B0F17] hover:text-amber-600"
          >
            Book a pickup <ArrowUpRight size={15} />
          </Link>
        </div>
      </main>

      <Footer />
      <FloatingActions />
    </div>
  );
}
