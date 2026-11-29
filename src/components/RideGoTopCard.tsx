import {useState} from 'react';
import {Link} from 'react-router-dom';
import {ArrowUpRight, Car, KeyRound, MessageCircle, Smartphone} from 'lucide-react';
import {RIDEGO_TOURS_BANNER_IMAGE, RIDEGO_URL, WA} from '@/src/site';

export default function RideGoTopCard() {
  const [bannerFailed, setBannerFailed] = useState(false);

  const toursWaUrl = `${WA}?text=${encodeURIComponent(
    'హలో RideGo Mobility, నేను క్యాబ్ బుక్ చేసుకోవాలనుకుంటున్నాను.'
  )}`;

  return (
    <section
      id="ridego"
      aria-labelledby="ridego-top-title"
      className="border-b border-amber-200/80 bg-gradient-to-b from-amber-50/45 via-white to-white px-4 py-8 sm:px-6"
    >
      <div className="mx-auto grid max-w-6xl items-stretch gap-6 lg:grid-cols-12">
        {/* Left: RideGo Mobility App Card */}
        <div
          data-testid="ridego-promo-section"
          className="flex flex-col justify-between rounded-[22px] border-2 border-[#f5b800] bg-white px-6 py-8 text-center shadow-[0_4px_14px_rgba(0,0,0,0.06)] lg:col-span-5"
        >
          <div>
            <div
              aria-label="RideGo Mobility Logo"
              className="mx-auto mb-5 flex h-[112px] w-[112px] flex-col items-center justify-center rounded-[24px] border-4 border-[#f5b800] bg-white"
            >
              <div className="font-sans text-[30px] font-black leading-[1.1] tracking-[-0.5px]">
                <span className="text-[#1e1e1e]">Ride</span>
                <span className="text-[#f5b800]">Go</span>
              </div>
              <div className="mt-1 flex items-center justify-center gap-[5px]">
                <span className="h-[2px] w-3 bg-[#f5b800]" />
                <span className="font-sans text-[9px] font-extrabold tracking-[1px] text-[#1e1e1e]">
                  MOBILITY
                </span>
                <span className="h-[2px] w-3 bg-[#f5b800]" />
              </div>
            </div>

            <h2
              id="ridego-top-title"
              className="font-display text-[24px] font-extrabold tracking-tight text-[#141e26]"
            >
              RideGo Mobility
            </h2>

            <p className="mt-2.5 text-[15px] font-bold leading-relaxed text-[#e65100]">
              ఫిక్స్డ్ ధరలు • ఎలాంటి పీక్ చార్జీలు లేవు • సురక్షిత ప్రయాణం
            </p>

            <p className="mt-3 text-[14px] leading-[1.6] text-[#4a5568]">
              క్యాబ్స్, ఆటోలు &amp; పార్శిల్ బైక్ బుకింగ్ కోసం ఇప్పుడే యాప్ డౌన్లోడ్ చేసుకోండి!
            </p>
          </div>

          <div className="mt-6 space-y-2.5">
            <a
              href={RIDEGO_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="ridego-download-button"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#141e26] px-5 py-[15px] text-[15px] font-semibold text-white transition-colors duration-150 hover:bg-[#2b3a47]"
            >
              <Smartphone size={18} className="shrink-0 text-[#f5b800]" />
              <span>Download RideGo App (Play Store)</span>
              <ArrowUpRight size={16} className="shrink-0 text-[#f5b800]" />
            </a>

            <Link
              to="/ridego-portal"
              data-testid="ridego-portal-link"
              className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-[#1a73e8] bg-blue-50/70 px-5 py-3 text-sm font-bold text-[#1a73e8] transition-colors duration-150 hover:bg-[#1a73e8] hover:text-white"
            >
              <KeyRound size={16} className="shrink-0" />
              <span>RideGoCabs డ్రైవర్ లాగిన్ &amp; క్యాబ్ బుకింగ్ పోర్టల్</span>
            </Link>
          </div>
        </div>

        {/* Right: RideGo Mobility Tours and Travels Card */}
        <div
          data-testid="ridego-tours-travels-card"
          className="flex flex-col justify-between overflow-hidden rounded-[22px] border border-slate-200 bg-white shadow-[0_4px_15px_rgba(0,0,0,0.08)] lg:col-span-7"
        >
          <div className="flex flex-wrap items-center justify-center gap-3 border-b border-slate-100 bg-white px-5 py-3.5">
            <div className="inline-block rounded-[10px] border-[3px] border-[#fbbc05] bg-white px-3 py-1 text-center">
              <div className="font-sans text-lg font-black leading-none">
                <span className="text-[#1a1a1a]">Ride</span>
                <span className="text-[#fbbc05]">Go</span>
              </div>
              <div className="mt-0.5 font-sans text-[8px] font-bold tracking-[1.5px] text-[#1a1a1a]">
                — MOBILITY —
              </div>
            </div>
            <h3 className="font-display text-lg sm:text-xl font-extrabold text-[#0d2b52] text-balance">
              RideGo Mobility Tours and Travels
            </h3>
          </div>

          <div className="p-5 sm:p-6 flex flex-1 flex-col justify-between text-center">
            <div className="overflow-hidden rounded-xl bg-slate-100">
              {bannerFailed ? (
                <div className="flex aspect-[16/9] w-full flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-amber-50 p-6 text-center text-[#0d2b52]">
                  <Car size={34} className="text-[#fbbc05]" />
                  <p className="mt-2 font-display text-lg font-bold">
                    RideGo Mobility Tours and Travels
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    లోకల్ &amp; అవుట్ స్టేషన్ క్యాబ్స్ అవైలబుల్
                  </p>
                </div>
              ) : (
                <img
                  src={RIDEGO_TOURS_BANNER_IMAGE}
                  alt="RideGo Mobility Local and Outstation Cabs"
                  referrerPolicy="no-referrer"
                  onError={() => setBannerFailed(true)}
                  className="aspect-[16/9] max-h-[260px] w-full object-cover object-center"
                />
              )}
            </div>

            <div className="mt-4">
              <div className="rounded-[10px] border-2 border-[#fbbc05] bg-[#0d2b52] px-4 py-3 text-base sm:text-xl font-extrabold text-white">
                “లోకల్ &amp; అవుట్ స్టేషన్ క్యాబ్స్ అవైలబుల్”
              </div>

              <p className="mt-3 text-sm sm:text-base font-semibold text-[#444444]">
                సురక్షితం <span aria-hidden="true">|</span> నమ్మదగినది{' '}
                <span aria-hidden="true">|</span> సౌకర్యం (24/7 సేవలు)
              </p>

              <div className="mt-4">
                <a
                  href={toursWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="ridego-tours-whatsapp-btn"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-base sm:text-lg font-bold text-white shadow-[0_5px_12px_rgba(37,211,102,0.35)] transition-all duration-200 hover:scale-[1.02] hover:bg-[#1ebe5d]"
                >
                  <MessageCircle size={20} className="shrink-0" />
                  <span>📲 బుక్ నౌ - వాట్సాప్ చేయండి: 94919 54341</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
