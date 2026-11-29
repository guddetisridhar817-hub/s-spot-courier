import {useState} from 'react';
import {ArrowUpRight, Check, MessageCircle, Phone, Sparkles} from 'lucide-react';
import {
  PHONE,
  WA,
  WEDDING_MANDAP_EVENT_IMAGE,
  WEDDING_MANDAP_SERVICES,
} from '@/src/site';

interface WeddingMandapEventsCardProps {
  onBookOrder?: (selectedServices: string) => void;
}

export default function WeddingMandapEventsCard({
  onBookOrder,
}: WeddingMandapEventsCardProps) {
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [imgFailed, setImgFailed] = useState(false);

  const toggleService = (title: string) => {
    setSelectedServices((prev) =>
      prev.includes(title) ? prev.filter((item) => item !== title) : [...prev, title]
    );
  };

  const defaultMessage =
    'హలో, నాకు పెళ్లి మండపం ఈవెంట్ సెట్టింగ్స్ గురించి సమాచారం కావాలి';
  const fullMessage =
    selectedServices.length > 0
      ? `${defaultMessage}\n\nమా ప్రత్యేకతలలో కావాల్సిన సేవలు:\n${selectedServices
          .map((item) => `• ${item}`)
          .join('\n')}`
      : defaultMessage;
  const whatsappUrl = `${WA}?text=${encodeURIComponent(fullMessage)}`;

  return (
    <article
      data-testid="wedding-mandap-events-card"
      className="mt-8 overflow-hidden rounded-[15px] border border-amber-200/80 bg-white shadow-[0_10px_25px_rgba(0,0,0,0.08)] transition-transform duration-200 hover:-translate-y-0.5"
    >
      <div className="grid items-stretch lg:grid-cols-12">
        <div className="relative bg-amber-50 lg:col-span-5">
          {imgFailed ? (
            <div className="flex aspect-[4/3] h-full min-h-[260px] w-full flex-col items-center justify-center bg-gradient-to-br from-amber-50 to-orange-50 p-8 text-center text-[#333333]">
              <Sparkles size={34} className="text-[#b8860b]" />
              <p className="mt-3 font-display text-lg font-bold text-[#78350f]">
                పెళ్లి మండపం &amp; ఈవెంట్ సెట్టింగ్స్
              </p>
              <p className="mt-1 text-xs text-amber-800">
                మండప అలంకరణ · రిసెప్షన్ స్టేజ్ · పూర్తి ఈవెంట్ మేనేజ్మెంట్
              </p>
            </div>
          ) : (
            <img
              src={WEDDING_MANDAP_EVENT_IMAGE}
              alt="గ్రాండ్ వెడ్డింగ్ మండపం మరియు ఈవెంట్ డెకరేషన్ సెట్టింగ్స్"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="aspect-[4/3] w-full object-cover lg:aspect-auto lg:h-full"
            />
          )}
        </div>

        <div className="flex flex-col justify-between p-5 sm:p-7 lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#b8860b]">
              <span>52. Wedding Mandap &amp; Event Settings</span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span className="text-[#555555]">పెళ్లి మండపం &amp; ఈవెంట్ బుకింగ్</span>
            </div>

            <h3 className="mt-2 font-display text-[22px] sm:text-[26px] font-extrabold leading-snug tracking-tight text-[#333333] text-balance">
              గ్రాండ్ వెడ్డింగ్ &amp; ఈవెంట్ సెట్టింగ్స్
            </h3>
            <p className="mt-2 text-[15px] leading-relaxed text-[#666666]">
              మీ ప్రతి వేడుకను అద్భుతంగా, చిరస్మరణీయంగా మార్చుకోండి! ముందస్తు బుకింగ్స్ కోసం{' '}
              <a
                href={`tel:${PHONE}`}
                className="font-bold text-[#b45309] underline-offset-2 hover:underline tabular-nums"
              >
                94919 54341
              </a>{' '}
              కు కాల్ చేయండి లేదా కింది సేవలను ఎంచుకోండి.
            </p>

            <div className="mt-5 rounded-xl border border-amber-200/80 bg-[#fffdf7] p-4">
              <div className="mb-2.5 flex items-center justify-between gap-2">
                <h4 className="text-sm font-bold text-[#856404]">
                  మా ప్రత్యేకతలు (Tap to select):
                </h4>
                {selectedServices.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setSelectedServices([])}
                    className="text-xs font-semibold text-[#b8860b] hover:underline whitespace-nowrap cursor-pointer"
                  >
                    క్లియర్ ({selectedServices.length})
                  </button>
                )}
              </div>

              <ul className="divide-y divide-dashed divide-amber-200">
                {WEDDING_MANDAP_SERVICES.map((item) => {
                  const selected = selectedServices.includes(item.title);
                  return (
                    <li key={item.id} className="py-2 first:pt-0 last:pb-0">
                      <button
                        type="button"
                        onClick={() => toggleService(item.title)}
                        aria-pressed={selected}
                        data-testid={`wedding-mandap-item-${item.id}`}
                        className={`flex w-full items-start justify-between gap-3 rounded-lg px-2.5 py-2 text-left transition-colors cursor-pointer ${
                          selected
                            ? 'bg-white font-semibold text-[#78350f] ring-1 ring-amber-500/40'
                            : 'text-slate-800 hover:bg-white'
                        }`}
                      >
                        <div>
                          <div className="text-[15px] font-bold leading-snug text-slate-900">
                            {item.title}
                          </div>
                          <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                            {item.description}
                          </p>
                        </div>
                        <span
                          className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                            selected
                              ? 'border-[#b8860b] bg-[#b8860b] text-white'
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

          <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="wedding-mandap-whatsapp-btn"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm sm:text-base font-bold text-white shadow-[0_4px_10px_rgba(37,211,102,0.35)] transition-all duration-200 hover:bg-[#1ebe5d] hover:shadow-[0_6px_15px_rgba(37,211,102,0.45)] whitespace-nowrap"
            >
              <MessageCircle size={19} className="shrink-0" />
              <span>వాట్సాప్ ద్వారా చాట్ చేయండి</span>
            </a>

            <a
              href={`tel:${PHONE}`}
              data-testid="wedding-mandap-call-btn"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-amber-300 bg-[#fff3cd] px-5 py-3.5 text-sm font-bold text-[#856404] transition-colors duration-150 hover:bg-[#ffeeba] whitespace-nowrap"
            >
              <Phone size={17} className="shrink-0" />
              <span className="tabular-nums">ఇప్పుడే కాల్: 94919 54341</span>
            </a>

            {onBookOrder && (
              <button
                type="button"
                onClick={() => onBookOrder(selectedServices.join(', '))}
                data-testid="wedding-mandap-modal-btn"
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
