import {useState} from 'react';
import {ArrowUpRight, Check, Package} from 'lucide-react';
import {TELANGANA_SNACKS_IMAGE, TELANGANA_SNACKS_ITEMS, WA} from '@/src/site';

interface TelanganaSnacksCardProps {
  onBookOrder?: (selectedItems: string) => void;
}

export default function TelanganaSnacksCard({onBookOrder}: TelanganaSnacksCardProps) {
  const [selectedSnacks, setSelectedSnacks] = useState<string[]>([]);
  const [imgFailed, setImgFailed] = useState(false);

  const toggleSnack = (item: string) => {
    setSelectedSnacks((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  const baseMessage = 'నమస్కారం! నాకు తెలంగాణ పిండి వంటలు / స్నాక్స్ పార్సల్ కావాలి.';
  const fullMessage =
    selectedSnacks.length > 0
      ? `${baseMessage}\n\nకావాల్సిన పిండి వంటలు:\n${selectedSnacks.map((s) => `• ${s}`).join('\n')}`
      : baseMessage;
  const whatsappUrl = `${WA}?text=${encodeURIComponent(fullMessage)}`;

  return (
    <article
      data-testid="telangana-snacks-card"
      className="mt-8 overflow-hidden rounded-2xl border-2 border-[#ffeb3b] bg-white shadow-[0_10px_30px_rgba(0,0,0,0.08)]"
    >
      <div className="grid items-stretch lg:grid-cols-12">
        <div className="relative border-b-4 border-[#d32f2f] bg-[#fff8e1] lg:col-span-5 lg:border-b-0 lg:border-r-4 lg:border-r-[#d32f2f]">
          {imgFailed ? (
            <div className="flex aspect-[4/3] h-full min-h-[260px] w-full flex-col items-center justify-center bg-gradient-to-br from-amber-50 to-yellow-100/80 p-8 text-center text-[#b71c1c]">
              <Package size={34} className="text-[#d32f2f]" />
              <p className="mt-3 font-display text-lg font-extrabold">
                తెలంగాణ పిండి వంటలు &amp; స్నాక్స్
              </p>
              <p className="mt-1 text-xs text-[#5d4037]">
                సకినాలు · సర్వపిండి · చెక్కలు · అరిసెలు
              </p>
            </div>
          ) : (
            <img
              src={TELANGANA_SNACKS_IMAGE}
              alt="తెలంగాణ పిండి వంటలు - సకినాలు, సర్వపిండి, చెక్కలు, అరిసెలు"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="aspect-[4/3] w-full object-cover lg:aspect-auto lg:h-full"
            />
          )}
        </div>

        <div className="flex flex-col justify-between bg-[#fff8e1]/40 p-5 sm:p-7 lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#d32f2f]">
              <span>🥨 ఇంట్లో తయారుచేసిన స్వచ్ఛమైన రుచులు</span>
              <span aria-hidden="true" className="text-amber-400">
                ·
              </span>
              <span className="text-[#5d4037]">Sspart Courier తక్షణ డెలివరీ</span>
            </div>

            <h3 className="mt-2 font-display text-[22px] sm:text-[28px] font-black leading-tight tracking-tight text-[#b71c1c] text-balance">
              తెలంగాణ పిండి వంటలు &amp; సంప్రదాయ స్నాక్స్
            </h3>
            <p className="mt-2.5 text-[14px] sm:text-[16px] leading-[1.6] text-[#5d4037]">
              వేడివేడి సకినాలు, సర్వపిండి, చెక్కలు, అరిసెలు, మురుకులు మరియు నువ్వుల లడ్డు వంటి స్వచ్ఛమైన ఇంటి వంటకాలు మీ ఇంటి వద్దకే డెలివరీ చేయబడును.
            </p>

            <div className="mt-5 rounded-xl border border-amber-200 bg-white/95 p-4">
              <div className="mb-2.5 flex items-center justify-between gap-2">
                <h4 className="text-sm font-bold text-[#5d4037]">
                  లభించే పిండి వంటలు (Tap to select):
                </h4>
                {selectedSnacks.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setSelectedSnacks([])}
                    className="text-xs font-semibold text-[#d32f2f] hover:underline whitespace-nowrap cursor-pointer"
                  >
                    క్లియర్ ({selectedSnacks.length})
                  </button>
                )}
              </div>

              <ul className="grid gap-1.5 sm:grid-cols-2">
                {TELANGANA_SNACKS_ITEMS.map((item) => {
                  const selected = selectedSnacks.includes(item);
                  return (
                    <li key={item}>
                      <button
                        type="button"
                        onClick={() => toggleSnack(item)}
                        aria-pressed={selected}
                        data-testid={`telangana-snack-item-${item}`}
                        className={`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm transition-colors cursor-pointer ${
                          selected
                            ? 'bg-amber-50 font-semibold text-[#b71c1c] ring-1 ring-[#d32f2f]'
                            : 'text-[#5d4037] hover:bg-[#fff8e1]/70'
                        }`}
                      >
                        <span
                          className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border text-xs transition-colors ${
                            selected
                              ? 'border-[#d32f2f] bg-[#d32f2f] text-white'
                              : 'border-amber-300 bg-white text-transparent'
                          }`}
                        >
                          <Check size={12} strokeWidth={3} />
                        </span>
                        <span className="leading-snug">{item}</span>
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
              data-testid="telangana-snacks-whatsapp-btn"
              className="inline-flex flex-1 items-center justify-center gap-3 rounded-xl bg-[#25D366] px-5 py-3 sm:px-7 sm:py-3.5 text-[17px] sm:text-[20px] font-bold text-white shadow-[0_5px_15px_rgba(37,211,102,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1ebe57] whitespace-nowrap"
            >
              <svg
                className="h-6 w-6 sm:h-7 sm:w-7 shrink-0 fill-current"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z" />
              </svg>
              <span>WhatsApp లో ఆర్డర్ చేయండి</span>
            </a>

            {onBookOrder && (
              <button
                type="button"
                onClick={() => onBookOrder(selectedSnacks.join(', '))}
                data-testid="telangana-snacks-modal-btn"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#b71c1c] px-5 py-3 sm:py-3.5 text-sm font-bold text-white shadow-sm transition-colors duration-150 hover:bg-[#991b1b] whitespace-nowrap cursor-pointer"
              >
                <span>ఆర్డర్ ఫారమ్ (Book)</span>
                <ArrowUpRight size={17} className="shrink-0" />
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
