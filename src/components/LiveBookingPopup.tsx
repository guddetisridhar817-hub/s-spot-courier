import {useEffect, useState} from 'react';
import {CheckCircle2, X} from 'lucide-react';

const RECENT_BOOKINGS = [
  'వనస్థలిపురం నుండి రమేష్ గారు ఇప్పుడే ఎలక్ట్రీషియన్ను బుక్ చేసుకున్నారు.',
  'ఎల్బీనగర్ నుండి సురేష్ గారు ఇప్పుడే కొరియర్ డెలివరీ బుక్ చేశారు.',
  'వనస్థలిపురం నుండి అనిత గారు ఇప్పుడే ప్లంబర్ సర్వీస్ బుక్ చేసుకున్నారు.',
  'హస్తినాపురం నుండి కార్తీక్ గారు ఇప్పుడే ఏసీ మెకానిక్ను బుక్ చేశారు.',
  'ఎల్బీనగర్ నుండి ప్రియ గారు ఇప్పుడే కార్ వాష్ సర్వీస్ బుక్ చేసుకున్నారు.',
] as const;

export default function LiveBookingPopup() {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (dismissed) return;

    let hideTimeout: number | undefined;
    let intervalId: number | undefined;

    const triggerNotification = () => {
      setVisible(true);
      if (hideTimeout) window.clearTimeout(hideTimeout);
      hideTimeout = window.setTimeout(() => {
        setVisible(false);
        setCurrentIndex((prev) => (prev + 1) % RECENT_BOOKINGS.length);
      }, 5000);
    };

    const startTimeout = window.setTimeout(() => {
      triggerNotification();
      intervalId = window.setInterval(triggerNotification, 12000);
    }, 10000);

    return () => {
      window.clearTimeout(startTimeout);
      if (hideTimeout) window.clearTimeout(hideTimeout);
      if (intervalId) window.clearInterval(intervalId);
    };
  }, [dismissed]);

  if (dismissed || !visible) {
    return null;
  }

  return (
    <div
      role="status"
      aria-live="polite"
      data-testid="live-booking-popup"
      className="fixed bottom-24 left-3 right-3 z-40 sm:bottom-5 sm:left-auto sm:right-5 sm:max-w-[300px] rounded-xl border border-emerald-200 bg-white/95 p-3.5 shadow-lg backdrop-blur-md transition-opacity duration-200"
    >
      <div className="flex items-start justify-between gap-2.5">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#28a745]">
            <CheckCircle2 size={14} className="shrink-0" />
            <span>ఇప్పుడే బుక్ చేశారు!</span>
          </div>
          <p className="mt-1 text-xs leading-relaxed text-slate-700">
            {RECENT_BOOKINGS[currentIndex]}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Close notification"
          data-testid="dismiss-live-booking-popup"
          className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
        >
          <X size={14} />
        </button>
      </div>
    </div>
  );
}
