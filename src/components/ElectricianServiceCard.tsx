import {useState} from 'react';
import {ArrowUpRight, Check, MessageCircle, Zap} from 'lucide-react';
import {ELECTRICIAN_SERVICES, ELECTRICIAN_SERVICE_IMAGE, WA} from '@/src/site';

interface ElectricianServiceCardProps {
  onBookOrder?: (selectedServices: string) => void;
}

export default function ElectricianServiceCard({onBookOrder}: ElectricianServiceCardProps) {
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [imgFailed, setImgFailed] = useState(false);

  const toggleService = (item: string) => {
    setSelectedServices((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  const defaultMessage =
    'నమస్కారం! నాకు హౌస్ వైరింగ్ / ఎలక్ట్రీషియన్ సర్వీస్ కావాలి.';
  const fullMessage =
    selectedServices.length > 0
      ? `${defaultMessage}\n\nకావాల్సిన ఎలక్ట్రికల్ పని:\n${selectedServices
          .map((s) => `• ${s}`)
          .join('\n')}`
      : defaultMessage;
  const whatsappUrl = `${WA}?text=${encodeURIComponent(fullMessage)}`;

  return (
    <article
      data-testid="electrician-service-card"
      className="mt-8 overflow-hidden rounded-2xl border border-[#fef08a] bg-white shadow-[0_8px_24px_rgba(0,0,0,0.08)]"
    >
      <div className="grid items-stretch lg:grid-cols-12">
        <div className="relative bg-[#fefce8] lg:col-span-5">
          {imgFailed ? (
            <div className="flex aspect-[4/3] h-full min-h-[260px] w-full flex-col items-center justify-center bg-gradient-to-br from-yellow-50 to-amber-100/70 p-8 text-center text-[#1e3a8a]">
              <Zap size={34} className="text-[#a16207]" />
              <p className="mt-3 font-display text-lg font-bold">
                హౌస్ వైరింగ్ &amp; ఎలక్ట్రీషియన్ సర్వీసెస్
              </p>
              <p className="mt-1 text-xs text-[#4b5563]">
                వైరింగ్ · స్విచ్ బోర్డులు, ఫ్యాన్లు · ఇన్వర్టర్ &amp; MCB రిపేర్లు
              </p>
            </div>
          ) : (
            <img
              src={ELECTRICIAN_SERVICE_IMAGE}
              alt="హౌస్ వైరింగ్ & ఎలక్ట్రీషియన్ సర్వీసెస్"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="aspect-[4/3] w-full object-cover lg:aspect-auto lg:h-full"
            />
          )}
        </div>

        <div className="flex flex-col justify-between p-5 sm:p-7 lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#a16207]">
              <span>⚡ తక్షణ హౌస్ వైరింగ్ &amp; ఎలక్ట్రికల్ సర్వీస్</span>
              <span aria-hidden="true" className="text-yellow-300">
                ·
              </span>
              <span className="text-[#4b5563]">Sspart Home Care</span>
            </div>

            <h3 className="mt-2 font-display text-[21px] sm:text-[26px] font-extrabold tracking-tight text-[#1e3a8a] text-balance">
              ఎలక్ట్రీషియన్ కావాలంటే ఇప్పుడే బుక్ చేసుకోండి
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#4b5563]">
              అనుభవజ్ఞులైన ఎలక్ట్రీషియన్ల ద్వారా మీ ఇంటి వద్దే అన్ని రకాల వైరింగ్ మరియు ఎలక్ట్రికల్ రిపేర్ పనులు సురక్షితంగా చేయబడును.
            </p>

            <div className="mt-5 rounded-xl border border-[#fef08a] bg-[#fefce8] p-4">
              <div className="mb-2.5 flex items-center justify-between gap-2">
                <h4 className="text-sm font-bold text-[#713f12]">
                  ఎలక్ట్రికల్ &amp; వైరింగ్ సేవలు (Tap to select):
                </h4>
                {selectedServices.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setSelectedServices([])}
                    className="text-xs font-semibold text-[#a16207] hover:underline whitespace-nowrap cursor-pointer"
                  >
                    క్లియర్ ({selectedServices.length})
                  </button>
                )}
              </div>

              <ul className="divide-y divide-dashed divide-[#fde047]">
                {ELECTRICIAN_SERVICES.map((item) => {
                  const selected = selectedServices.includes(item);
                  return (
                    <li key={item} className="py-1.5 first:pt-0 last:pb-0">
                      <button
                        type="button"
                        onClick={() => toggleService(item)}
                        aria-pressed={selected}
                        data-testid={`electrician-service-item-${item}`}
                        className={`flex w-full items-center justify-between gap-3 rounded-lg px-2.5 py-2 text-left text-[15px] font-medium transition-colors cursor-pointer ${
                          selected
                            ? 'bg-white font-semibold text-[#1e3a8a] ring-1 ring-[#a16207]/40'
                            : 'text-[#713f12] hover:bg-white/80'
                        }`}
                      >
                        <span className="leading-snug">{item}</span>
                        <span
                          className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                            selected
                              ? 'border-[#a16207] bg-[#a16207] text-white'
                              : 'border-[#fde047] bg-white text-transparent'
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
              data-testid="electrician-service-whatsapp-btn"
              className="inline-flex flex-1 items-center justify-center gap-2.5 rounded-xl bg-[#25D366] px-5 py-3.5 text-[17px] sm:text-[18px] font-bold text-white shadow-[0_4px_12px_rgba(37,211,102,0.35)] transition-colors duration-200 hover:bg-[#1ebe57] whitespace-nowrap"
            >
              <MessageCircle size={18} className="shrink-0" />
              <span>📲 WhatsApp లో బుక్ చేయండి</span>
            </a>

            {onBookOrder && (
              <button
                type="button"
                onClick={() => onBookOrder(selectedServices.join(', '))}
                data-testid="electrician-service-modal-btn"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#1e3a8a] px-5 py-3.5 text-sm font-bold text-white shadow-sm transition-colors duration-150 hover:bg-[#1e40af] whitespace-nowrap cursor-pointer"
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
