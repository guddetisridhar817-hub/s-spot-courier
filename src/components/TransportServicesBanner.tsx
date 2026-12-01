import {useState} from 'react';
import {MessageCircle, Truck} from 'lucide-react';
import {PHONE, TRANSPORT_SERVICES_BANNER_IMAGE} from '@/src/site';

export default function TransportServicesBanner() {
  const [imgFailed, setImgFailed] = useState(false);

  const waHref =
    'https://wa.me/919491954341?text=నమస్కారం,%20నాకు%20ట్రాన్స్పోర్ట్%20సర్వీస్%20బుకింగ్%20కావాలి.';

  return (
    <section
      id="transport-services"
      aria-label="ఎస్ స్పాట్ ట్రాన్స్పోర్ట్ సర్వీసెస్"
      className="bg-white px-4 py-6 sm:px-6"
    >
      <div
        data-testid="transport-services-banner"
        className="relative mx-auto w-full max-w-[1200px] overflow-hidden rounded-[12px] shadow-[0_4px_15px_rgba(0,0,0,0.15)]"
      >
        {imgFailed ? (
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="transport-banner-whatsapp-link"
            title="వాట్సాప్లో బుక్ చేసుకోండి 94919 54341"
            className="flex flex-col items-center justify-center bg-gradient-to-br from-sky-100 via-sky-50 to-slate-100 px-6 py-12 text-center transition-opacity hover:opacity-95"
          >
            <Truck size={40} className="text-[#1f6cb0]" />
            <h2 className="mt-3 font-display text-2xl font-extrabold text-[#1a365d]">
              ఎస్ స్పాట్ ట్రాన్స్పోర్ట్ సర్వీసెస్
            </h2>
            <p className="mt-1.5 text-sm font-medium text-slate-700">
              నమ్మకమైన మరియు వేగవంతమైన రవాణా సేవలు (24/7 అందుబాటులో ఉంటుంది)
            </p>
            <span className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#1a5fb4] px-6 py-3 text-sm font-bold text-white shadow">
              <MessageCircle size={17} />
              <span>ఇప్పుడే బుక్ చేసుకోండి 📞 {PHONE}</span>
            </span>
          </a>
        ) : (
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="transport-banner-whatsapp-link"
            title="వాట్సాప్లో బుక్ చేసుకోండి 94919 54341"
            aria-label="ఇప్పుడే బుక్ చేసుకోండి 94919 54341 - వాట్సాప్లో ట్రాన్స్పోర్ట్ సర్వీస్ బుకింగ్"
            className="group relative block w-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1a5fb4]"
          >
            <img
              src={TRANSPORT_SERVICES_BANNER_IMAGE}
              alt="ఎస్ స్పాట్ ట్రాన్స్పోర్ట్ సర్వీసెస్"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="block h-auto w-full transition-transform duration-300 group-hover:scale-[1.005]"
            />
          </a>
        )}
      </div>
    </section>
  );
}
