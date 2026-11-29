import {useState} from 'react';
import {ArrowUpRight, Check, MessageCircle, Phone, ShieldCheck} from 'lucide-react';
import {
  MOSQUITO_CURTAINS_FEATURES,
  MOSQUITO_CURTAINS_IMAGE,
  PHONE,
  WA,
} from '@/src/site';

interface MosquitoCurtainsCardProps {
  onBookOrder?: (selectedFeatures: string) => void;
}

export default function MosquitoCurtainsCard({onBookOrder}: MosquitoCurtainsCardProps) {
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);
  const [imgFailed, setImgFailed] = useState(false);

  const toggleFeature = (item: string) => {
    setSelectedFeatures((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  const defaultMessage =
    'నమస్కారం, మా ఇంటికి దోమతెర కర్టెన్స్ (Mosquito Door Curtains) మరియు టెక్నీషియన్ సేవల గురించి వివరాలు కావాలి.';
  const fullMessage =
    selectedFeatures.length > 0
      ? `${defaultMessage}\n\nకావాల్సిన ప్రత్యేకతలు:\n${selectedFeatures
          .map((item) => `• ${item}`)
          .join('\n')}`
      : defaultMessage;
  const whatsappUrl = `${WA}?text=${encodeURIComponent(fullMessage)}`;

  return (
    <article
      data-testid="mosquito-curtains-card"
      className="mt-8 overflow-hidden rounded-[15px] border border-[#81c784]/70 bg-white shadow-[0_10px_25px_rgba(0,0,0,0.08)] transition-transform duration-200 hover:-translate-y-0.5"
    >
      <div className="grid items-stretch lg:grid-cols-12">
        <div className="relative bg-emerald-50 lg:col-span-5">
          {imgFailed ? (
            <div className="flex aspect-[4/3] h-full min-h-[260px] w-full flex-col items-center justify-center bg-gradient-to-br from-emerald-50 to-green-50 p-8 text-center text-[#1b5e20]">
              <ShieldCheck size={34} className="text-[#2e7d32]" />
              <p className="mt-3 font-display text-lg font-bold">
                మస్కిటో డోర్ కర్టెన్స్ &amp; ఫిట్టింగ్
              </p>
              <p className="mt-1 text-xs text-emerald-800">
                మాగ్నెటిక్ దోమతెర కర్టెన్స్ · కస్టమ్ కొలతలు &amp; టెక్నీషియన్ సర్వీస్
              </p>
            </div>
          ) : (
            <img
              src={MOSQUITO_CURTAINS_IMAGE}
              alt="ఇంటి తలుపుకు అమర్చిన మాగ్నెటిక్ మస్కిటో డోర్ కర్టెన్"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="aspect-[4/3] w-full object-cover lg:aspect-auto lg:h-full"
            />
          )}
        </div>

        <div className="flex flex-col justify-between p-5 sm:p-7 lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#1b5e20]">
              <span>53. Mosquito Door Curtains &amp; Fitting</span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span className="text-[#555555]">కస్టమ్ సైజు &amp; టెక్నీషియన్ విజిట్</span>
            </div>

            <h3 className="mt-2 font-display text-[22px] sm:text-[26px] font-extrabold leading-snug tracking-tight text-[#1b5e20] text-balance">
              ఇంటి తలుపులకు దోమతెర కర్టెన్స్ &amp; ఫిట్టింగ్ సేవలు
            </h3>
            <p className="mt-2 text-[15px] leading-relaxed text-[#555555]">
              మీ ఇంటి తలుపుల కొలతలకు అనుగుణంగా నాణ్యమైన మాగ్నెటిక్ మస్కిటో డోర్ కర్టెన్స్
              తయారు చేసి, అనుభవజ్ఞులైన టెక్నీషియన్లతో అమర్చబడును. స్వచ్ఛమైన గాలి, వెలుతురు
              లోపలికి వచ్చేలా ఆధునిక డిజైన్లు.
            </p>

            <div className="mt-5 rounded-xl border border-[#81c784]/60 bg-[#e8f5e9]/60 p-4">
              <div className="mb-2.5 flex items-center justify-between gap-2">
                <h4 className="text-sm font-bold text-[#1b5e20]">
                  మా ప్రత్యేకతలు (Tap to select):
                </h4>
                {selectedFeatures.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setSelectedFeatures([])}
                    className="text-xs font-semibold text-[#2e7d32] hover:underline whitespace-nowrap cursor-pointer"
                  >
                    క్లియర్ ({selectedFeatures.length})
                  </button>
                )}
              </div>

              <ul className="divide-y divide-dashed divide-emerald-200">
                {MOSQUITO_CURTAINS_FEATURES.map((item) => {
                  const selected = selectedFeatures.includes(item);
                  return (
                    <li key={item} className="py-1.5 first:pt-0 last:pb-0">
                      <button
                        type="button"
                        onClick={() => toggleFeature(item)}
                        aria-pressed={selected}
                        data-testid={`mosquito-curtain-item-${item}`}
                        className={`flex w-full items-center justify-between gap-3 rounded-lg px-2.5 py-2 text-left text-[15px] font-medium transition-colors cursor-pointer ${
                          selected
                            ? 'bg-white font-semibold text-[#1b5e20] ring-1 ring-[#2e7d32]/40'
                            : 'text-slate-800 hover:bg-white'
                        }`}
                      >
                        <span className="leading-snug">{item}</span>
                        <span
                          className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                            selected
                              ? 'border-[#2e7d32] bg-[#2e7d32] text-white'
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
              data-testid="mosquito-curtains-whatsapp-btn"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm sm:text-base font-bold text-white shadow-[0_4px_12px_rgba(37,211,102,0.4)] transition-all duration-200 hover:bg-[#1ebe5d] hover:shadow-[0_6px_15px_rgba(37,211,102,0.5)] whitespace-nowrap"
            >
              <MessageCircle size={19} className="shrink-0" />
              <span>వాట్సాప్లో సంప్రదించండి</span>
            </a>

            <a
              href={`tel:${PHONE}`}
              data-testid="mosquito-curtains-call-btn"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#81c784] bg-[#e8f5e9] px-5 py-3.5 text-sm font-bold text-[#1b5e20] transition-colors duration-150 hover:bg-emerald-100 whitespace-nowrap"
            >
              <Phone size={17} className="shrink-0" />
              <span className="tabular-nums">94919 54341</span>
            </a>

            {onBookOrder && (
              <button
                type="button"
                onClick={() => onBookOrder(selectedFeatures.join(', '))}
                data-testid="mosquito-curtains-modal-btn"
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
