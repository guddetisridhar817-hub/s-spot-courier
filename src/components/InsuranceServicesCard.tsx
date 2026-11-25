import {useState} from 'react';
import {ArrowUpRight, Check, MessageCircle, Phone, ShieldCheck} from 'lucide-react';
import {
  INSURANCE_SERVICES_IMAGE,
  INSURANCE_SERVICE_TYPES,
  PHONE,
  WA,
} from '@/src/site';

interface InsuranceServicesCardProps {
  onBookOrder?: (selectedServices: string) => void;
}

export default function InsuranceServicesCard({
  onBookOrder,
}: InsuranceServicesCardProps) {
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [imgFailed, setImgFailed] = useState(false);

  const toggleService = (item: string) => {
    setSelectedServices((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  const defaultMessage = 'నమస్కారం, నాకు ఇన్సూరెన్స్ కావాలి.';
  const fullMessage =
    selectedServices.length > 0
      ? `${defaultMessage}\n\nకావాల్సిన ఇన్సూరెన్స్ రకం:\n${selectedServices
          .map((s) => `• ${s}`)
          .join('\n')}`
      : defaultMessage;
  const whatsappUrl = `${WA}?text=${encodeURIComponent(fullMessage)}`;

  return (
    <article
      data-testid="insurance-services-card"
      className="mt-8 overflow-hidden rounded-2xl border border-slate-200 border-t-4 border-t-[#0056b3] bg-white shadow-[0_4px_20px_rgba(0,0,0,0.09)]"
    >
      <div className="grid items-stretch lg:grid-cols-12">
        <div className="relative bg-slate-100 lg:col-span-5">
          {imgFailed ? (
            <div className="flex aspect-[4/3] h-full min-h-[260px] w-full flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-slate-100 p-8 text-center text-[#1a202c]">
              <ShieldCheck size={36} className="text-[#0056b3]" />
              <p className="mt-3 font-display text-lg font-bold">
                అన్ని రకాల ఇన్సూరెన్స్ సేవలు
              </p>
              <p className="mt-1 text-xs text-[#4a5568]">
                బైక్ · కమర్షియల్ వాహనాలు · హెల్త్ ఇన్సూరెన్స్
              </p>
            </div>
          ) : (
            <img
              src={INSURANCE_SERVICES_IMAGE}
              alt="అన్ని రకాల ఇన్సూరెన్స్ సేవలు - బైక్, కమర్షియల్, హెల్త్"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="aspect-[4/3] w-full object-cover lg:aspect-auto lg:h-full"
            />
          )}
        </div>

        <div className="flex flex-col justify-between p-5 sm:p-7 lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#0056b3]">
              <span>బైక్ ఇన్సూరెన్స్</span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span>కమర్షియల్ వాహనాలు</span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span>హెల్త్ &amp; లైఫ్</span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span className="text-[#4a5568]">Sspart Insurance Desk</span>
            </div>

            <h3 className="mt-2 font-display text-[22px] sm:text-[26px] font-extrabold tracking-tight text-[#1a202c] text-balance">
              ఇప్పుడే ఇన్సూరెన్స్ బుక్ చేసుకోండి!
            </h3>
            <p className="mt-1.5 text-[15px] leading-relaxed text-[#4a5568]">
              మీ వాహనాలు మరియు ఆరోగ్యానికి పూర్తి రక్షణ — బైక్, కారు, కమర్షియల్ వాహనాలు &amp; హెల్త్ ఇన్సూరెన్స్ పాలసీలు.
            </p>

            <div className="mt-5 rounded-xl border border-blue-100 bg-blue-50/50 p-4">
              <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-sm font-bold text-slate-800">
                  కావాల్సిన ఇన్సూరెన్స్ ఎంచుకోండి (Select Policy Type):
                </h4>
                {selectedServices.length > 0 ? (
                  <button
                    type="button"
                    onClick={() => setSelectedServices([])}
                    className="text-xs font-semibold text-[#0056b3] hover:underline whitespace-nowrap cursor-pointer"
                  >
                    క్లియర్ ({selectedServices.length})
                  </button>
                ) : (
                  <a
                    href={`tel:+91${PHONE}`}
                    className="inline-flex items-center gap-1 font-mono text-xs font-bold text-[#0056b3] hover:underline tabular-nums whitespace-nowrap"
                  >
                    <Phone size={12} />
                    <span>నేరుగా కాల్ చేయండి: {PHONE}</span>
                  </a>
                )}
              </div>

              <div className="grid gap-2 sm:grid-cols-2">
                {INSURANCE_SERVICE_TYPES.map((item) => {
                  const selected = selectedServices.includes(item);
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => toggleService(item)}
                      aria-pressed={selected}
                      data-testid={`insurance-item-${item}`}
                      className={`flex items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-left text-[13px] font-semibold transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[#0056b3] text-white shadow-xs'
                          : 'border border-blue-100 bg-white text-slate-800 hover:bg-blue-50'
                      }`}
                    >
                      <span className="leading-snug">{item}</span>
                      <span
                        className={`inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-sm border transition-colors ${
                          selected
                            ? 'border-white bg-white text-[#0056b3]'
                            : 'border-slate-300 bg-white text-transparent'
                        }`}
                      >
                        <Check size={11} strokeWidth={3} />
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="insurance-whatsapp-btn"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-base font-bold text-white shadow-[0_4px_12px_rgba(37,211,102,0.35)] transition-colors duration-200 hover:bg-[#1ebe57] whitespace-nowrap"
            >
              <MessageCircle size={18} className="shrink-0" />
              <span>వాట్సాప్‌లో మెసేజ్ చేయండి</span>
            </a>

            {onBookOrder && (
              <button
                type="button"
                onClick={() => onBookOrder(selectedServices.join(', '))}
                data-testid="insurance-modal-btn"
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#0056b3] px-5 py-3.5 text-sm font-bold text-white shadow-sm transition-colors duration-150 hover:bg-[#004494] whitespace-nowrap cursor-pointer"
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
