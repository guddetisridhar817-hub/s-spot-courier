import {useEffect, useState} from 'react';
import {Check, X} from 'lucide-react';
import {WA} from '@/src/site';

interface CustomerTermsPopupModalProps {
  open: boolean;
  onClose: () => void;
  onAgree: () => void;
}

export function CustomerTermsPopupModal({
  open,
  onClose,
  onAgree,
}: CustomerTermsPopupModalProps) {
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
      id="termsPopupModal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="customer-terms-modal-title"
      data-testid="customer-terms-popup-modal"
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
          aria-label="Close terms popup"
          data-testid="close-customer-terms-modal"
          className="absolute right-3.5 top-3 inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
        >
          <X size={20} />
        </button>

        <h3
          id="customer-terms-modal-title"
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
            <strong className="font-bold text-slate-900">పని మరియు ఛార్జీలు:</strong> పని ఖర్చు మరియు
            స్పేర్ పార్ట్స్ ధరల గురించి కస్టమర్ నేరుగా టెక్నీషియన్తో మాట్లాడుకోవాలి.
          </li>
          <li>
            <strong className="font-bold text-slate-900">ఆర్థిక లావాదేవీలు:</strong> డబ్బు
            లావాదేవీలతో కంపెనీకి సంబంధం లేదు. పెద్ద మొత్తాలు నేరుగా టెక్నీషియన్కే చెల్లించాలి.
          </li>
          <li>
            <strong className="font-bold text-slate-900">భద్రత మరియు బాధ్యత:</strong> పని నాణ్యత
            లేదా పనిలో జరిగే పొరపాట్లకు టెక్నీషియనే బాధ్యత వహిస్తారు, కంపెనీకి సంబంధం ఉండదు.
          </li>
          <li>
            <strong className="font-bold text-slate-900">ఇంటి భద్రత:</strong> సర్వీస్ సమయంలో
            కస్టమర్లు తమ విలువైన వస్తువుల భద్రతను స్వయంగా చూసుకోవాలి.
          </li>
        </ul>

        <button
          type="button"
          onClick={onAgree}
          data-testid="agree-and-close-terms-btn"
          className="mt-3.5 w-full rounded-lg bg-[#f26522] px-5 py-3 text-[14px] font-bold text-white transition-colors hover:bg-[#dc5617] cursor-pointer"
        >
          సరే, అంగీకరిస్తున్నాను (Agree &amp; Close)
        </button>
      </div>
    </div>
  );
}

export default function TechnicianAgreementBox() {
  const [agreed, setAgreed] = useState(false);
  const [showError, setShowError] = useState(false);
  const [termsOpen, setTermsOpen] = useState(false);

  const waHref = `${WA}?text=${encodeURIComponent(
    'నమస్కారం, నేను మీ నిబంధనలకు అంగీకరిస్తూ టెక్నీషియన్ను బుక్ చేస్తున్నాను.'
  )}`;

  const handleToggle = (checked: boolean) => {
    setAgreed(checked);
    if (checked) setShowError(false);
  };

  return (
    <>
      <div
        data-testid="technician-agreement-box"
        className="mx-auto mt-8 w-full max-w-[440px] rounded-[14px] border-[1.5px] border-[#f26522] bg-white p-[18px] shadow-[0_4px_12px_rgba(0,0,0,0.05)]"
      >
        <label className="mb-4 flex cursor-pointer items-start gap-3 text-left text-[13px] leading-[1.5] text-[#1e293b]">
          <input
            type="checkbox"
            id="customerAgreeCheck"
            checked={agreed}
            onChange={(e) => handleToggle(e.target.checked)}
            data-testid="technician-agreement-checkbox"
            className="mt-0.5 h-[22px] w-[22px] shrink-0 cursor-pointer rounded accent-[#f26522]"
          />
          <span>
            <strong className="font-bold text-slate-900">Sspart Courier</strong> కేవలం టెక్నీషియన్ను
            కనెక్ట్ చేసే ప్లాట్ఫారమ్ మాత్రమేనని, పని మరియు డబ్బు లావాదేవీలకు నేరుగా టెక్నీషియన్తోనే
            మాట్లాడుకుంటానని అంగీకరిస్తున్నాను.
            <br />
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                setTermsOpen(true);
              }}
              data-testid="open-customer-terms-link"
              className="mt-1 inline-block font-bold text-[#f26522] underline hover:text-[#d95314] cursor-pointer"
            >
              👉 పూర్తి నిబంధనలు ఇక్కడ చదవండి
            </button>
          </span>
        </label>

        <a
          id="bookTechBtn"
          href={agreed ? waHref : '#book-technician'}
          target={agreed ? '_blank' : undefined}
          rel={agreed ? 'noopener noreferrer' : undefined}
          aria-disabled={!agreed}
          data-testid="technician-agreement-whatsapp-btn"
          onClick={(e) => {
            if (!agreed) {
              e.preventDefault();
              setShowError(true);
            }
          }}
          className={`flex w-full items-center justify-center gap-2 rounded-[10px] px-4 py-3.5 text-[15px] font-bold transition-all duration-200 ${
            agreed
              ? 'bg-[#25d366] text-white shadow-[0_4px_10px_rgba(37,211,102,0.3)] hover:bg-[#1ebe57] cursor-pointer'
              : 'bg-[#e2e8f0] text-[#94a3b8] cursor-not-allowed'
          }`}
        >
          <Check size={17} strokeWidth={3} className="shrink-0" />
          <span>టెక్నీషియన్ను బుక్ చేయండి (WhatsApp)</span>
        </a>

        {showError && !agreed && (
          <p
            role="alert"
            data-testid="technician-agreement-warning"
            className="mt-2.5 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-center text-xs font-semibold text-amber-900"
          >
            దయచేసి ముందుగా నిబంధనలకు అంగీకరిస్తున్నట్లు టిక్ (✓) పెట్టండి.
          </p>
        )}
      </div>

      <CustomerTermsPopupModal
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
