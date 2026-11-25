import {useState} from 'react';
import {ArrowUpRight, Check, Megaphone, MessageCircle, Phone} from 'lucide-react';
import {
  AUTO_BRANDING_IMAGE_1,
  AUTO_BRANDING_IMAGE_2,
  AUTO_BRANDING_PACKAGES,
  PHONE,
  WA,
} from '@/src/site';

interface AutoBrandingCardProps {
  onBookOrder?: (selectedPackage: string) => void;
}

export default function AutoBrandingCard({onBookOrder}: AutoBrandingCardProps) {
  const [selectedPackage, setSelectedPackage] = useState<string>(
    AUTO_BRANDING_PACKAGES[1]
  );
  const [img1Failed, setImg1Failed] = useState(false);
  const [img2Failed, setImg2Failed] = useState(false);

  const whatsappMessage = [
    '🛺 *కొత్త ఆటో యాడ్స్ / బ్రాండింగ్ బుకింగ్*',
    '----------------------------------',
    `📦 *ప్యాకేజీ:* ${selectedPackage}`,
    '----------------------------------',
    'నమస్కారం, మా వ్యాపార ప్రచారం కోసం ఆటో హుడ్ / టెంటు బ్రాండింగ్ వివరాలు కావాలి.',
  ].join('\n');
  const whatsappUrl = `${WA}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <article
      data-testid="auto-branding-card"
      className="mt-8 overflow-hidden rounded-2xl border border-[#ffe082] bg-white shadow-[0_6px_24px_rgba(0,0,0,0.09)]"
    >
      <div className="grid items-stretch lg:grid-cols-12">
        <div className="grid grid-cols-2 gap-1 bg-[#ffb300] lg:col-span-5 lg:grid-cols-1 lg:grid-rows-2">
          <div className="relative overflow-hidden bg-amber-50">
            {img1Failed ? (
              <div className="flex aspect-[4/3] h-full min-h-[150px] w-full flex-col items-center justify-center bg-gradient-to-br from-amber-50 to-orange-100 p-4 text-center text-[#d35400]">
                <Megaphone size={28} className="text-[#d35400]" />
                <span className="mt-2 text-xs font-bold">Auto Branding 1</span>
              </div>
            ) : (
              <img
                src={AUTO_BRANDING_IMAGE_1}
                alt="Auto Branding 1"
                referrerPolicy="no-referrer"
                onError={() => setImg1Failed(true)}
                className="aspect-[4/3] h-full w-full object-cover lg:aspect-auto"
              />
            )}
          </div>

          <div className="relative overflow-hidden bg-amber-50">
            {img2Failed ? (
              <div className="flex aspect-[4/3] h-full min-h-[150px] w-full flex-col items-center justify-center bg-gradient-to-br from-amber-50 to-yellow-100 p-4 text-center text-[#d35400]">
                <Megaphone size={28} className="text-[#f57f17]" />
                <span className="mt-2 text-xs font-bold">Auto Branding 2</span>
              </div>
            ) : (
              <img
                src={AUTO_BRANDING_IMAGE_2}
                alt="Auto Branding 2"
                referrerPolicy="no-referrer"
                onError={() => setImg2Failed(true)}
                className="aspect-[4/3] h-full w-full object-cover lg:aspect-auto"
              />
            )}
          </div>
        </div>

        <div className="flex flex-col justify-between p-5 sm:p-7 lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#f57f17]">
              <span>హై మొబైల్ పబ్లిసిటీ</span>
              <span aria-hidden="true" className="text-amber-200">
                ·
              </span>
              <span>లోకల్ ఏరియా రీచ్</span>
              <span aria-hidden="true" className="text-amber-200">
                ·
              </span>
              <span>బెస్ట్ ప్రైసింగ్</span>
              <span aria-hidden="true" className="text-amber-200">
                ·
              </span>
              <span className="text-slate-600">S Spot Mobility</span>
            </div>

            <h3 className="mt-2 font-display text-[22px] sm:text-[26px] font-extrabold tracking-tight text-[#d35400] text-balance">
              🛺 ఆటో యాడ్స్ &amp; టెంటు బ్రాండింగ్
            </h3>
            <p className="mt-1.5 text-[15px] leading-relaxed text-[#555555]">
              మీ వ్యాపార ప్రచారం కోసం ఆటో హుడ్ / టెంటు అడ్వర్టైజింగ్ సేవలు — లోకల్ ఏరియాలలో వేలాది మందికి చేరువయ్యే మొబైల్ బ్రాండింగ్.
            </p>

            <div className="mt-5 rounded-xl border border-[#ffe082] bg-[#fffcf2] p-4">
              <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-sm font-bold text-[#9a3412]">
                  క్యాంపెయిన్ ప్యాకేజీ ఎంచుకోండి (Select Package):
                </h4>
                <a
                  href={`tel:+91${PHONE}`}
                  className="inline-flex items-center gap-1 font-mono text-xs font-bold text-[#d35400] hover:underline tabular-nums whitespace-nowrap"
                >
                  <Phone size={12} />
                  <span>అడ్వర్టైజింగ్ హెల్ప్‌లైన్: {PHONE}</span>
                </a>
              </div>

              <div className="grid gap-2 sm:grid-cols-2">
                {AUTO_BRANDING_PACKAGES.map((item) => {
                  const selected = selectedPackage === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setSelectedPackage(item)}
                      aria-pressed={selected}
                      data-testid={`auto-branding-item-${item}`}
                      className={`flex items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-left text-[13px] font-semibold transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[#d35400] text-white shadow-xs'
                          : 'border border-[#ffe082] bg-white text-slate-800 hover:bg-[#fff8e1]'
                      }`}
                    >
                      <span className="leading-snug">{item}</span>
                      <span
                        className={`inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-sm border transition-colors ${
                          selected
                            ? 'border-white bg-white text-[#d35400]'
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
                onClick={() => onBookOrder(selectedPackage)}
                data-testid="auto-branding-modal-btn"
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
              data-testid="auto-branding-whatsapp-btn"
              className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#f57f17] px-5 py-3.5 text-sm font-bold text-white shadow-sm transition-colors duration-150 hover:bg-[#e65100] whitespace-nowrap"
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
