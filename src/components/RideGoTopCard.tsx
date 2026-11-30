import {useState} from 'react';
import {Car, MessageCircle} from 'lucide-react';
import {RIDEGO_SARATHI_DRIVER_URL, RIDEGO_TOURS_BANNER_IMAGE, WA} from '@/src/site';

export default function RideGoTopCard() {
  const [bannerFailed, setBannerFailed] = useState(false);

  const toursWaUrl = `${WA}?text=${encodeURIComponent(
    'హలో RideGo సారధి, నేను క్యాబ్ బుక్ చేసుకోవాలనుకుంటున్నాను.'
  )}`;

  return (
    <section
      id="ridego"
      aria-label="RideGo సారధి - యాప్ డౌన్లోడ్"
      className="border-b border-amber-200/80 bg-gradient-to-b from-amber-50/45 via-white to-white px-4 py-8 sm:px-6"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-6 lg:grid-cols-12">
        {/* Left: RideGo సారధి గ్రీన్ బటన్ కార్డ్ */}
        <div className="flex justify-center lg:col-span-5">
          <div
            data-testid="ridego-promo-section"
            className="playstore-card w-full max-w-[400px] rounded-[12px] border border-slate-100 bg-white px-5 py-6 text-center shadow-[0_4px_12px_rgba(0,0,0,0.08)]"
          >
            <p className="playstore-text mt-0 mb-[18px] text-[15px] font-medium leading-relaxed text-[#444444]">
              సంపాదించడానికి ఇప్పుడే మా యాప్లో జాయిన్ అవ్వండి.
            </p>

            <a
              href={RIDEGO_SARATHI_DRIVER_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="ridego-download-button"
              className="btn-playstore inline-block w-full rounded-[8px] bg-[#28a745] px-6 py-3.5 text-[16px] font-bold text-white shadow-[0_2px_6px_rgba(40,167,69,0.3)] transition-colors duration-200 hover:bg-[#218838]"
            >
              📲 RideGo సారధి డ్రైవర్ యాప్
            </a>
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
