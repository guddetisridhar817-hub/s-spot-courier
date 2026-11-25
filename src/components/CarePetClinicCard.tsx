import {useState} from 'react';
import {ArrowUpRight, Check, MessageCircle, Phone, Stethoscope} from 'lucide-react';
import {CARE_PET_CLINIC_IMAGE, CARE_PET_CLINIC_SERVICES, PHONE, WA} from '@/src/site';

interface CarePetClinicCardProps {
  onBookOrder?: (selectedServices: string) => void;
}

export default function CarePetClinicCard({onBookOrder}: CarePetClinicCardProps) {
  const [selectedService, setSelectedService] = useState<string>(CARE_PET_CLINIC_SERVICES[0]);
  const [imgFailed, setImgFailed] = useState(false);

  const whatsappMessage = [
    '🐾 *కొత్త పెట్ క్లినిక్ అపాయింట్మెంట్*',
    '----------------------------------',
    `💉 *సర్వీస్:* ${selectedService}`,
    '----------------------------------',
    'నమస్కారం, నా పెంపుడు జంతువు కోసం Care Pet Clinic లో అపాయింట్మెంట్ బుక్ చేసుకోవాలనుకుంటున్నాను.',
  ].join('\n');
  const whatsappUrl = `${WA}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <article
      data-testid="care-pet-clinic-card"
      className="mt-8 overflow-hidden rounded-2xl border border-[#b2ebf2] bg-white shadow-[0_6px_24px_rgba(0,151,167,0.12)]"
    >
      <div className="grid items-stretch lg:grid-cols-12">
        <div className="relative bg-[#e0f7fa] lg:col-span-5">
          {imgFailed ? (
            <div className="flex aspect-[4/3] h-full min-h-[260px] w-full flex-col items-center justify-center bg-gradient-to-br from-[#e0f7fa] to-[#e0f2f1] p-8 text-center text-[#00838f]">
              <Stethoscope size={36} className="text-[#00838f]" />
              <p className="mt-3 font-display text-lg font-bold">
                🐾 Care Pet Clinic
              </p>
              <p className="mt-1 text-xs text-slate-600">
                టీకాలు · డీవార్మింగ్ · సర్జరీ · గ్రూమింగ్
              </p>
            </div>
          ) : (
            <img
              src={CARE_PET_CLINIC_IMAGE}
              alt="Care Pet Clinic Doctor"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="aspect-[4/3] w-full object-cover lg:aspect-auto lg:h-full"
            />
          )}
        </div>

        <div className="flex flex-col justify-between p-5 sm:p-7 lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#00838f]">
              <span>టీకాలు (Vaccination)</span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span>డీవార్మింగ్ (Deworming)</span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span>సర్జరీ (Surgery)</span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span>గ్రూమింగ్ (Grooming)</span>
            </div>

            <h3 className="mt-2 font-display text-[22px] sm:text-[26px] font-extrabold tracking-tight text-[#00838f] text-balance">
              🐾 Care Pet Clinic
            </h3>
            <p className="mt-1.5 text-[15px] leading-relaxed text-[#555555]">
              మీ పెంపుడు జంతువుల కోసం ఉత్తమ వైద్య సేవలు — రెగ్యులర్ చెకప్, టీకాలు, అనారోగ్యం చికిత్స మరియు గ్రూమింగ్.
            </p>

            <div className="mt-5 rounded-xl border border-[#b2ebf2] bg-[#f4fbfc] p-4">
              <div className="mb-2.5 flex items-center justify-between gap-2">
                <h4 className="text-sm font-bold text-[#00695c]">
                  సమస్య / చికిత్స ఎంచుకోండి (Select Service):
                </h4>
                <a
                  href={`tel:+91${PHONE}`}
                  className="inline-flex items-center gap-1 font-mono text-xs font-bold text-[#00838f] hover:underline tabular-nums whitespace-nowrap"
                >
                  <Phone size={12} />
                  <span>హెల్ప్‌లైన్: {PHONE}</span>
                </a>
              </div>

              <div className="grid gap-2 sm:grid-cols-2">
                {CARE_PET_CLINIC_SERVICES.map((item) => {
                  const selected = selectedService === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setSelectedService(item)}
                      aria-pressed={selected}
                      data-testid={`care-pet-clinic-item-${item}`}
                      className={`flex items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-left text-[13px] font-semibold transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[#00838f] text-white shadow-xs'
                          : 'border border-[#b2ebf2] bg-white text-slate-800 hover:bg-[#e0f7fa]'
                      }`}
                    >
                      <span className="leading-snug">{item}</span>
                      <span
                        className={`inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-sm border transition-colors ${
                          selected
                            ? 'border-white bg-white text-[#00838f]'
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
            {onBookOrder && (
              <button
                type="button"
                onClick={() => onBookOrder(selectedService)}
                data-testid="care-pet-clinic-modal-btn"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#25D366] px-6 py-3.5 text-base font-bold text-white shadow-[0_4px_12px_rgba(37,211,102,0.3)] transition-colors duration-200 hover:bg-[#1ebe57] whitespace-nowrap cursor-pointer"
              >
                <MessageCircle size={18} className="shrink-0" />
                <span>📲 Book Now (అపాయింట్మెంట్ ఫారమ్)</span>
                <ArrowUpRight size={17} className="shrink-0" />
              </button>
            )}

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="care-pet-clinic-whatsapp-btn"
              className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#00838f] px-5 py-3.5 text-sm font-bold text-white shadow-sm transition-colors duration-150 hover:bg-[#006064] whitespace-nowrap"
            >
              <span>WhatsApp చాట్</span>
              <ArrowUpRight size={16} className="shrink-0" />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
