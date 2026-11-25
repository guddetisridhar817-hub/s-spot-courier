import {useEffect, useState} from 'react';
import {ArrowUpRight, Camera, Check, Phone, X} from 'lucide-react';
import {
  CCTV_CAMERA_IMAGE,
  CCTV_PHONE,
  CCTV_SERVICE_TYPES,
  CCTV_WA,
} from '@/src/site';

interface CctvTermsPopupModalProps {
  open: boolean;
  onClose: () => void;
  onAgree: () => void;
}

export function CctvTermsPopupModal({
  open,
  onClose,
  onAgree,
}: CctvTermsPopupModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      id="cctvTermsModal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cctv-terms-modal-title"
      data-testid="cctv-terms-popup-modal"
      onClick={onClose}
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[390px] rounded-2xl bg-white p-[22px] shadow-[0_5px_20px_rgba(0,0,0,0.3)]"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close CCTV terms popup"
          data-testid="close-cctv-terms-modal"
          className="absolute right-3.5 top-3 inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
        >
          <X size={20} />
        </button>

        <h3
          id="cctv-terms-modal-title"
          className="pr-8 font-display text-[18px] font-extrabold text-[#f26522]"
        >
          కస్టమర్ నిబంధనలు &amp; షరతులు
        </h3>

        <ul className="mt-3.5 list-disc space-y-2.5 pl-[18px] text-left text-[13px] leading-[1.6] text-[#334155]">
          <li>
            <strong className="font-bold text-slate-900">ప్లాట్ఫారమ్ పాత్ర:</strong> Sspart
            Courier కేవలం కస్టమర్లను మరియు సర్వీస్ టెక్నీషియన్లను అనుసంధానించే వేదిక మాత్రమే.
          </li>
          <li>
            <strong className="font-bold text-slate-900">పని మరియు ఛార్జీలు:</strong> కెమెరా
            ఇన్స్టాలేషన్, రిపేర్ ఖర్చు మరియు స్పేర్ పార్ట్స్ ధరల గురించి కస్టమర్ నేరుగా టెక్నీషియన్తో
            మాట్లాడుకోవాలి.
          </li>
          <li>
            <strong className="font-bold text-slate-900">ఆర్థిక లావాదేవీలు:</strong> ప్రధాన
            పనికి సంబంధించిన డబ్బు లావాదేవీలతో కంపెనీకి సంబంధం లేదు. నేరుగా టెక్నీషియన్కే చెల్లించాలి.
          </li>
          <li>
            <strong className="font-bold text-slate-900">భద్రత మరియు బాధ్యత:</strong> పని నాణ్యత
            లేదా కెమెరా సెటప్లో జరిగే పొరపాట్లకు టెక్నీషియనే బాధ్యత వహిస్తారు.
          </li>
        </ul>

        <button
          type="button"
          onClick={onAgree}
          data-testid="agree-and-close-cctv-btn"
          className="mt-3.5 w-full rounded-lg bg-[#f26522] px-5 py-3 text-[14px] font-bold text-white transition-colors hover:bg-[#dc5617] cursor-pointer"
        >
          సరే, అంగీకరిస్తున్నాను (Agree &amp; Close)
        </button>
      </div>
    </div>
  );
}

interface CctvCameraServiceCardProps {
  onBookOrder?: (selectedServices: string) => void;
}

export default function CctvCameraServiceCard({
  onBookOrder,
}: CctvCameraServiceCardProps) {
  const [selectedServices, setSelectedServices] = useState<string[]>([
    CCTV_SERVICE_TYPES[0],
  ]);
  const [agreed, setAgreed] = useState(false);
  const [showError, setShowError] = useState(false);
  const [termsOpen, setTermsOpen] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  const toggleService = (item: string) => {
    setSelectedServices((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  const baseMessage =
    'నమస్కారం, నేను సీసీ కెమెరా సర్వీస్ కోసం టెక్నీషియన్ను బుక్ చేస్తున్నాను.';
  const fullMessage =
    selectedServices.length > 0
      ? `${baseMessage}\n\nకావాల్సిన సర్వీస్: ${selectedServices.join(', ')}`
      : baseMessage;
  const waHref = `${CCTV_WA}?text=${encodeURIComponent(fullMessage)}`;

  const handleToggleAgree = (checked: boolean) => {
    setAgreed(checked);
    if (checked) setShowError(false);
  };

  return (
    <>
      <article
        data-testid="cctv-camera-service-card"
        className="mt-8 overflow-hidden rounded-2xl border border-[#f26522]/40 bg-white shadow-[0_6px_24px_rgba(0,0,0,0.08)]"
      >
        <div className="grid items-stretch lg:grid-cols-12">
          <div className="relative bg-slate-100 lg:col-span-5">
            {imgFailed ? (
              <div className="flex aspect-[4/3] h-full min-h-[260px] w-full flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-orange-50 p-8 text-center text-[#141e26]">
                <Camera size={36} className="text-[#f26522]" />
                <p className="mt-3 font-display text-lg font-extrabold">
                  సీసీ కెమెరా సర్వీస్ బుకింగ్
                </p>
                <p className="mt-1 text-xs text-slate-600">
                  CCTV Installation · DVR / NVR Setup · Repair
                </p>
              </div>
            ) : (
              <img
                src={CCTV_CAMERA_IMAGE}
                alt="సీసీ కెమెరా టెక్నీషియన్ ఇన్స్టాలేషన్ మరియు సర్వీసింగ్"
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="aspect-[4/3] w-full object-cover lg:aspect-auto lg:h-full"
              />
            )}
          </div>

          <div className="flex flex-col justify-between p-5 sm:p-7 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#f26522]">
                <span>సీసీ కెమెరా ఇన్స్టాలేషన్ &amp; రిపేర్</span>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <span>DVR / NVR సెటప్</span>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <span className="text-slate-600">హోమ్ &amp; షాప్ సెక్యూరిటీ</span>
              </div>

              <h3 className="mt-2 font-display text-[22px] sm:text-[26px] font-extrabold tracking-tight text-[#141e26] text-balance">
                📷 సీసీ కెమెరా సర్వీస్ బుకింగ్
              </h3>
              <p className="mt-1.5 text-[14px] sm:text-[15px] leading-relaxed text-[#4a5568]">
                నిబంధనలకు అంగీకరించి వాట్సాప్ ద్వారా మీ సీసీ కెమెరా టెక్నీషియన్ను బుక్ చేసుకోండి.
              </p>

              <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-xs sm:text-sm font-bold text-[#141e26]">
                    కావాల్సిన సీసీ కెమెరా సర్వీస్ ఎంచుకోండి:
                  </h4>
                  <a
                    href={`tel:+91${CCTV_PHONE}`}
                    className="inline-flex items-center gap-1 font-mono text-xs font-bold text-[#f26522] hover:underline tabular-nums whitespace-nowrap"
                  >
                    <Phone size={12} />
                    <span>టెక్నీషియన్ డెస్క్: {CCTV_PHONE}</span>
                  </a>
                </div>

                <div className="grid gap-1.5 sm:grid-cols-2">
                  {CCTV_SERVICE_TYPES.map((item) => {
                    const selected = selectedServices.includes(item);
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => toggleService(item)}
                        aria-pressed={selected}
                        data-testid={`cctv-service-item-${item}`}
                        className={`flex items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                          selected
                            ? 'bg-[#141e26] text-white'
                            : 'border border-slate-200 bg-white text-slate-800 hover:bg-slate-100'
                        }`}
                      >
                        <span className="leading-snug">{item}</span>
                        <span
                          className={`inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-sm border transition-colors ${
                            selected
                              ? 'border-white bg-white text-[#141e26]'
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

              <div
                data-testid="cctv-booking-agreement-box"
                className="mt-4 rounded-[14px] border-[1.5px] border-[#f26522] bg-white p-4 shadow-[0_4px_12px_rgba(0,0,0,0.05)]"
              >
                <label className="mb-3.5 flex cursor-pointer items-start gap-3 text-left text-[13px] leading-[1.5] text-[#1e293b]">
                  <input
                    type="checkbox"
                    id="cctvAgreeCheck"
                    checked={agreed}
                    onChange={(e) => handleToggleAgree(e.target.checked)}
                    data-testid="cctv-agreement-checkbox"
                    className="mt-0.5 h-[22px] w-[22px] shrink-0 cursor-pointer rounded accent-[#f26522]"
                  />
                  <span>
                    <strong className="font-bold text-slate-900">Sspart Courier</strong> కేవలం
                    టెక్నీషియన్ను కనెక్ట్ చేసే ప్లాట్ఫారమ్ మాత్రమేనని, పని మరియు డబ్బు లావాదేవీలకు
                    నేరుగా టెక్నీషియన్తోనే మాట్లాడుకుంటానని అంగీకరిస్తున్నాను.
                    <br />
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        setTermsOpen(true);
                      }}
                      data-testid="open-cctv-terms-link"
                      className="mt-1 inline-block font-bold text-[#f26522] underline hover:text-[#d95314] cursor-pointer"
                    >
                      👉 పూర్తి నిబంధనలు చదవండి
                    </button>
                  </span>
                </label>

                <div className="flex flex-col gap-2.5 sm:flex-row">
                  <a
                    id="cctvBookBtn"
                    href={agreed ? waHref : '#cctv-booking'}
                    target={agreed ? '_blank' : undefined}
                    rel={agreed ? 'noopener noreferrer' : undefined}
                    aria-disabled={!agreed}
                    data-testid="cctv-whatsapp-btn"
                    onClick={(e) => {
                      if (!agreed) {
                        e.preventDefault();
                        setShowError(true);
                      }
                    }}
                    className={`flex flex-1 items-center justify-center gap-2 rounded-[10px] px-4 py-3.5 text-[14px] sm:text-[15px] font-bold transition-all duration-200 ${
                      agreed
                        ? 'bg-[#25d366] text-white shadow-[0_4px_10px_rgba(37,211,102,0.3)] hover:bg-[#1ebe57] cursor-pointer'
                        : 'bg-[#e2e8f0] text-[#94a3b8] cursor-not-allowed'
                    }`}
                  >
                    <Check size={17} strokeWidth={3} className="shrink-0" />
                    <span>సీసీ కెమెరా టెక్నీషియన్ను బుక్ చేయండి (WhatsApp)</span>
                  </a>

                  {onBookOrder && (
                    <button
                      type="button"
                      onClick={() => onBookOrder(selectedServices.join(', '))}
                      data-testid="cctv-modal-btn"
                      className="inline-flex items-center justify-center gap-1.5 rounded-[10px] border border-slate-300 bg-slate-50 px-4 py-3 text-xs sm:text-sm font-bold text-slate-800 transition-colors hover:bg-slate-100 whitespace-nowrap cursor-pointer"
                    >
                      <span>బుకింగ్ ఫారమ్</span>
                      <ArrowUpRight size={15} className="shrink-0" />
                    </button>
                  )}
                </div>

                {showError && !agreed && (
                  <p
                    role="alert"
                    data-testid="cctv-agreement-warning"
                    className="mt-2.5 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-center text-xs font-semibold text-amber-900"
                  >
                    దయచేసి ముందుగా నిబంధనలకు అంగీకరిస్తున్నట్లు టిక్ (✓) పెట్టండి.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </article>

      <CctvTermsPopupModal
        open={termsOpen}
        onClose={() => setTermsOpen(false)}
        onAgree={() => {
          setAgreed(true);
          setShowError(false);
          setTermsOpen(false);
        }}
      />
    </>
  );
}
