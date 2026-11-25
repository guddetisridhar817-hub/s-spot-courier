import {useState} from 'react';
import {ArrowUpRight, Check, Droplets, MessageCircle} from 'lucide-react';
import {PLUMBER_SERVICES, PLUMBER_SERVICE_IMAGE, WA} from '@/src/site';

interface PlumberServiceCardProps {
  onBookOrder?: (selectedServices: string) => void;
}

export default function PlumberServiceCard({onBookOrder}: PlumberServiceCardProps) {
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [imgFailed, setImgFailed] = useState(false);

  const toggleService = (item: string) => {
    setSelectedServices((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  const defaultMessage = 'నమస్కారం! నాకు ప్లంబర్ సర్వీస్ కావాలి.';
  const fullMessage =
    selectedServices.length > 0
      ? `${defaultMessage}\n\nకావాల్సిన ప్లంబింగ్ పని:\n${selectedServices
          .map((s) => `• ${s}`)
          .join('\n')}`
      : defaultMessage;
  const whatsappUrl = `${WA}?text=${encodeURIComponent(fullMessage)}`;

  return (
    <article
      data-testid="plumber-service-card"
      className="mt-8 overflow-hidden rounded-2xl border border-[#ccfbf1] bg-white shadow-[0_8px_24px_rgba(0,0,0,0.08)]"
    >
      <div className="grid items-stretch lg:grid-cols-12">
        <div className="relative bg-[#f0fdfa] lg:col-span-5">
          {imgFailed ? (
            <div className="flex aspect-[4/3] h-full min-h-[260px] w-full flex-col items-center justify-center bg-gradient-to-br from-teal-50 to-emerald-100/70 p-8 text-center text-[#115e59]">
              <Droplets size={34} className="text-[#0f766e]" />
              <p className="mt-3 font-display text-lg font-bold">
                ప్లంబర్ &amp; పైప్ రిపేర్ సర్వీసెస్
              </p>
              <p className="mt-1 text-xs text-[#4b5563]">
                ట్యాప్స్ &amp; పైప్ లీకేజీలు · బాత్రూమ్ &amp; సింక్ ఫిట్టింగ్స్
              </p>
            </div>
          ) : (
            <img
              src={PLUMBER_SERVICE_IMAGE}
              alt="ప్లంబర్ & పైప్ రిపేర్ సర్వీసెస్"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="aspect-[4/3] w-full object-cover lg:aspect-auto lg:h-full"
            />
          )}
        </div>

        <div className="flex flex-col justify-between p-5 sm:p-7 lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#0f766e]">
              <span>🔧 తక్షణ ప్లంబింగ్ &amp; పైప్ రిపేర్ సర్వీస్</span>
              <span aria-hidden="true" className="text-teal-200">
                ·
              </span>
              <span className="text-[#4b5563]">Sspart Home Care</span>
            </div>

            <h3 className="mt-2 font-display text-[21px] sm:text-[26px] font-extrabold tracking-tight text-[#115e59] text-balance">
              ప్లంబర్ కావాలంటే ఇప్పుడే బుక్ చేసుకోండి
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#4b5563]">
              అనుభవజ్ఞులైన ప్లంబర్ల ద్వారా మీ ఇంటి వద్దే అన్ని రకాల పైప్ లీకేజీలు మరియు ఫిట్టింగ్ పనులు చేయబడును.
            </p>

            <div className="mt-5 rounded-xl border border-[#99f6e4] bg-[#f0fdfa] p-4">
              <div className="mb-2.5 flex items-center justify-between gap-2">
                <h4 className="text-sm font-bold text-[#134e4a]">
                  ప్లంబింగ్ &amp; రిపేర్ సేవలు (Tap to select):
                </h4>
                {selectedServices.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setSelectedServices([])}
                    className="text-xs font-semibold text-[#0f766e] hover:underline whitespace-nowrap cursor-pointer"
                  >
                    క్లియర్ ({selectedServices.length})
                  </button>
                )}
              </div>

              <ul className="divide-y divide-dashed divide-[#5eead4]">
                {PLUMBER_SERVICES.map((item) => {
                  const selected = selectedServices.includes(item);
                  return (
                    <li key={item} className="py-1.5 first:pt-0 last:pb-0">
                      <button
                        type="button"
                        onClick={() => toggleService(item)}
                        aria-pressed={selected}
                        data-testid={`plumber-service-item-${item}`}
                        className={`flex w-full items-center justify-between gap-3 rounded-lg px-2.5 py-2 text-left text-[15px] font-medium transition-colors cursor-pointer ${
                          selected
                            ? 'bg-white font-semibold text-[#0f766e] ring-1 ring-[#0f766e]/40'
                            : 'text-[#134e4a] hover:bg-white/75'
                        }`}
                      >
                        <span className="leading-snug">{item}</span>
                        <span
                          className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                            selected
                              ? 'border-[#0f766e] bg-[#0f766e] text-white'
                              : 'border-[#5eead4] bg-white text-transparent'
                          }`}
                        >
                          <Check size={12} strokeWidth={3} />
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="plumber-service-whatsapp-btn"
              className="inline-flex flex-1 items-center justify-center gap-2.5 rounded-xl bg-[#25D366] px-5 py-3.5 text-[17px] sm:text-[18px] font-bold text-white shadow-[0_4px_12px_rgba(37,211,102,0.35)] transition-colors duration-200 hover:bg-[#1ebe57] whitespace-nowrap"
            >
              <MessageCircle size={18} className="shrink-0" />
              <span>📲 WhatsApp లో బుక్ చేయండి</span>
            </a>

            {onBookOrder && (
              <button
                type="button"
                onClick={() => onBookOrder(selectedServices.join(', '))}
                data-testid="plumber-service-modal-btn"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0f766e] px-5 py-3.5 text-sm font-bold text-white shadow-sm transition-colors duration-150 hover:bg-[#115e59] whitespace-nowrap cursor-pointer"
              >
                <span>బుకింగ్ ఫారమ్ (Book)</span>
                <ArrowUpRight size={17} className="shrink-0" />
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
