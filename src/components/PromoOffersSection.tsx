import {ArrowUpRight, Gift, MessageCircle, Share2, Siren} from 'lucide-react';
import {PHONE, WA} from '@/src/site';

export default function PromoOffersSection() {
  const emergencyWaUrl = `${WA}?text=${encodeURIComponent(
    '🚨 నమస్కారం, నాకు అత్యవసర ప్లంబింగ్ / ఎలక్ట్రికల్ 24x7 సర్వీస్ కావాలి.'
  )}`;

  const firstBookingWaUrl = `${WA}?text=${encodeURIComponent(
    'నమస్కారం, నా మొదటి బుకింగ్పై ₹50 తగ్గింపు ఆఫర్తో సర్వీస్ / కొరియర్ బుక్ చేయాలనుకుంటున్నాను.'
  )}`;

  const shareText =
    typeof window !== 'undefined'
      ? `Sspart Courier & Home Services (వనస్థలిపురం & ఎల్బీనగర్) — మొదటి బుకింగ్పై ₹50 తగ్గింపు! ఇప్పుడే చూడండి: ${window.location.origin}`
      : 'Sspart Courier & Home Services — మొదటి బుకింగ్పై ₹50 తగ్గింపు!';

  const referWaUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(shareText)}`;

  return (
    <section
      aria-label="Special Offers & 24x7 Support"
      data-testid="promo-offers-section"
      className="border-b border-slate-200 bg-[#F8FAFC] py-8 sm:py-10"
    >
      <div className="mx-auto max-w-6xl space-y-4 px-4 sm:px-6">
        {/* 1. ఎమర్జెన్సీ / 24x7 సపోర్ట్ బ్యానర్ */}
        <div
          data-testid="emergency-24x7-banner"
          className="flex flex-col items-center justify-between gap-3 rounded-xl bg-[#d9534f] px-5 py-3.5 text-center text-white shadow-sm sm:flex-row sm:text-left"
        >
          <div className="flex items-center gap-2.5 text-sm sm:text-[15px] font-bold">
            <Siren size={19} className="shrink-0" />
            <span>🚨 అత్యవసర ప్లంబింగ్ &amp; ఎలక్ట్రికల్ సేవలు 24x7 అందుబాటులో ఉన్నాయి!</span>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href={`tel:+91${PHONE}`}
              className="rounded-lg bg-white/15 px-3 py-1.5 font-mono text-xs font-bold text-white hover:bg-white/25 whitespace-nowrap tabular-nums"
            >
              Call {PHONE}
            </a>
            <a
              href={emergencyWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-lg bg-white px-3 py-1.5 text-xs font-bold text-[#b91c1c] hover:bg-red-50 whitespace-nowrap"
            >
              <span>తక్షణ సహాయం</span>
              <ArrowUpRight size={13} />
            </a>
          </div>
        </div>

        {/* 2. మొదటి బుకింగ్ ఆఫర్ + రిఫర్ & ఎర్న్ (2-Column Grid) */}
        <div className="grid gap-4 md:grid-cols-2">
          {/* మొదటి బుకింగ్ ఆఫర్ బ్యానర్ */}
          <div
            data-testid="first-booking-offer-card"
            className="flex flex-col justify-between rounded-2xl bg-gradient-to-br from-[#28a745] to-[#218838] p-6 text-white shadow-sm"
          >
            <div>
              <p className="text-xs font-bold tracking-wide text-[#fde047]">
                ★ ప్రత్యేక ఆఫర్ · First Booking Offer
              </p>
              <h3 className="mt-1.5 font-display text-xl sm:text-2xl font-extrabold text-balance">
                మొదటి బుకింగ్పై ₹50 తగ్గింపు! 🎉
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-emerald-50">
                మొదటిసారి సర్వీస్ లేదా కొరియర్ బుక్ చేసుకునే వారికి వెంటనే ₹50 డిస్కౌంట్ లభిస్తుంది.
              </p>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              <a
                href={firstBookingWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs font-bold text-[#15803d] shadow-xs transition-colors hover:bg-emerald-50 whitespace-nowrap"
              >
                <MessageCircle size={14} />
                <span>ఆఫర్తో బుక్ చేయండి</span>
              </a>
              <a
                href="#services"
                className="inline-flex items-center gap-1 rounded-xl border border-white/30 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/10 whitespace-nowrap"
              >
                <Gift size={14} />
                <span>సేవలు చూడండి</span>
              </a>
            </div>
          </div>

          {/* రిఫర్ & ఎర్న్ (Refer & Earn) బాక్స్ */}
          <div
            data-testid="refer-earn-card"
            className="flex flex-col justify-between rounded-2xl border border-dashed border-[#007bff] bg-[#f0f8ff] p-6 text-slate-800"
          >
            <div>
              <p className="text-xs font-bold tracking-wide text-[#0056b3]">
                🤝 రిఫర్ &amp; ఎర్న్ (Refer &amp; Earn)
              </p>
              <h3 className="mt-1.5 font-display text-xl sm:text-2xl font-extrabold text-[#0f172a] text-balance">
                స్నేహితులకు పరిచయం చేసి ₹50 క్యాష్బ్యాక్ పొందండి!
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                మీ స్నేహితులకు <strong className="font-bold">Sspot</strong> పరిచయం చేయండి, మీ తదుపరి సర్వీస్పై{' '}
                <strong className="font-bold text-[#0056b3]">₹50 క్యాష్బ్యాక్</strong> పొందండి!
              </p>
            </div>

            <div className="mt-4">
              <a
                href={referWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="refer-earn-share-btn"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#007bff] px-4 py-2 text-xs font-bold text-white shadow-xs transition-colors hover:bg-[#0056b3] whitespace-nowrap"
              >
                <Share2 size={14} />
                <span>WhatsApp లో స్నేహితులకు షేర్ చేయండి</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
