import {useCallback, useEffect, useMemo, useState} from 'react';
import type {FormEvent} from 'react';
import {CheckCircle2, MessageSquareQuote, Star} from 'lucide-react';
import {
  OperationType,
  addDoc,
  collection,
  db,
  getDocs,
  handleFirestoreError,
  limit,
  query,
  serverTimestamp,
  where,
} from '@/src/firebase';

const TECHNICIAN_OPTIONS = [
  'General Technician',
  'AC Service & Repair Technician',
  'CCTV Camera Technician',
  'Plumber Technician',
  'Electrician',
  'Carpenter Woodwork',
  'Car Mechanic',
  'Bike Repair Mechanic',
  'Fridge / Washing Machine / RO Technician',
  'Welding Technician',
  'Sofa Repair Technician',
  'Temporary Car Driver',
  'Lady Beautician',
] as const;

const RATING_LABELS: {value: number; label: string}[] = [
  {value: 5, label: '⭐⭐⭐⭐⭐ (5 - చాలా మంచిది)'},
  {value: 4, label: '⭐⭐⭐⭐ (4 - మంచిది)'},
  {value: 3, label: '⭐⭐⭐ (3 - పర్వాలేదు)'},
  {value: 2, label: '⭐⭐ (2 - బాగాలేదు)'},
  {value: 1, label: '⭐ (1 - చాలా చెడ్డది)'},
];

interface RatingItem {
  id: string;
  customerName: string;
  technician: string;
  rating: number;
  review: string;
  createdAtMs: number;
}

function formatTimestamp(ms: number): string {
  if (!ms) return 'ఇప్పుడే';
  try {
    return new Date(ms).toLocaleDateString('te-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return 'ఇటీవల';
  }
}

export default function TechnicianRatingCard() {
  const [customerName, setCustomerName] = useState<string>('');
  const [technician, setTechnician] = useState<string>('General Technician');
  const [rating, setRating] = useState<number>(5);
  const [review, setReview] = useState<string>('');
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string>('');

  const [ratings, setRatings] = useState<RatingItem[]>([]);
  const [loadingRatings, setLoadingRatings] = useState(true);

  const loadRatings = useCallback(async () => {
    try {
      const ratingsQuery = query(
        collection(db, 'ratings'),
        where('isPublic', '==', true),
        limit(50)
      );
      const snapshot = await getDocs(ratingsQuery);
      const items: RatingItem[] = snapshot.docs
        .map((d) => {
          const data = d.data() as Record<string, unknown>;
          const ts = data.timestamp as {toMillis?: () => number} | undefined;
          const rawName =
            typeof data.customerName === 'string' && data.customerName.trim()
              ? data.customerName
              : typeof data.authorName === 'string' && data.authorName.trim()
              ? data.authorName
              : 'కస్టమర్';
          return {
            id: d.id,
            customerName: rawName,
            technician:
              typeof data.technician === 'string' ? data.technician : 'General Technician',
            rating: typeof data.rating === 'number' ? data.rating : 5,
            review: typeof data.review === 'string' ? data.review : '',
            createdAtMs: ts && typeof ts.toMillis === 'function' ? ts.toMillis() : Date.now(),
          };
        })
        .sort((a, b) => b.createdAtMs - a.createdAtMs);
      setRatings(items);
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, 'ratings');
    } finally {
      setLoadingRatings(false);
    }
  }, []);

  useEffect(() => {
    void loadRatings().catch(() => {
      setLoadingRatings(false);
    });
  }, [loadRatings]);

  const stats = useMemo(() => {
    if (ratings.length === 0) {
      return {average: '0.0', count: 0};
    }
    const sum = ratings.reduce((acc, item) => acc + item.rating, 0);
    return {
      average: (sum / ratings.length).toFixed(1),
      count: ratings.length,
    };
  }, [ratings]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatusMessage('');
    setErrorMessage('');

    const cleanCustomerName = customerName.trim().slice(0, 80);
    const cleanTech = technician.trim().slice(0, 80);
    const cleanReview = review.trim().slice(0, 500);
    const cleanRating = Math.min(5, Math.max(1, Math.round(Number(rating))));

    if (!cleanCustomerName) {
      setErrorMessage('దయచేసి మీ పేరు రాయండి.');
      return;
    }

    if (cleanTech.length < 2) {
      setErrorMessage('దయచేసి టెక్నీషియన్ లేదా సర్వీస్ పేరు ఎంచుకోండి.');
      return;
    }

    setSubmitting(true);
    try {
      await addDoc(collection(db, 'ratings'), {
        customerName: cleanCustomerName,
        technician: cleanTech,
        rating: cleanRating,
        review: cleanReview,
        isPublic: true,
        timestamp: serverTimestamp(),
      });
      setStatusMessage('ధన్యవాదాలు! మీ రేటింగ్ విజయవంతంగా సేవ్ అయింది.');
      setCustomerName('');
      setReview('');
      setRating(5);
      await loadRatings().catch(() => {});
    } catch (error) {
      setErrorMessage('రేటింగ్ సేవ్ అవ్వలేదు. మళ్లీ ప్రయత్నించండి.');
      handleFirestoreError(error, OperationType.CREATE, 'ratings');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      data-testid="technician-rating-card"
      className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_6px_24px_rgba(15,23,42,0.06)]"
    >
      <div className="grid items-stretch lg:grid-cols-12">
        {/* Left: Direct Rating Form (No Login Required) */}
        <div className="border-b border-slate-200 p-6 sm:p-8 lg:col-span-5 lg:border-b-0 lg:border-r">
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#FF6B00]">
            <span>⭐ Customer Feedback</span>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <span className="text-slate-600">Direct Rating (లాగిన్ అవసరం లేదు)</span>
          </div>

          <h2 className="mt-2 font-display text-2xl sm:text-[26px] font-extrabold tracking-tight text-slate-900 text-balance">
            టెక్నీషియన్కు రేటింగ్ ఇవ్వండి
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
            లాగిన్ అవసరం లేకుండానే మీ పేరు మరియు రేటింగ్‌ను నేరుగా నమోదు చేయండి.
          </p>

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <label className="block text-xs font-semibold text-slate-700">
              మీ పేరు:
              <input
                type="text"
                id="customerName"
                maxLength={80}
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="మీ పేరు రాయండి..."
                data-testid="rating-customer-name"
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#FF6B00] focus:outline-none focus:ring-2 focus:ring-orange-500/20"
              />
            </label>

            <label className="block text-xs font-semibold text-slate-700">
              టెక్నీషియన్ / సర్వీస్ (Technician):
              <select
                value={technician}
                onChange={(e) => setTechnician(e.target.value)}
                data-testid="rating-technician-select"
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-[#FF6B00] focus:outline-none focus:ring-2 focus:ring-orange-500/20"
              >
                {TECHNICIAN_OPTIONS.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>

            <div>
              <label htmlFor="starRating" className="block text-xs font-semibold text-slate-700">
                స్టార్లు (1 నుండి 5):
              </label>

              <div
                className="mt-1.5 flex items-center gap-1.5"
                role="group"
                aria-label="Star rating selector"
              >
                {[1, 2, 3, 4, 5].map((star) => {
                  const active = star <= rating;
                  return (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      aria-label={`${star} Stars`}
                      data-testid={`rating-star-${star}`}
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border transition-colors cursor-pointer ${
                        active
                          ? 'border-amber-400 bg-amber-50 text-amber-500'
                          : 'border-slate-200 bg-white text-slate-300 hover:text-amber-400'
                      }`}
                    >
                      <Star size={20} className={active ? 'fill-amber-400' : ''} />
                    </button>
                  );
                })}
                <span className="ml-2 font-mono text-sm font-bold text-slate-700 tabular-nums">
                  {rating}/5
                </span>
              </div>

              <select
                id="starRating"
                value={rating}
                onChange={(e) => setRating(Number(e.target.value))}
                data-testid="rating-select"
                className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#FF6B00] focus:outline-none focus:ring-2 focus:ring-orange-500/20"
              >
                {RATING_LABELS.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>

            <label className="block text-xs font-semibold text-slate-700">
              మీ అభిప్రాయం (Review):
              <textarea
                id="reviewText"
                rows={3}
                maxLength={500}
                value={review}
                onChange={(e) => setReview(e.target.value)}
                placeholder="సేవ ఎలా ఉందో రాయండి..."
                data-testid="rating-review-input"
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#FF6B00] focus:outline-none focus:ring-2 focus:ring-orange-500/20"
              />
            </label>

            {statusMessage && (
              <div
                data-testid="rating-success-banner"
                className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-semibold text-emerald-800"
              >
                <CheckCircle2 size={16} className="shrink-0 text-emerald-600" />
                <span>{statusMessage}</span>
              </div>
            )}

            {errorMessage && (
              <p
                data-testid="rating-error-banner"
                className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-700"
              >
                {errorMessage}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              data-testid="rating-submit-btn"
              className="w-full rounded-lg bg-[#28a745] px-4 py-3 text-base font-bold text-white shadow-sm transition-colors hover:bg-[#218838] disabled:opacity-60 cursor-pointer"
            >
              {submitting ? 'సేవ్ అవుతోంది…' : 'రేటింగ్ పంపండి'}
            </button>
          </form>
        </div>

        {/* Right: Live Ratings & Reviews Feed */}
        <div className="flex flex-col justify-between bg-slate-50/70 p-6 sm:p-8 lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <h3 className="font-display text-lg font-extrabold text-slate-900">
                  కస్టమర్ రేటింగ్స్ &amp; అభిప్రాయాలు
                </h3>
                <p className="text-xs text-slate-600">
                  కస్టమర్లు పంపిన లైవ్ రేటింగ్స్ మరియు రివ్యూలు
                </p>
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-2">
                <div className="flex items-center gap-1 text-amber-500">
                  <Star size={18} className="fill-amber-400" />
                  <span className="font-mono text-lg font-extrabold text-slate-900 tabular-nums">
                    {stats.average}
                  </span>
                </div>
                <span aria-hidden="true" className="text-slate-300">
                  /
                </span>
                <span className="font-mono text-xs font-semibold text-slate-600 tabular-nums">
                  {stats.count} రివ్యూలు
                </span>
              </div>
            </div>

            {loadingRatings ? (
              <div className="py-12 text-center text-sm text-slate-500">
                రేటింగ్స్ లోడ్ అవుతున్నాయి…
              </div>
            ) : ratings.length === 0 ? (
              <div className="mt-6 rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center">
                <MessageSquareQuote size={28} className="mx-auto text-slate-400" />
                <p className="mt-2 font-display text-base font-bold text-slate-800">
                  ఇంకా రేటింగ్స్ నమోదు కాలేదు
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  మొదటి రేటింగ్ ఇచ్చి మీ అనుభవాన్ని పంచుకోండి!
                </p>
              </div>
            ) : (
              <ul className="mt-4 max-h-[420px] space-y-3 overflow-y-auto pr-1">
                {ratings.map((item) => (
                  <li
                    key={item.id}
                    data-testid={`rating-item-${item.id}`}
                    className="rounded-xl border border-slate-200 bg-white p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="font-bold text-slate-900">{item.customerName}</span>
                        <span aria-hidden="true" className="text-slate-300">
                          ·
                        </span>
                        <span className="font-medium text-slate-600">{item.technician}</span>
                      </div>
                      <span className="text-xs text-slate-400">
                        {formatTimestamp(item.createdAtMs)}
                      </span>
                    </div>

                    <div className="mt-1.5 flex items-center gap-0.5 text-amber-500">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <Star
                          key={n}
                          size={14}
                          className={
                            n <= item.rating
                              ? 'fill-amber-400 text-amber-400'
                              : 'text-slate-200'
                          }
                        />
                      ))}
                      <span className="ml-1.5 font-mono text-xs font-bold text-slate-700 tabular-nums">
                        {item.rating}.0
                      </span>
                    </div>

                    {item.review && (
                      <p className="mt-2 text-sm leading-relaxed text-slate-700">{item.review}</p>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
