import {useState} from 'react';
import {ArrowUpRight, Check, MessageCircle, UtensilsCrossed} from 'lucide-react';
import {MODATI_MUDDA_IMAGE, MODATI_MUDDA_MENU, WA} from '@/src/site';

interface ModatiMuddaCardProps {
  onBookOrder?: (selectedItems: string) => void;
}

export default function ModatiMuddaCard({onBookOrder}: ModatiMuddaCardProps) {
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [imgFailed, setImgFailed] = useState(false);

  const toggleItem = (item: string) => {
    setSelectedItems((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  const baseMessage = "నమస్కారం! నాకు 'మొదటి ముద్ద' నుండి పార్సల్ కావాలి.";
  const fullMessage =
    selectedItems.length > 0
      ? `${baseMessage}\n\nఎంచుకున్న పదార్థాలు:\n${selectedItems.map((i) => `• ${i}`).join('\n')}`
      : baseMessage;
  const whatsappUrl = `${WA}?text=${encodeURIComponent(fullMessage)}`;

  return (
    <article
      data-testid="modati-mudda-card"
      className="mt-8 overflow-hidden rounded-2xl border border-amber-200/90 bg-white shadow-sm"
    >
      <div className="grid items-stretch lg:grid-cols-12">
        <div className="relative bg-amber-50/40 lg:col-span-5">
          {imgFailed ? (
            <div className="flex aspect-[4/3] h-full min-h-[260px] w-full flex-col items-center justify-center bg-gradient-to-br from-amber-50 to-orange-100/70 p-8 text-center text-amber-950">
              <UtensilsCrossed size={34} className="text-[#FF6B00]" />
              <p className="mt-3 font-display text-lg font-bold">
                మొదటి ముద్ద - చిరుధాన్యాల పలహారశాల
              </p>
              <p className="mt-1 text-xs text-amber-800">
                వేడి జొన్న రొట్టెలు · రాగి ఇడ్లీ · మిల్లెట్ దోశెలు
              </p>
            </div>
          ) : (
            <img
              src={MODATI_MUDDA_IMAGE}
              alt="మొదటి ముద్ద - చిరుధాన్యాల పలహారశాల"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="aspect-[4/3] w-full object-cover lg:aspect-auto lg:h-full"
            />
          )}
        </div>

        <div className="flex flex-col justify-between p-5 sm:p-7 lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-orange-700">
              <span>🛵 Sspart Courier ద్వారా డెలివరీ</span>
              <span aria-hidden="true" className="text-amber-300">
                ·
              </span>
              <span className="text-amber-900/70">చిరుధాన్యాలతో సంప్రదాయ పలహారశాల</span>
            </div>

            <h3 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-amber-950 text-balance sm:text-[26px]">
              మొదటి ముద్ద నుండి పార్సల్ తెచ్చి ఇవ్వబడును
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              ఆరోగ్యకరమైన సంప్రదాయ చిరుధాన్యాల టిఫిన్లు మరియు పలహారాలు నేరుగా మీ ఇంటి వద్దకే. కావాల్సిన పదార్థాలను ట్యాప్ చేసి పార్సల్ బుక్ చేయండి.
            </p>

            <div className="mt-5 rounded-xl bg-amber-50/70 p-4 border border-amber-100">
              <div className="mb-2.5 flex items-center justify-between gap-2">
                <h4 className="text-sm font-bold text-amber-950">లభించే పదార్థాలు (Tap to select):</h4>
                {selectedItems.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setSelectedItems([])}
                    className="text-xs font-semibold text-orange-700 hover:underline whitespace-nowrap cursor-pointer"
                  >
                    క్లియర్ ({selectedItems.length})
                  </button>
                )}
              </div>

              <ul className="grid gap-1.5 sm:grid-cols-2">
                {MODATI_MUDDA_MENU.map((item) => {
                  const selected = selectedItems.includes(item);
                  return (
                    <li key={item}>
                      <button
                        type="button"
                        onClick={() => toggleItem(item)}
                        aria-pressed={selected}
                        data-testid={`modati-mudda-item-${item}`}
                        className={`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm transition-colors cursor-pointer ${
                          selected
                            ? 'bg-white font-semibold text-amber-950 ring-1 ring-amber-400 shadow-2xs'
                            : 'text-slate-800 hover:bg-white/70'
                        }`}
                      >
                        <span
                          className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border text-xs transition-colors ${
                            selected
                              ? 'border-emerald-600 bg-emerald-600 text-white'
                              : 'border-amber-300 bg-white text-emerald-600'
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
              data-testid="modati-mudda-whatsapp-btn"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3.5 text-sm sm:text-base font-bold text-white shadow-sm transition-colors duration-150 hover:bg-[#1ebe57] whitespace-nowrap"
            >
              <MessageCircle size={18} className="shrink-0" />
              <span>📲 WhatsApp లో పార్సల్ బుక్ చేయండి</span>
            </a>

            {onBookOrder && (
              <button
                type="button"
                onClick={() => onBookOrder(selectedItems.join(', '))}
                data-testid="modati-mudda-modal-btn"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#FF6B00] px-5 py-3.5 text-sm font-bold text-white shadow-sm transition-colors duration-150 hover:bg-orange-600 whitespace-nowrap cursor-pointer"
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
