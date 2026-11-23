import {useState} from 'react';
import {ArrowUpRight, Stethoscope} from 'lucide-react';
import {MEDICAL_SERVICE_OPTIONS, MEDICAL_TEAM_IMAGE, WA} from '@/src/site';

interface MedicalAppointmentCardProps {
  onBookOrder?: (selectedOptionTitle: string) => void;
}

export default function MedicalAppointmentCard({onBookOrder}: MedicalAppointmentCardProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <article
      data-testid="medical-appointment-card"
      className="mt-8 overflow-hidden rounded-[15px] border border-slate-200 bg-white shadow-[0_4px_20px_rgba(0,0,0,0.08)]"
    >
      <div className="relative w-full bg-slate-100">
        {imgFailed ? (
          <div className="flex aspect-[16/9] max-h-[320px] w-full flex-col items-center justify-center bg-gradient-to-br from-emerald-50 to-slate-100 p-8 text-center text-slate-800">
            <Stethoscope size={40} className="text-[#128c7e]" />
            <p className="mt-3 font-display text-xl font-bold text-slate-900">
              మెడికల్ ప్రొఫెషనల్స్ టీమ్
            </p>
            <p className="mt-1 text-xs text-slate-600">
              జనరల్ డాక్టర్ · హోమ్ కేర్ నర్స్ · డెంటిస్ట్ · ల్యాబ్ టెస్ట్
            </p>
          </div>
        ) : (
          <img
            src={MEDICAL_TEAM_IMAGE}
            alt="మెడికల్ ప్రొఫెషనల్స్ టీమ్ - డాక్టర్, నర్స్, డెంటిస్ట్, ల్యాబ్ టెక్నీషియన్"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="aspect-[16/9] max-h-[340px] w-full object-cover object-[50%_20%]"
          />
        )}
      </div>

      <div className="p-5 sm:p-8 text-center">
        <p className="text-xs font-bold tracking-wider text-[#128c7e]">
          Sspart Home Care · మెడికల్ అపాయింట్మెంట్ బుకింగ్
        </p>
        <h3 className="mt-2 font-display text-2xl sm:text-[28px] font-extrabold tracking-tight text-[#333333] text-balance">
          మా వైద్య నిపుణులను సంప్రదించండి
        </h3>
        <p className="mx-auto mt-2 max-w-2xl text-sm sm:text-base text-[#666666]">
          మీకు నచ్చిన సేవను ఎంచుకుని, WhatsApp ద్వారా అపాయింట్మెంట్ బుక్ చేసుకోండి.
        </p>

        <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {MEDICAL_SERVICE_OPTIONS.map((option) => {
            const waUrl = `${WA}?text=${encodeURIComponent(option.waMessage)}`;
            return (
              <div
                key={option.id}
                data-testid={`medical-option-${option.id}`}
                className="flex flex-col items-center justify-between rounded-[10px] border border-[#e0e0e0] bg-[#fafafa] p-5 transition-all duration-200 hover:-translate-y-1 hover:border-[#25d366] hover:shadow-[0_5px_15px_rgba(0,0,0,0.09)]"
              >
                <div>
                  <span className="mb-2.5 block text-[2rem] leading-none" aria-hidden="true">
                    {option.emoji}
                  </span>
                  <h4 className="font-display text-[17px] font-bold text-[#333333]">
                    {option.title}
                  </h4>
                  <p className="mt-1.5 text-sm text-[#666666]">{option.subtitle}</p>
                </div>

                <div className="mt-4 flex w-full flex-col items-center gap-2">
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid={`medical-whatsapp-${option.id}`}
                    className="inline-flex w-full items-center justify-center rounded-full bg-[#25d366] px-5 py-2.5 text-sm font-bold text-white transition-colors duration-200 hover:bg-[#128c7e] whitespace-nowrap"
                  >
                    బుక్ నౌ
                  </a>

                  {onBookOrder && (
                    <button
                      type="button"
                      onClick={() => onBookOrder(`${option.emoji} ${option.title} (${option.subtitle})`)}
                      data-testid={`medical-modal-${option.id}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-[#FF6B00] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>బుకింగ్ ఫారమ్</span>
                      <ArrowUpRight size={13} />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </article>
  );
}
