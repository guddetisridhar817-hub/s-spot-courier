import {useState} from 'react';
import type {ChangeEvent, FormEvent} from 'react';
import {Link} from 'react-router-dom';
import {ArrowUpRight, Bike, CheckCircle2, Clock, IndianRupee, KeyRound, MapPin, ShieldCheck} from 'lucide-react';
import {FloatingActions, Footer, Nav} from '@/src/components/Chrome';
import {SmartLangInput} from '@/src/components/SmartLangInput';
import {API, BUSINESS_INFO, PHONE, RIDEGO_LOGO, RIDEGO_SARATHI_DRIVER_URL, WA} from '@/src/site';
import {compressImageFileToDataUrl, getSafeImageDataUrl} from '@/src/utils/imageUpload';

interface RiderFormState {
  full_name: string;
  phone: string;
  password: string;
  area: string;
  vehicle_type: string;
  license_number: string;
  availability: string;
  aadhaar_photo: string;
  vehicle_photo: string;
}

const initialRiderForm: RiderFormState = {
  full_name: '',
  phone: '',
  password: '',
  area: 'Vanasthalipuram',
  vehicle_type: 'Two-Wheeler (Petrol)',
  license_number: '',
  availability: 'Full day (6 AM – 10 PM)',
  aadhaar_photo: '',
  vehicle_photo: '',
};

export default function JoinRider() {
  const [form, setForm] = useState<RiderFormState>(initialRiderForm);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [applicationId, setApplicationId] = useState('');

  const update = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm((prev) => ({...prev, [e.target.name]: e.target.value}));
  };

  const handlePhotoUpload = async (
    e: ChangeEvent<HTMLInputElement>,
    field: 'aadhaar_photo' | 'vehicle_photo'
  ) => {
    const file = e.target.files?.[0];
    if (!file) {
      setForm((prev) => ({...prev, [field]: ''}));
      return;
    }
    setError('');
    try {
      const dataUrl = await compressImageFileToDataUrl(file);
      setForm((prev) => ({...prev, [field]: dataUrl}));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not read image file.');
    }
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      const res = await fetch(`${API}/riders`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.detail || 'Could not submit application.');
        return;
      }
      setApplicationId(data.application_id);
    } catch {
      setError('Network error while submitting your application. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    'mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B0F17] placeholder:text-slate-400 focus:border-[#0B0F17] focus:outline-none focus:ring-2 focus:ring-amber-400/40';

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0B0F17] flex flex-col">
      <Nav />

      <main className="flex-1">
        <section className="border-b border-slate-200 bg-white">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className="text-xs font-bold tracking-wider text-[#FF6B00]">
                  Delivery Partner Program · East Hyderabad
                </p>
                <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-slate-900 text-balance sm:text-5xl">
                  Ride local. Earn on every doorstep drop.
                </h1>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-600">
                  Join Sspart Courier’s hyperlocal rider fleet in Vanasthalipuram, LB Nagar, Nagole,
                  Hayathnagar, BN Reddy Nagar, and Turkayamjal. Carry lightweight parcels (1–5 kg)
                  with transparent payouts and flexible daytime shifts.
                </p>

                <div className="mt-8 grid gap-4 border-t border-slate-200 pt-6 sm:grid-cols-3">
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#10B981]">
                      <IndianRupee size={14} /> Direct payouts
                    </span>
                    <p className="mt-1 text-sm font-semibold text-slate-900">Weekly &amp; daily settlements</p>
                  </div>
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF6B00]">
                      <Clock size={14} /> Flexible hours
                    </span>
                    <p className="mt-1 text-sm font-semibold text-slate-900">6 AM – 10 PM shifts</p>
                  </div>
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF6B00]">
                      <MapPin size={14} /> Short radius
                    </span>
                    <p className="mt-1 text-sm font-semibold text-slate-900">Up to 30 km local routes</p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 lg:col-span-5">
                <div className="flex items-center gap-3">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-orange-100 text-[#FF6B00]">
                    <Bike size={20} />
                  </div>
                  <div>
                    <h2 className="font-display text-lg font-bold text-slate-900">Rider requirements</h2>
                    <p className="text-xs text-slate-500">Start delivering within 24 hours</p>
                  </div>
                </div>
                <ul className="mt-5 space-y-3 text-sm text-slate-700">
                  <li className="flex items-start gap-2.5">
                    <ShieldCheck size={16} className="mt-0.5 text-[#10B981] shrink-0" />
                    Valid two-wheeler driving licence &amp; RC
                  </li>
                  <li className="flex items-start gap-2.5">
                    <ShieldCheck size={16} className="mt-0.5 text-[#10B981] shrink-0" />
                    Own bike or scooter (petrol or EV)
                  </li>
                  <li className="flex items-start gap-2.5">
                    <ShieldCheck size={16} className="mt-0.5 text-[#10B981] shrink-0" />
                    Android smartphone with WhatsApp &amp; Maps
                  </li>
                </ul>

                <div className="mt-6 border-t border-slate-200 pt-5 space-y-3">
                  <p className="text-xs text-slate-500">Partner &amp; Courier Boy Apps</p>
                  <div className="flex flex-col gap-2.5">
                    <Link
                      to="/driver-portal"
                      data-testid="join-rider-owner-portal-link"
                      className="inline-flex items-center justify-between gap-2 rounded-xl border border-[#f26822] bg-orange-600 px-3.5 py-2.5 text-xs font-bold text-white hover:bg-orange-700 transition-colors"
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <KeyRound size={14} />
                        SSPART ఓనర్ &amp; డ్రైవర్ పోర్టల్ (Password Login)
                      </span>
                      <ArrowUpRight size={14} className="shrink-0" />
                    </Link>
                    <a
                      href="/courier_boy_app.html"
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid="join-rider-courier-boy-app-link"
                      className="inline-flex items-center justify-between gap-2 rounded-xl border border-orange-200 bg-orange-50 px-3.5 py-2.5 text-xs font-bold text-[#c2410c] hover:bg-orange-100 transition-colors"
                    >
                      <span>🛵 కొరియర్ బాయ్ యాప్ ఇక్కడ ఓపెన్ చేయండి / డౌన్లోడ్ చేసుకోండి</span>
                      <ArrowUpRight size={14} className="shrink-0" />
                    </a>
                    <a
                      href={RIDEGO_SARATHI_DRIVER_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid="join-rider-sarathi-app-link"
                      className="inline-flex items-center justify-between gap-3 rounded-lg bg-[#28a745] px-4 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-[#218838] transition-colors"
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <img
                          src={RIDEGO_LOGO}
                          alt="RideGo సారధి"
                          className="h-7 w-7 rounded-md bg-white object-contain shrink-0"
                        />
                        <span>📲 RideGo సారధి డ్రైవర్ యాప్</span>
                      </span>
                      <ArrowUpRight size={14} className="shrink-0" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:py-20">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-10">
            {applicationId ? (
              <div data-testid="rider-confirmation" className="py-4">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                  <CheckCircle2 size={26} />
                </div>
                <h2 className="mt-4 font-display text-2xl font-bold text-[#0B0F17]">
                  Application received.
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  Our Vanasthalipuram dispatch team has logged your rider profile. Reference ID:{' '}
                  <strong className="font-mono text-[#0B0F17]">{applicationId}</strong>
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={`${WA}?text=${encodeURIComponent(
                      `Hi Sspart Courier! I just applied as a Delivery Rider (${applicationId}). Name: ${form.full_name}, Zone: ${form.area}, Vehicle: ${form.vehicle_type}.`
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-amber-400 px-5 py-2.5 text-sm font-semibold text-[#0B0F17] hover:bg-amber-300"
                  >
                    Message dispatch on WhatsApp
                    <ArrowUpRight size={16} />
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setApplicationId('');
                      setForm(initialRiderForm);
                    }}
                    className="rounded-lg px-4 py-2.5 text-sm font-semibold text-slate-600 hover:text-[#0B0F17]"
                  >
                    Submit another
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="border-b border-slate-200 pb-5">
                  <p className="text-xs font-semibold tracking-wider text-amber-600">
                    Rider Registration
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-bold text-[#0B0F17]">
                    Apply to join the fleet
                  </h2>
                  <p className="mt-1 text-sm text-slate-600">
                    Or call our onboarding desk directly on{' '}
                    <a href={`tel:+91${PHONE}`} className="font-mono font-semibold text-[#0B0F17]">
                      +91 {PHONE}
                    </a>
                    .
                  </p>
                </div>

                <form onSubmit={submit} data-testid="rider-application-form" className="mt-6 space-y-5">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block text-xs font-semibold text-slate-700">
                      Full name *
                      <SmartLangInput
                        required
                        name="full_name"
                        value={form.full_name}
                        onValueChange={(updater) =>
                          setForm((prev) => ({
                            ...prev,
                            full_name: typeof updater === 'function' ? updater(prev.full_name) : updater,
                          }))
                        }
                        placeholder="Your full name"
                        className={inputClass}
                      />
                    </label>
                    <label className="block text-xs font-semibold text-slate-700">
                      Mobile number *
                      <input
                        required
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={update}
                        placeholder="10-digit mobile"
                        className={inputClass}
                      />
                    </label>
                    <label className="block text-xs font-semibold text-slate-700">
                      Preferred delivery zone *
                      <select
                        name="area"
                        value={form.area}
                        onChange={update}
                        className={inputClass}
                      >
                        {BUSINESS_INFO.areas.map((zone) => (
                          <option key={zone} value={zone}>
                            {zone}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label className="block text-xs font-semibold text-slate-700">
                      Vehicle type *
                      <select
                        name="vehicle_type"
                        value={form.vehicle_type}
                        onChange={update}
                        className={inputClass}
                      >
                        <option value="Two-Wheeler (Petrol)">Two-Wheeler (Petrol)</option>
                        <option value="Electric Scooter (EV)">Electric Scooter (EV)</option>
                        <option value="Three-Wheeler / Goods">Three-Wheeler / Goods</option>
                      </select>
                    </label>
                    <label className="block text-xs font-semibold text-slate-700">
                      Driving licence number
                      <input
                        name="license_number"
                        value={form.license_number}
                        onChange={update}
                        placeholder="e.g. TS07-2021-001234"
                        className={inputClass}
                      />
                    </label>
                    <label className="block text-xs font-semibold text-slate-700">
                      🔒 Create Password *
                      <input
                        required
                        type="password"
                        minLength={6}
                        name="password"
                        value={form.password}
                        onChange={update}
                        placeholder="లాగిన్ పాస్వర్డ్ ఇవ్వండి (min 6 chars)"
                        className={inputClass}
                      />
                    </label>
                    <label className="block text-xs font-semibold text-slate-700">
                      Shift availability
                      <select
                        name="availability"
                        value={form.availability}
                        onChange={update}
                        className={inputClass}
                      >
                        <option value="Full day (6 AM – 10 PM)">Full day (6 AM – 10 PM)</option>
                        <option value="Morning shift (6 AM – 2 PM)">Morning shift (6 AM – 2 PM)</option>
                        <option value="Evening shift (2 PM – 10 PM)">Evening shift (2 PM – 10 PM)</option>
                        <option value="Part-time / Weekends">Part-time / Weekends</option>
                      </select>
                    </label>
                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                      <label className="block text-xs font-semibold text-slate-700">
                        📄 ఆధార్ కార్డ్ ఫోటో అప్లోడ్ చేయండి *
                        <input
                          required
                          type="file"
                          accept="image/*"
                          onChange={(e) => handlePhotoUpload(e, 'aadhaar_photo')}
                          className="mt-2 block w-full text-xs text-slate-600 file:mr-3 file:rounded-md file:border-0 file:bg-[#FF6B00] file:px-3 file:py-1.5 file:text-xs file:font-bold file:text-white"
                        />
                      </label>
                      {getSafeImageDataUrl(form.aadhaar_photo) && (
                        <img
                          src={getSafeImageDataUrl(form.aadhaar_photo)!}
                          alt="Aadhaar preview"
                          className="mt-2 h-16 w-24 rounded border border-slate-200 object-cover"
                        />
                      )}
                    </div>
                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                      <label className="block text-xs font-semibold text-slate-700">
                        🏍️ బండి ఫోటో అప్లోడ్ చేయండి *
                        <input
                          required
                          type="file"
                          accept="image/*"
                          onChange={(e) => handlePhotoUpload(e, 'vehicle_photo')}
                          className="mt-2 block w-full text-xs text-slate-600 file:mr-3 file:rounded-md file:border-0 file:bg-[#FF6B00] file:px-3 file:py-1.5 file:text-xs file:font-bold file:text-white"
                        />
                      </label>
                      {getSafeImageDataUrl(form.vehicle_photo) && (
                        <img
                          src={getSafeImageDataUrl(form.vehicle_photo)!}
                          alt="Vehicle preview"
                          className="mt-2 h-16 w-24 rounded border border-slate-200 object-cover"
                        />
                      )}
                    </div>
                  </div>

                  {error && (
                    <p className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#FF6B00] px-6 py-3 text-sm font-bold text-white hover:bg-orange-600 disabled:opacity-60"
                  >
                    {submitting ? 'Submitting…' : 'Submit rider application'}
                    <ArrowUpRight size={16} />
                  </button>
                </form>
              </>
            )}
          </div>
        </section>
      </main>

      <Footer />
      <FloatingActions />
    </div>
  );
}
