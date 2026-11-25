import {ArrowUpRight, Smartphone} from 'lucide-react';
import {RIDEGO_URL} from '@/src/site';

export default function RideGoTopCard() {
  return (
    <section
      id="ridego"
      aria-labelledby="ridego-top-title"
      className="border-b border-amber-200/80 bg-gradient-to-b from-amber-50/45 via-white to-white px-4 py-8 sm:px-6"
    >
      <div
        data-testid="ridego-promo-section"
        className="mx-auto w-full max-w-[420px] rounded-[22px] border-2 border-[#f5b800] bg-white px-5 py-8 text-center shadow-[0_4px_14px_rgba(0,0,0,0.06)]"
      >
        <div
          aria-label="RideGo Mobility Logo"
          className="mx-auto mb-5 flex h-[120px] w-[120px] flex-col items-center justify-center rounded-[24px] border-4 border-[#f5b800] bg-white"
        >
          <div className="font-sans text-[32px] font-black leading-[1.1] tracking-[-0.5px]">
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

        <p className="mt-3.5 text-[14px] leading-[1.6] text-[#4a5568]">
          క్యాబ్స్, ఆటోలు &amp; పార్శిల్ బైక్ బుకింగ్ కోసం ఇప్పుడే యాప్ డౌన్లోడ్ చేసుకోండి!
        </p>

        <div className="mt-6">
          <a
            href={RIDEGO_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="ridego-download-button"
            className="flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#141e26] px-5 py-[15px] text-[15px] font-semibold text-white transition-colors duration-150 hover:bg-[#2b3a47]"
          >
            <Smartphone size={18} className="shrink-0 text-[#f5b800]" />
            <span>Download RideGo App (Play Store)</span>
            <ArrowUpRight size={16} className="shrink-0 text-[#f5b800]" />
          </a>
        </div>
      </div>
    </section>
  );
}
