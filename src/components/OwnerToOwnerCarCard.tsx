import {useState} from 'react';
import {ArrowUpRight, Car, Check, MessageCircle} from 'lucide-react';
import {OWNER_TO_OWNER_CAR_DEALS, OWNER_TO_OWNER_CAR_IMAGE, WA} from '@/src/site';

interface OwnerToOwnerCarCardProps {
  onBookOrder?: (selectedDeal: string) => void;
}

export default function OwnerToOwnerCarCard({onBookOrder}: OwnerToOwnerCarCardProps) {
  const [selectedDeals, setSelectedDeals] = useState<string[]>([]);
  const [imgFailed, setImgFailed] = useState(false);

  const toggleDeal = (item: string) => {
    setSelectedDeals((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  const defaultMessage =
    'నమస్కారం, నేను ఓనర్ టు ఓనర్ కార్ డీల్ గురించి మాట్లాడాలనుకుంటున్నాను.';
  const fullMessage =
    selectedDeals.length > 0
      ? `${defaultMessage}\n\nనాకు కావాల్సిన సేవ:\n${selectedDeals.map((d) => `• ${d}`).join('\n')}`
      : defaultMessage;
  const whatsappUrl = `${WA}?text=${encodeURIComponent(fullMessage)}`;

  return (
    <article
      data-testid="owner-to-owner-car-card"
      className="mt-8 overflow-hidden rounded-[15px] border border-[#e0e0e0] bg-white shadow-[0_10px_25px_rgba(0,0,0,0.08)] transition-transform duration-200 hover:-translate-y-0.5"
    >
      <div className="grid items-stretch lg:grid-cols-12">
        <div className="relative bg-slate-100 lg:col-span-5">
          {imgFailed ? (
            <div className="flex aspect-[4/3] h-full min-h-[260px] w-full flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-emerald-50 p-8 text-center text-[#333333]">
              <Car size={34} className="text-emerald-700" />
              <p className="mt-3 font-display text-lg font-bold">
                ఓనర్ టు ఓనర్ కార్ సర్వీస్
              </p>
              <p className="mt-1 text-xs text-[#666666]">
                100% పారదర్శకమైన డీల్స్ · మధ్యవర్తులు లేరు
              </p>
            </div>
          ) : (
            <img
              src={OWNER_TO_OWNER_CAR_IMAGE}
              alt="ఓనర్ టు ఓనర్ కార్ సర్వీస్"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="aspect-[4/3] w-full object-cover lg:aspect-auto lg:h-full"
            />
          )}
        </div>

        <div className="flex flex-col justify-between p-5 sm:p-7 lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-emerald-700">
              <span>🤝 51. Owner to Owner Car Deals</span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span className="text-[#555555]">నేరుగా యజమానితో డీల్</span>
            </div>

            <h3 className="mt-2 font-display text-[22px] sm:text-[26px] font-extrabold leading-snug tracking-tight text-[#333333] text-balance">
              ఓనర్ టు ఓనర్ కార్ అమ్మాలన్నా కొనాలన్నా మమ్మల్ని సంప్రదించండి!
            </h3>
            <p className="mt-2 text-[15px] leading-relaxed text-[#666666]">
              100% పారదర్శకమైన డీల్స్. నేరుగా యజమానితోనే ఒప్పందం. మధ్యవర్తులు లేరు.
            </p>

            <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50/75 p-4">
              <div className="mb-2.5 flex items-center justify-between gap-2">
                <h4 className="text-sm font-bold text-slate-800">
                  మీ డీల్ రకాన్ని ఎంచుకోండి (Tap to select):
                </h4>
                {selectedDeals.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setSelectedDeals([])}
                    className="text-xs font-semibold text-emerald-700 hover:underline whitespace-nowrap cursor-pointer"
                  >
                    క్లియర్ ({selectedDeals.length})
                  </button>
                )}
              </div>

              <ul className="divide-y divide-dashed divide-slate-300">
                {OWNER_TO_OWNER_CAR_DEALS.map((item) => {
                  const selected = selectedDeals.includes(item);
                  return (
                    <li key={item} className="py-1.5 first:pt-0 last:pb-0">
                      <button
                        type="button"
                        onClick={() => toggleDeal(item)}
                        aria-pressed={selected}
                        data-testid={`o2o-car-item-${item}`}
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
              data-testid="owner-to-owner-car-whatsapp-btn"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#25D366] px-7 py-3.5 text-base font-bold text-white shadow-[0_4px_10px_rgba(37,211,102,0.4)] transition-all duration-200 hover:bg-[#1ebe5d] hover:shadow-[0_6px_15px_rgba(37,211,102,0.5)] whitespace-nowrap"
            >
              <MessageCircle size={20} className="shrink-0" />
              <span>Book Now (సంప్రదించండి)</span>
            </a>

            {onBookOrder && (
              <button
                type="button"
                onClick={() => onBookOrder(selectedDeals.join(', '))}
                data-testid="owner-to-owner-car-modal-btn"
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-slate-900 px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-colors duration-150 hover:bg-slate-800 whitespace-nowrap cursor-pointer"
              >
                <span>వివరాలు పంపండి (Form)</span>
                <ArrowUpRight size={17} className="shrink-0" />
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
