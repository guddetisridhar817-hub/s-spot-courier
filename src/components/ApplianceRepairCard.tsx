import {useState} from 'react';
import {ArrowUpRight, Check, MessageCircle, Wrench} from 'lucide-react';
import {APPLIANCE_REPAIR_IMAGE, APPLIANCE_REPAIR_SERVICES, WA} from '@/src/site';

interface ApplianceRepairCardProps {
  onBookOrder?: (selectedServices: string) => void;
}

export default function ApplianceRepairCard({onBookOrder}: ApplianceRepairCardProps) {
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [imgFailed, setImgFailed] = useState(false);

  const toggleService = (item: string) => {
    setSelectedServices((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  const defaultMessage =
    'నమస్కారం! నాకు ఫ్రిడ్జ్ / వాషింగ్ మెషిన్ / వాటర్ ప్యూరిఫైయర్ రిపేర్ కోసం టెక్నీషియన్ కావాలి.';
  const fullMessage =
    selectedServices.length > 0
      ? `నమస్కారం! నాకు హోమ్ అప్లయన్స్ రిపేర్ కోసం టెక్నీషియన్ కావాలి.\n\nకావాల్సిన సర్వీస్:\n${selectedServices
          .map((s) => `• ${s}`)
          .join('\n')}`
      : defaultMessage;
  const whatsappUrl = `${WA}?text=${encodeURIComponent(fullMessage)}`;

  return (
    <article
      data-testid="appliance-repair-card"
      className="mt-8 overflow-hidden rounded-2xl border border-[#e0e7ff] bg-white shadow-[0_8px_24px_rgba(0,0,0,0.08)]"
    >
      <div className="grid items-stretch lg:grid-cols-12">
        <div className="relative bg-slate-50 lg:col-span-5">
          {imgFailed ? (
            <div className="flex aspect-[4/3] h-full min-h-[260px] w-full flex-col items-center justify-center bg-gradient-to-br from-sky-50 to-indigo-100/70 p-8 text-center text-blue-950">
              <Wrench size={34} className="text-[#0369a1]" />
              <p className="mt-3 font-display text-lg font-bold">
                ఫ్రిడ్జ్, వాషింగ్ మెషిన్ &amp; వాటర్ ప్యూరిఫైయర్ టెక్నీషియన్
              </p>
              <p className="mt-1 text-xs text-[#475569]">
                తక్షణ డోర్‌స్టెప్ టెక్నీషియన్ సర్వీస్
              </p>
            </div>
          ) : (
            <img
              src={APPLIANCE_REPAIR_IMAGE}
              alt="ఫ్రిడ్జ్, వాషింగ్ మెషిన్ & వాటర్ ప్యూరిఫైయర్ టెక్నీషియన్"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="aspect-[4/3] w-full object-cover lg:aspect-auto lg:h-full"
            />
          )}
        </div>

        <div className="flex flex-col justify-between p-5 sm:p-7 lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#0369a1]">
              <span>🛠️ తక్షణ డోర్‌స్టెప్ టెక్నీషియన్ సర్వీస్</span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span className="text-[#475569]">Sspart Home Care</span>
            </div>

            <h3 className="mt-2 font-display text-[21px] sm:text-[26px] font-extrabold tracking-tight text-[#1e3a8a] text-balance">
              టెక్నీషియన్ కావాలంటే ఇప్పుడే బుక్ చేసుకోండి
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
              అనుభవజ్ఞులైన టెక్నీషియన్ల ద్వారా మీ ఇంటి వద్దే నమ్మకమైన రిపేర్ &amp; సర్వీసింగ్ అందించబడును.
            </p>

            <div className="mt-5 rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-4">
              <div className="mb-2.5 flex items-center justify-between gap-2">
                <h4 className="text-sm font-bold text-[#1e293b]">
                  రిపేర్ &amp; సర్వీస్ వివరాలు (Tap to select):
                </h4>
                {selectedServices.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setSelectedServices([])}
                    className="text-xs font-semibold text-[#0369a1] hover:underline whitespace-nowrap cursor-pointer"
                  >
                    క్లియర్ ({selectedServices.length})
                  </button>
                )}
              </div>

              <ul className="divide-y divide-dashed divide-[#cbd5e1]">
                {APPLIANCE_REPAIR_SERVICES.map((item) => {
                  const selected = selectedServices.includes(item);
                  return (
                    <li key={item} className="py-1.5 first:pt-0 last:pb-0">
                      <button
                        type="button"
                        onClick={() => toggleService(item)}
                        aria-pressed={selected}
                        data-testid={`appliance-service-item-${item}`}
                        className={`flex w-full items-center justify-between gap-3 rounded-lg px-2.5 py-2 text-left text-[15px] font-medium transition-colors cursor-pointer ${
                          selected
                            ? 'bg-sky-50 font-semibold text-[#0369a1] ring-1 ring-[#0369a1]/40'
                            : 'text-[#1e293b] hover:bg-white'
                        }`}
                      >
                        <span className="leading-snug">{item}</span>
                        <span
                          className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                            selected
                              ? 'border-[#0369a1] bg-[#0369a1] text-white'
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
              data-testid="appliance-repair-whatsapp-btn"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3.5 sm:px-5 text-[15px] sm:text-[18px] font-bold text-white shadow-[0_4px_12px_rgba(37,211,102,0.35)] transition-colors duration-200 hover:bg-[#1ebe57] whitespace-nowrap"
            >
              <MessageCircle size={18} className="shrink-0" />
              <span>📲 WhatsApp లో టెక్నీషియన్ని బుక్ చేయండి</span>
            </a>

            {onBookOrder && (
              <button
                type="button"
                onClick={() => onBookOrder(selectedServices.join(', '))}
                data-testid="appliance-repair-modal-btn"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#FF6B00] px-5 py-3.5 text-sm font-bold text-white shadow-sm transition-colors duration-150 hover:bg-orange-600 whitespace-nowrap cursor-pointer"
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
