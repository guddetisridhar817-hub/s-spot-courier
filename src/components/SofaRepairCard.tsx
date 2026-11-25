import {useState} from 'react';
import {Armchair, ArrowUpRight, Check, MessageCircle} from 'lucide-react';
import {SOFA_REPAIR_IMAGE, SOFA_REPAIR_SERVICES, WA} from '@/src/site';

interface SofaRepairCardProps {
  onBookOrder?: (selectedServices: string) => void;
}

export default function SofaRepairCard({onBookOrder}: SofaRepairCardProps) {
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [imgFailed, setImgFailed] = useState(false);

  const toggleService = (item: string) => {
    setSelectedServices((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  const defaultMessage = 'నమస్కారం, నాకు సోఫా రిపేర్ సర్వీస్ కావాలి.';
  const fullMessage =
    selectedServices.length > 0
      ? `${defaultMessage}\n\nకావాల్సిన సోఫా / కుషన్ పని:\n${selectedServices
          .map((s) => `• ${s}`)
          .join('\n')}`
      : defaultMessage;
  const whatsappUrl = `${WA}?text=${encodeURIComponent(fullMessage)}`;

  return (
    <article
      data-testid="sofa-repair-card"
      className="mt-8 overflow-hidden rounded-2xl border border-[#e0e0e0] bg-white shadow-[0_4px_12px_rgba(0,0,0,0.08)]"
    >
      <div className="grid items-stretch lg:grid-cols-12">
        <div className="relative bg-slate-100 lg:col-span-5">
          {imgFailed ? (
            <div className="flex aspect-[4/3] h-full min-h-[260px] w-full flex-col items-center justify-center bg-gradient-to-br from-slate-50 to-stone-100 p-8 text-center text-[#222222]">
              <Armchair size={34} className="text-indigo-700" />
              <p className="mt-3 font-display text-lg font-bold">
                ప్రొఫెషనల్ సోఫా రిపేర్ టెక్నీషియన్
              </p>
              <p className="mt-1 text-xs text-[#555555]">
                సోఫాలు · కుషన్ వర్క్ &amp; ఫర్నిచర్ రిపేర్ సేవలు
              </p>
            </div>
          ) : (
            <img
              src={SOFA_REPAIR_IMAGE}
              alt="ప్రొఫెషనల్ సోఫా రిపేర్ టెక్నీషియన్"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="aspect-[4/3] w-full object-cover lg:aspect-auto lg:h-full"
            />
          )}
        </div>

        <div className="flex flex-col justify-between p-5 sm:p-7 lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-indigo-700">
              <span>🛋️ ప్రొఫెషనల్ సోఫా రిపేర్ టెక్నీషియన్</span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span className="text-[#555555]">Sspart Home Care</span>
            </div>

            <h3 className="mt-2 font-display text-[22px] sm:text-[26px] font-extrabold tracking-tight text-[#222222] text-balance">
              సోఫా రిపేర్ &amp; కుషన్ సర్వీసెస్
            </h3>
            <p className="mt-1.5 text-[15px] leading-relaxed text-[#555555]">
              అన్ని రకాల సోఫాలు, కుషన్ వర్క్ మరియు ఫర్నిచర్ రిపేర్ సేవల కోసం ఇప్పుడే బుక్ చేసుకోండి.
            </p>

            <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50/75 p-4">
              <div className="mb-2.5 flex items-center justify-between gap-2">
                <h4 className="text-sm font-bold text-slate-800">
                  సోఫా &amp; కుషన్ సేవలు (Tap to select):
                </h4>
                {selectedServices.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setSelectedServices([])}
                    className="text-xs font-semibold text-indigo-700 hover:underline whitespace-nowrap cursor-pointer"
                  >
                    క్లియర్ ({selectedServices.length})
                  </button>
                )}
              </div>

              <ul className="divide-y divide-dashed divide-slate-300">
                {SOFA_REPAIR_SERVICES.map((item) => {
                  const selected = selectedServices.includes(item);
                  return (
                    <li key={item} className="py-1.5 first:pt-0 last:pb-0">
                      <button
                        type="button"
                        onClick={() => toggleService(item)}
                        aria-pressed={selected}
                        data-testid={`sofa-repair-item-${item}`}
                        className={`flex w-full items-center justify-between gap-3 rounded-lg px-2.5 py-2 text-left text-[15px] font-medium transition-colors cursor-pointer ${
                          selected
                            ? 'bg-white font-semibold text-indigo-800 ring-1 ring-indigo-600/40'
                            : 'text-slate-800 hover:bg-white'
                        }`}
                      >
                        <span className="leading-snug">{item}</span>
                        <span
                          className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                            selected
                              ? 'border-indigo-700 bg-indigo-700 text-white'
                              : 'border-slate-300 bg-white text-transparent'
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
              data-testid="sofa-repair-whatsapp-btn"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#25D366] px-6 py-3.5 text-base font-bold text-white shadow-sm transition-colors duration-200 hover:bg-[#1ebe57] whitespace-nowrap"
            >
              <MessageCircle size={18} className="shrink-0" />
              <span>📱 WhatsApp లో బుక్ చేసుకోండి</span>
            </a>

            {onBookOrder && (
              <button
                type="button"
                onClick={() => onBookOrder(selectedServices.join(', '))}
                data-testid="sofa-repair-modal-btn"
                className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-slate-900 px-5 py-3.5 text-sm font-bold text-white shadow-sm transition-colors duration-150 hover:bg-slate-800 whitespace-nowrap cursor-pointer"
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
