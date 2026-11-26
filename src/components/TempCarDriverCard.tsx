import {useState} from 'react';
import {ArrowUpRight, Car, Check, MessageCircle} from 'lucide-react';
import {TEMP_CAR_DRIVER_IMAGE, TEMP_CAR_DRIVER_SERVICES, WA} from '@/src/site';

interface TempCarDriverCardProps {
  onBookOrder?: (selectedServices: string) => void;
}

export default function TempCarDriverCard({onBookOrder}: TempCarDriverCardProps) {
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [imgFailed, setImgFailed] = useState(false);

  const toggleService = (item: string) => {
    setSelectedServices((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  const defaultMessage = 'నమస్కారం, నాకు టెంపరరీ కార్ డ్రైవర్ సర్వీస్ కావాలి. వివరాలు తెలపగలరు.';
  const fullMessage =
    selectedServices.length > 0
      ? `${defaultMessage}\n\nకావాల్సిన డ్రైవర్ సర్వీస్:\n${selectedServices
          .map((s) => `• ${s}`)
          .join('\n')}`
      : defaultMessage;
  const whatsappUrl = `${WA}?text=${encodeURIComponent(fullMessage)}`;

  return (
    <article
      data-testid="temp-car-driver-card"
      className="mt-8 overflow-hidden rounded-[14px] border border-[#e0e0e0] bg-white shadow-[0_6px_18px_rgba(0,0,0,0.1)]"
    >
      <div className="grid items-stretch lg:grid-cols-12">
        <div className="relative bg-slate-100 lg:col-span-5">
          {imgFailed ? (
            <div className="flex aspect-[4/3] h-full min-h-[260px] w-full flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-emerald-50 p-8 text-center text-[#1a1a1a]">
              <Car size={34} className="text-emerald-700" />
              <p className="mt-3 font-display text-lg font-bold">
                టెంపరరీ కార్ డ్రైవర్ సర్వీస్ ఇవ్వబడును
              </p>
              <p className="mt-1 text-xs text-[#555555]">
                లోకల్ &amp; అవుట్‌స్టేషన్ ప్రయాణాలకు అనుభవజ్ఞులైన కార్ డ్రైవర్లు
              </p>
            </div>
          ) : (
            <img
              src={TEMP_CAR_DRIVER_IMAGE}
              alt="టెంపరరీ కార్ డ్రైవర్ సర్వీస్"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="aspect-[4/3] w-full object-cover lg:aspect-auto lg:h-full"
            />
          )}
        </div>

        <div className="flex flex-col justify-between p-5 sm:p-7 lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-emerald-700">
              <span>🚘 49. Temporary Car Driver Service</span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span className="text-[#555555]">గంటలవారీ / రోజువారీ</span>
            </div>

            <h3 className="mt-2 font-display text-[22px] sm:text-[26px] font-extrabold tracking-tight text-[#1a1a1a] text-balance">
              టెంపరరీ కార్ డ్రైవర్ సర్వీస్ ఇవ్వబడును
            </h3>
            <p className="mt-2 text-[15px] leading-relaxed text-[#555555]">
              లోకల్ మరియు అవుట్స్టేషన్ ప్రయాణాలకు అనుభవజ్ఞులైన, నమ్మకమైన కార్ డ్రైవర్లు గంటలవారీగా లేదా రోజువారీగా అందుబాటులో కలరు.
            </p>

            <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50/75 p-4">
              <div className="mb-2.5 flex items-center justify-between gap-2">
                <h4 className="text-sm font-bold text-slate-800">
                  డ్రైవర్ ట్రిప్ రకం ఎంచుకోండి (Tap to select):
                </h4>
                {selectedServices.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setSelectedServices([])}
                    className="text-xs font-semibold text-emerald-700 hover:underline whitespace-nowrap cursor-pointer"
                  >
                    క్లియర్ ({selectedServices.length})
                  </button>
                )}
              </div>

              <ul className="divide-y divide-dashed divide-slate-300">
                {TEMP_CAR_DRIVER_SERVICES.map((item) => {
                  const selected = selectedServices.includes(item);
                  return (
                    <li key={item} className="py-1.5 first:pt-0 last:pb-0">
                      <button
                        type="button"
                        onClick={() => toggleService(item)}
                        aria-pressed={selected}
                        data-testid={`temp-driver-item-${item}`}
                        className={`flex w-full items-center justify-between gap-3 rounded-lg px-2.5 py-2 text-left text-[15px] font-medium transition-colors cursor-pointer ${
                          selected
                            ? 'bg-white font-semibold text-emerald-800 ring-1 ring-emerald-600/40'
                            : 'text-slate-800 hover:bg-white'
                        }`}
                      >
                        <span className="leading-snug">{item}</span>
                        <span
                          className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                            selected
                              ? 'border-emerald-700 bg-emerald-700 text-white'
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
              data-testid="temp-car-driver-whatsapp-btn"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#25D366] px-7 py-3.5 text-base font-bold text-white shadow-[0_4px_12px_rgba(37,211,102,0.3)] transition-colors duration-200 hover:bg-[#1ebc57] whitespace-nowrap"
            >
              <MessageCircle size={20} className="shrink-0" />
              <span>Book Now</span>
            </a>

            {onBookOrder && (
              <button
                type="button"
                onClick={() => onBookOrder(selectedServices.join(', '))}
                data-testid="temp-car-driver-modal-btn"
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-slate-900 px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-colors duration-150 hover:bg-slate-800 whitespace-nowrap cursor-pointer"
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
