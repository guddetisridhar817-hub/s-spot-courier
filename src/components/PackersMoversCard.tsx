import {useState} from 'react';
import {ArrowUpRight, Check, MessageCircle, Phone, Truck} from 'lucide-react';
import {PACKERS_MOVERS_IMAGE, PACKERS_MOVERS_TYPES, PHONE, WA} from '@/src/site';

interface PackersMoversCardProps {
  onBookOrder?: (selectedTypes: string) => void;
}

export default function PackersMoversCard({onBookOrder}: PackersMoversCardProps) {
  const [selectedType, setSelectedType] = useState<string>(PACKERS_MOVERS_TYPES[0]);
  const [imgFailed, setImgFailed] = useState(false);

  const whatsappMessage = [
    '🚚 *S Spot Packers & Movers బుకింగ్*',
    '----------------------------------',
    `📦 *షిఫ్టింగ్ రకం:* ${selectedType}`,
    '----------------------------------',
    'నమస్కారం, నాకు ఇంటి / ఆఫీస్ షిఫ్టింగ్ (Packers & Movers) కొటేషన్ మరియు బుకింగ్ కావాలి.',
  ].join('\n');
  const whatsappUrl = `${WA}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <article
      data-testid="packers-movers-card"
      className="mt-8 overflow-hidden rounded-2xl border border-[#ffe0b2] bg-white shadow-[0_6px_24px_rgba(230,81,0,0.12)]"
    >
      <div className="grid items-stretch lg:grid-cols-12">
        <div className="relative bg-[#fff3e0] lg:col-span-5">
          {imgFailed ? (
            <div className="flex aspect-[4/3] h-full min-h-[260px] w-full flex-col items-center justify-center bg-gradient-to-br from-[#fff3e0] to-orange-50 p-8 text-center text-[#e65100]">
              <Truck size={36} className="text-[#e65100]" />
              <p className="mt-3 font-display text-lg font-bold">
                🚚 S Spot Packers &amp; Movers
              </p>
              <p className="mt-1 text-xs text-slate-600">
                హౌస్ షిఫ్టింగ్ · ఫర్నిచర్ మూవింగ్ · సురక్షిత ప్యాకింగ్
              </p>
            </div>
          ) : (
            <img
              src={PACKERS_MOVERS_IMAGE}
              alt="Packers and Movers Truck"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="aspect-[4/3] w-full object-cover lg:aspect-auto lg:h-full"
            />
          )}
        </div>

        <div className="flex flex-col justify-between p-5 sm:p-7 lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#e65100]">
              <span>హౌస్ షిఫ్టింగ్</span>
              <span aria-hidden="true" className="text-orange-200">
                ·
              </span>
              <span>ఫర్నిచర్ మూవింగ్</span>
              <span aria-hidden="true" className="text-orange-200">
                ·
              </span>
              <span>లోకల్ &amp; ఔట్‌స్టేషన్</span>
              <span aria-hidden="true" className="text-orange-200">
                ·
              </span>
              <span>సురక్షిత ప్యాకింగ్</span>
            </div>

            <h3 className="mt-2 font-display text-[22px] sm:text-[26px] font-extrabold tracking-tight text-[#e65100] text-balance">
              🚚 S Spot Packers &amp; Movers
            </h3>
            <p className="mt-1.5 text-[15px] leading-relaxed text-[#555555]">
              ఇంటి మార్పు &amp; ఆఫీస్ షిఫ్టింగ్ సురక్షితంగా — అనుభవజ్ఞులైన సిబ్బందితో బబుల్-ర్యాప్ ప్యాకింగ్, లోడింగ్ మరియు అన్‌లోడింగ్ సేవలు.
            </p>

            <div className="mt-5 rounded-xl border border-[#ffe0b2] bg-[#fffaf3] p-4">
              <div className="mb-2.5 flex items-center justify-between gap-2">
                <h4 className="text-sm font-bold text-[#bf360c]">
                  షిఫ్టింగ్ రకం ఎంచుకోండి (Select Shifting Type):
                </h4>
                <a
                  href={`tel:+91${PHONE}`}
                  className="inline-flex items-center gap-1 font-mono text-xs font-bold text-[#e65100] hover:underline tabular-nums whitespace-nowrap"
                >
                  <Phone size={12} />
                  <span>హెల్ప్‌లైన్: {PHONE}</span>
                </a>
              </div>

              <div className="grid gap-2 sm:grid-cols-2">
                {PACKERS_MOVERS_TYPES.map((item) => {
                  const selected = selectedType === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setSelectedType(item)}
                      aria-pressed={selected}
                      data-testid={`packers-movers-item-${item}`}
                      className={`flex items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-left text-[13px] font-semibold transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[#e65100] text-white shadow-xs'
                          : 'border border-[#ffe0b2] bg-white text-slate-800 hover:bg-[#fff3e0]'
                      }`}
                    >
                      <span className="leading-snug">{item}</span>
                      <span
                        className={`inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-sm border transition-colors ${
                          selected
                            ? 'border-white bg-white text-[#e65100]'
                            : 'border-slate-300 bg-white text-transparent'
                        }`}
                      >
                        <Check size={11} strokeWidth={3} />
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
            {onBookOrder && (
              <button
                type="button"
                onClick={() => onBookOrder(selectedType)}
                data-testid="packers-movers-modal-btn"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#25D366] px-6 py-3.5 text-base font-bold text-white shadow-[0_4px_12px_rgba(37,211,102,0.3)] transition-colors duration-200 hover:bg-[#1ebe57] whitespace-nowrap cursor-pointer"
              >
                <MessageCircle size={18} className="shrink-0" />
                <span>📲 Book Now (బుకింగ్ ఫారమ్)</span>
                <ArrowUpRight size={17} className="shrink-0" />
              </button>
            )}

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="packers-movers-whatsapp-btn"
              className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#e65100] px-5 py-3.5 text-sm font-bold text-white shadow-sm transition-colors duration-150 hover:bg-[#bf360c] whitespace-nowrap"
            >
              <span>WhatsApp చాట్</span>
              <ArrowUpRight size={16} className="shrink-0" />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
