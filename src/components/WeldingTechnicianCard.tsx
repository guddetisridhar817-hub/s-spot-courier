import {useState} from 'react';
import {ArrowUpRight, Check, Flame, MessageCircle} from 'lucide-react';
import {WA, WELDING_TECHNICIAN_IMAGE, WELDING_TECHNICIAN_SERVICES} from '@/src/site';

interface WeldingTechnicianCardProps {
  onBookOrder?: (selectedServices: string) => void;
}

export default function WeldingTechnicianCard({onBookOrder}: WeldingTechnicianCardProps) {
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [imgFailed, setImgFailed] = useState(false);

  const toggleService = (item: string) => {
    setSelectedServices((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  const defaultMessage = 'నమస్కారం! నాకు వెల్డింగ్ టెక్నీషియన్ సర్వీస్ కావాలి.';
  const fullMessage =
    selectedServices.length > 0
      ? `${defaultMessage}\n\nకావాల్సిన వెల్డింగ్ పని:\n${selectedServices
          .map((s) => `• ${s}`)
          .join('\n')}`
      : defaultMessage;
  const whatsappUrl = `${WA}?text=${encodeURIComponent(fullMessage)}`;

  return (
    <article
      data-testid="welding-technician-card"
      className="mt-8 overflow-hidden rounded-2xl border border-[#fed7aa] bg-white shadow-[0_8px_24px_rgba(0,0,0,0.08)]"
    >
      <div className="grid items-stretch lg:grid-cols-12">
        <div className="relative bg-[#fff7ed] lg:col-span-5">
          {imgFailed ? (
            <div className="flex aspect-[4/3] h-full min-h-[260px] w-full flex-col items-center justify-center bg-gradient-to-br from-orange-50 to-amber-100/70 p-8 text-center text-[#7c2d12]">
              <Flame size={34} className="text-[#c2410c]" />
              <p className="mt-3 font-display text-lg font-bold">
                వెల్డింగ్ టెక్నీషియన్ సర్వీసెస్
              </p>
              <p className="mt-1 text-xs text-[#4b5563]">
                గేట్లు, గ్రిల్స్ &amp; ఇంటి వద్దే మెటల్ ఫ్యాబ్రికేషన్ రిపేర్లు
              </p>
            </div>
          ) : (
            <img
              src={WELDING_TECHNICIAN_IMAGE}
              alt="వెల్డింగ్ టెక్నీషియన్ సర్వీసెస్"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="aspect-[4/3] w-full object-cover lg:aspect-auto lg:h-full"
            />
          )}
        </div>

        <div className="flex flex-col justify-between p-5 sm:p-7 lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#c2410c]">
              <span>🔥 నిపుణులైన వెల్డింగ్ సర్వీస్</span>
              <span aria-hidden="true" className="text-orange-200">
                ·
              </span>
              <span className="text-[#4b5563]">Sspart Home Care</span>
            </div>

            <h3 className="mt-2 font-display text-[21px] sm:text-[26px] font-extrabold tracking-tight text-[#7c2d12] text-balance">
              వెల్డింగ్ టెక్నీషియన్ కావాలంటే ఇప్పుడే బుక్ చేసుకోండి
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#4b5563]">
              అనుభవజ్ఞులైన టెక్నీషియన్ల ద్వారా అన్ని రకాల వెల్డింగ్ మరియు మెటల్ రిపేర్ పనులు నమ్మకంగా చేయబడును.
            </p>

            <div className="mt-5 rounded-xl border border-[#ffedd5] bg-[#fff7ed] p-4">
              <div className="mb-2.5 flex items-center justify-between gap-2">
                <h4 className="text-sm font-bold text-[#9a3412]">
                  వెల్డింగ్ &amp; ఫ్యాబ్రికేషన్ సేవలు (Tap to select):
                </h4>
                {selectedServices.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setSelectedServices([])}
                    className="text-xs font-semibold text-[#c2410c] hover:underline whitespace-nowrap cursor-pointer"
                  >
                    క్లియర్ ({selectedServices.length})
                  </button>
                )}
              </div>

              <ul className="divide-y divide-dashed divide-[#fed7aa]">
                {WELDING_TECHNICIAN_SERVICES.map((item) => {
                  const selected = selectedServices.includes(item);
                  return (
                    <li key={item} className="py-1.5 first:pt-0 last:pb-0">
                      <button
                        type="button"
                        onClick={() => toggleService(item)}
                        aria-pressed={selected}
                        data-testid={`welding-service-item-${item}`}
                        className={`flex w-full items-center justify-between gap-3 rounded-lg px-2.5 py-2 text-left text-[15px] font-medium transition-colors cursor-pointer ${
                          selected
                            ? 'bg-white font-semibold text-[#c2410c] ring-1 ring-[#c2410c]/40'
                            : 'text-[#9a3412] hover:bg-white/75'
                        }`}
                      >
                        <span className="leading-snug">{item}</span>
                        <span
                          className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                            selected
                              ? 'border-[#c2410c] bg-[#c2410c] text-white'
                              : 'border-[#fed7aa] bg-white text-transparent'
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
              data-testid="welding-technician-whatsapp-btn"
              className="inline-flex flex-1 items-center justify-center gap-2.5 rounded-xl bg-[#25D366] px-5 py-3.5 text-[17px] sm:text-[18px] font-bold text-white shadow-[0_4px_12px_rgba(37,211,102,0.35)] transition-colors duration-200 hover:bg-[#1ebe57] whitespace-nowrap"
            >
              <MessageCircle size={18} className="shrink-0" />
              <span>📲 WhatsApp లో బుక్ చేయండి</span>
            </a>

            {onBookOrder && (
              <button
                type="button"
                onClick={() => onBookOrder(selectedServices.join(', '))}
                data-testid="welding-technician-modal-btn"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#c2410c] px-5 py-3.5 text-sm font-bold text-white shadow-sm transition-colors duration-150 hover:bg-[#9a3412] whitespace-nowrap cursor-pointer"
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
