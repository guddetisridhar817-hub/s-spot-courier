import {useState} from 'react';
import {ArrowUpRight, Check, UtensilsCrossed} from 'lucide-react';
import {SPECIAL_FOOD_MENU_ITEMS, WA} from '@/src/site';

interface SpecialFoodMenuCardProps {
  onBookOrder?: (selectedItems: string) => void;
}

function FoodItemImage({src, alt}: {src: string; alt: string}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="flex aspect-[4/3] w-full flex-col items-center justify-center bg-gradient-to-br from-orange-50 to-amber-50 p-4 text-center text-slate-600">
        <UtensilsCrossed size={28} className="text-[#FF6B00]" />
        <span className="mt-2 text-xs font-semibold text-slate-700">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
    />
  );
}

export default function SpecialFoodMenuCard({onBookOrder}: SpecialFoodMenuCardProps) {
  const [selectedItems, setSelectedItems] = useState<string[]>([]);

  const toggleItem = (name: string) => {
    setSelectedItems((prev) =>
      prev.includes(name) ? prev.filter((item) => item !== name) : [...prev, name]
    );
  };

  const comboMessage =
    selectedItems.length > 0
      ? `నమస్కారం, నాకు ${selectedItems.join(', ')} కావాలి, ఆర్డర్ చేయండి.`
      : 'నమస్కారం, నాకు మా ప్రత్యేక రుచులు (Burger / Pizza / Sandwich) ఆర్డర్ చేయాలి.';

  return (
    <section
      data-testid="special-food-menu-card"
      aria-labelledby="special-food-menu-heading"
      className="mt-8 rounded-2xl border border-[#e0e0e0] bg-white p-5 sm:p-7 shadow-[0_4px_15px_rgba(0,0,0,0.08)]"
    >
      <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-5 sm:flex-row sm:items-end">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#FF6B00]">
            <span>🍔 పిజ్జా, బర్గర్ &amp; శాండ్‌విచ్ మెనూ</span>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <span className="text-slate-600">Sspart Express డెలివరీ</span>
          </div>
          <h3
            id="special-food-menu-heading"
            className="mt-1.5 font-display text-2xl sm:text-[26px] font-black tracking-tight text-[#333333]"
          >
            మా ప్రత్యేక రుచులు - ఆర్డర్ చేయండి
          </h3>
          <p className="mt-1 text-sm text-slate-600">
            మీకు నచ్చిన బర్గర్, పిజ్జా లేదా గ్రిల్డ్ శాండ్‌విచ్‌ను నేరుగా Book Now పై క్లిక్ చేసి WhatsApp ద్వారా ఆర్డర్ చేయండి.
          </p>
        </div>

        {onBookOrder && (
          <button
            type="button"
            onClick={() => onBookOrder(selectedItems.join(', '))}
            data-testid="special-food-menu-modal-btn"
            className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-[#FF6B00] px-4 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#e55d00] whitespace-nowrap cursor-pointer"
          >
            <span>ఆర్డర్ ఫారమ్ (Order Form)</span>
            <ArrowUpRight size={16} className="shrink-0" />
          </button>
        )}
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {SPECIAL_FOOD_MENU_ITEMS.map((item) => {
          const isSelected = selectedItems.includes(item.name);
          const waHref = `${WA}?text=${encodeURIComponent(item.waText)}`;

          return (
            <article
              key={item.id}
              data-testid={`food-menu-card-${item.id}`}
              className={`group flex flex-col justify-between overflow-hidden rounded-xl border bg-white pb-4 text-center transition-shadow duration-150 hover:shadow-md ${
                isSelected
                  ? 'border-[#25D366] ring-1 ring-[#25D366]'
                  : 'border-[#e0e0e0] shadow-[0_2px_8px_rgba(0,0,0,0.05)]'
              }`}
            >
              <div>
                <div className="overflow-hidden bg-slate-100">
                  <FoodItemImage src={item.image} alt={item.name} />
                </div>

                <div className="px-4 pt-4">
                  <div className="flex items-center justify-between gap-2 text-left">
                    <div>
                      <h4 className="font-display text-lg font-extrabold text-[#222222]">
                        {item.name}
                      </h4>
                      <p className="text-xs font-medium text-slate-500">{item.subtitle}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleItem(item.name)}
                      aria-pressed={isSelected}
                      aria-label={`Select ${item.name} for multi-item order`}
                      data-testid={`food-menu-select-${item.id}`}
                      className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border transition-colors cursor-pointer ${
                        isSelected
                          ? 'border-[#25D366] bg-[#25D366] text-white'
                          : 'border-slate-300 bg-white text-transparent hover:border-slate-400'
                      }`}
                    >
                      <Check size={14} strokeWidth={3} />
                    </button>
                  </div>
                </div>
              </div>

              <div className="mt-4 px-4">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid={`food-menu-book-${item.id}`}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#1ebe57] whitespace-nowrap"
                >
                  <svg
                    className="h-5 w-5 shrink-0 fill-current"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969s-4.453-9.969-9.969-9.969zm5.828 14.125c-.25.703-1.438 1.344-2 1.438-.516.078-1.188.141-1.938-.109-.469-.156-1.063-.359-1.828-.688-3.203-1.391-5.297-4.641-5.453-4.859-.156-.219-1.297-1.719-1.297-3.281s.828-2.328 1.125-2.641c.297-.313.641-.391.859-.391.219 0 .438.016.625.016.203 0 .469-.078.734.563.266.656.922 2.234 1 2.406.078.156.141.359.031.578-.109.219-.156.359-.313.547-.156.188-.328.422-.469.563-.156.156-.328.328-.141.656.188.328.844 1.391 1.813 2.25 1.25 1.109 2.297 1.453 2.625 1.609.328.156.516.125.703-.094.188-.219.813-.953 1.031-1.281.219-.328.438-.266.734-.156.297.109 1.891.891 2.219 1.047.328.156.547.234.625.375.078.141.078.797-.172 1.5z" />
                  </svg>
                  <span>Book Now</span>
                </a>
              </div>
            </article>
          );
        })}
      </div>

      {selectedItems.length > 0 && (
        <div className="mt-5 flex flex-col items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50/70 px-4 py-3 sm:flex-row">
          <p className="text-xs sm:text-sm font-semibold text-emerald-950">
            ఎంచుకున్న ఐటమ్స్ ({selectedItems.length}): {selectedItems.join(', ')}
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <a
              href={`${WA}?text=${encodeURIComponent(comboMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="special-food-menu-combo-whatsapp-btn"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366] px-4 py-2 text-xs font-bold text-white hover:bg-[#1ebe57] whitespace-nowrap"
            >
              <span>కలిపి WhatsApp ఆర్డర్ చేయండి</span>
            </a>
            {onBookOrder && (
              <button
                type="button"
                onClick={() => onBookOrder(selectedItems.join(', '))}
                className="inline-flex items-center gap-1 rounded-full bg-slate-900 px-4 py-2 text-xs font-bold text-white hover:bg-slate-800 whitespace-nowrap cursor-pointer"
              >
                <span>ఆర్డర్ ఫారమ్</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => setSelectedItems([])}
              className="text-xs font-semibold text-slate-600 hover:text-slate-900 hover:underline px-2 py-1 cursor-pointer"
            >
              క్లియర్
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
