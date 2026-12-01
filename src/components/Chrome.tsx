import {useEffect, useState} from 'react';
import type {ReactNode} from 'react';
import {Link, useLocation} from 'react-router-dom';
import {motion} from 'motion/react';
import {
  ArrowUpRight,
  Download,
  Facebook,
  Globe,
  Instagram,
  Menu,
  MessageCircle,
  MoreVertical,
  Phone,
  Share,
  Smartphone,
  WifiOff,
  X,
} from 'lucide-react';
import {
  BUSINESS_INFO,
  FACEBOOK_URL,
  INSTAGRAM_URL,
  PHONE,
  WA,
} from '@/src/site';
import {useOnlineStatus, usePWAInstall} from '@/src/hooks/usePWAInstall';
import {useLanguage} from '@/src/context/LanguageContext';

export function Logo({dark = false}: {dark?: boolean}) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <Link
      <Link
  to="https://sspartcourier.online"
  data-testid="brand-logo"
  className="sspart-logo-wrapper inline-flex"
>


      data-testid="brand-logo"
      className="sspart-logo-wrapper inline-flex items-center gap-2 sm:gap-3 shrink-0 no-underline"
    >
      {!imgFailed ? (
        <span className="relative inline-block h-9 w-9 sm:h-12 sm:w-12 overflow-hidden rounded-full border border-slate-200 bg-[#fafaf6] shadow-xs shrink-0">
          <img
            src="/assets/aistudio/edited-photo__2__8d703393.jpg"
            alt="SSPART Courier Logo"
            onError={() => setImgFailed(true)}
            className="absolute left-1/2 top-1/2 w-[235%] max-w-none -translate-x-1/2 -translate-y-[35%]"
          />
        </span>
      ) : (
        <span className="inline-flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-[#1f6cb0] text-white shrink-0 font-display text-[10px] sm:text-xs font-extrabold shadow-sm">
          SSPART
        </span>
      )}
      <div className="flex flex-col items-start min-w-0">
        <span
          className={`brand-name block font-sans text-[17px] sm:text-[22px] font-extrabold leading-[1.05] tracking-[0.8px] sm:tracking-[1px] whitespace-nowrap ${
            dark ? 'text-[#60a5fa]' : 'text-[#1f6cb0]'
          }`}
        >
          SSPART
        </span>
        <span className="brand-tagline mt-0.5 block font-sans text-[9px] sm:text-[11px] font-semibold leading-none tracking-[3px] sm:tracking-[4px] uppercase text-[#f39200] whitespace-nowrap">
          COURIER
        </span>
      </div>
    </Link>
  );
}

export function WhatsAppButton({
  label = `WhatsApp ఆర్డర్ (${PHONE})`,
  className = '',
}: {
  label?: string;
  className?: string;
}) {
  const orderHref = `${WA}?text=${encodeURIComponent(
    'నమస్కారం Sspart Courier, నేను మీ వెబ్సైట్ ద్వారా ఆర్డర్ చేయాలనుకుంటున్నాను.'
  )}`;
  return (
    <a
      href={orderHref}
      target="_blank"
      rel="noopener noreferrer"
      data-testid="whatsapp-book-button"
      className={`inline-flex items-center justify-center gap-2 rounded-lg bg-[#25D366] px-5 py-3 text-base font-bold text-white shadow-md shadow-[#25D366]/30 transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#1ebe5d] whitespace-nowrap shrink-0 ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        width="20"
        height="20"
        fill="currentColor"
        aria-hidden="true"
        className="shrink-0"
      >
        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
      </svg>
      <span>{label}</span>
    </a>
  );
}

export function Nav() {
  const [open, setOpen] = useState(false);
  const [showInstallModal, setShowInstallModal] = useState(false);
  const [directPromptHint, setDirectPromptHint] = useState(false);
  const {isInstallable, isInstalled, isIOS, install} = usePWAInstall();
  const {lang, toggleLang} = useLanguage();
  const location = useLocation();
  const close = () => setOpen(false);
  const isHome = location.pathname === '/';

  const handleInstallClick = async () => {
    const result = await install();
    if (result === 'accepted') {
      setShowInstallModal(false);
      setDirectPromptHint(false);
      return;
    }
    setDirectPromptHint(false);
    setShowInstallModal(true);
  };

  const handleDirectModalInstall = async () => {
    const result = await install();
    if (result === 'accepted') {
      setShowInstallModal(false);
      setDirectPromptHint(false);
      return;
    }
    if (result === 'unavailable') {
      setDirectPromptHint(true);
    }
  };

  useEffect(() => {
    if (isInstalled) {
      setShowInstallModal(false);
      setDirectPromptHint(false);
    }
  }, [isInstalled]);

  useEffect(() => {
    if (!showInstallModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowInstallModal(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showInstallModal]);

  const navLinkClass =
    'text-sm font-medium text-slate-600 hover:text-[#FF6B00] transition-colors duration-150 whitespace-nowrap shrink-0';

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-orange-100 bg-white/95 shadow-sm backdrop-blur-md">
        <nav
          data-testid="main-navigation"
          className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-1.5 sm:gap-6 px-2.5 sm:px-6"
        >
          <Logo />

          <div className="hidden md:flex items-center gap-4 lg:gap-5">
            <a href={isHome ? '#services' : '/#services'} className={navLinkClass} data-testid="nav-services-link">
              {lang === 'te' ? 'సేవలు (Services)' : 'Services'}
            </a>
            <a href={isHome ? '#pricing' : '/#pricing'} className={navLinkClass} data-testid="nav-pricing-link">
              {lang === 'te' ? 'ధరలు (Rates)' : 'Rates'}
            </a>
            <a href={isHome ? '#about' : '/#about'} className={navLinkClass} data-testid="nav-about-link">
              {lang === 'te' ? 'మా గురించి (About)' : 'About'}
            </a>
            <Link to="/track" className={navLinkClass} data-testid="nav-track-link">
              {lang === 'te' ? 'ట్రాక్ (Track)' : 'Track'}
            </Link>
            <Link to="/rider" className={navLinkClass} data-testid="nav-rider-board-link">
              {lang === 'te' ? 'రైడర్ (Rider)' : 'Rider'}
            </Link>
          </div>

          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            {!isInstalled ? (
              <button
                id="installAppBtn"
                type="button"
                onClick={handleInstallClick}
                data-testid="header-install-app-button"
                className="inline-flex items-center gap-1 sm:gap-1.5 rounded-full bg-[#f26822] px-2.5 sm:px-3.5 py-1.5 sm:py-2 text-[11px] sm:text-xs font-bold text-white shadow-sm shadow-[#f26822]/30 transition-colors duration-150 hover:bg-[#d95719] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download size={13} className="shrink-0" />
                <span className="hidden lg:inline">
                  {lang === 'te' ? 'యాప్ ఇన్స్టాల్ (Install App)' : 'Install App'}
                </span>
                <span className="lg:hidden">
                  {lang === 'te' ? 'యాప్ ఇన్స్టాల్' : 'Install'}
                </span>
              </button>
            ) : (
              <a
                href={`tel:+91${PHONE}`}
                data-testid="nav-call-link"
                className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#f26822] px-3.5 py-2 text-xs font-bold text-white shadow transition-colors duration-150 hover:bg-[#d95719] whitespace-nowrap shrink-0 font-mono tabular-nums"
              >
                <Phone size={14} />
                {PHONE}
              </a>
            )}
            <button
              type="button"
              onClick={toggleLang}
              data-testid="header-lang-toggle-button"
              aria-label={lang === 'te' ? 'Switch to English' : 'తెలుగులోకి మార్చండి'}
              className="inline-flex items-center gap-1 rounded-full border border-slate-300 bg-[#f1f3f4] px-2 sm:px-3 py-1.5 sm:py-2 text-[11px] sm:text-xs font-bold text-[#202124] transition-colors duration-150 hover:bg-[#e2e6ea] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Globe size={12} className="shrink-0 text-[#f26822]" />
              <span>{lang === 'te' ? 'English' : 'తెలుగు'}</span>
            </button>
            <button
              type="button"
              onClick={() => setOpen(!open)}
              aria-label="Toggle navigation"
              data-testid="mobile-menu-button"
              className="inline-flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 md:hidden shrink-0"
            >
              {open ? <X size={17} /> : <Menu size={17} />}
            </button>
          </div>
        </nav>

        {open && (
          <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
            <div className="flex flex-col gap-3">
              <a href={isHome ? '#services' : '/#services'} onClick={close} className="py-1.5 text-sm font-medium text-slate-700">
                సేవలు (Services)
              </a>
              <a href={isHome ? '#pricing' : '/#pricing'} onClick={close} className="py-1.5 text-sm font-medium text-slate-700">
                ధరలు (Rates)
              </a>
              <a href={isHome ? '#about' : '/#about'} onClick={close} className="py-1.5 text-sm font-medium text-slate-700">
                మా గురించి (About Us)
              </a>
              <Link to="/track" onClick={close} className="py-1.5 text-sm font-medium text-slate-700">
                పార్సెల్ ట్రాక్ (Track Parcel)
              </Link>
              <Link to="/rider" onClick={close} className="py-1.5 text-sm font-semibold text-[#FF6B00]">
                రైడర్ ఆర్డర్లు (Live Rider Board)
              </Link>
              <Link to="/join-rider" onClick={close} className="py-1.5 text-sm font-medium text-slate-700">
                రైడర్‌గా చేరండి (Join as Rider)
              </Link>
              <Link to="/quick-portal" onClick={close} className="py-1.5 text-sm font-semibold text-[#f26822]">
                📝 క్విక్ రిజిస్టర్ (Customer / Courier / Driver)
              </Link>
              <a
                href={`tel:+91${PHONE}`}
                onClick={close}
                className="mt-1 inline-flex items-center justify-center gap-2 rounded-lg bg-[#10B981] px-4 py-2.5 text-sm font-semibold text-white font-mono tabular-nums"
              >
                <Phone size={15} />
                Call {PHONE}
              </a>
            </div>
          </div>
        )}
      </header>

      {showInstallModal && !isInstalled && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="install-guide-title"
          data-testid="install-guide-modal"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          onClick={() => setShowInstallModal(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <img
                  src="/logo.png"
                  alt="Sspart Logo"
                  className="h-12 w-12 rounded-full border border-orange-200 bg-white object-contain shadow-sm shrink-0"
                />
                <div>
                  <h3 id="install-guide-title" className="font-display text-lg font-bold text-slate-900">
                    Sspart Courier యాప్ ఇన్స్టాల్
                  </h3>
                  <p className="text-xs font-medium text-slate-500">Install App on Home Screen</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowInstallModal(false)}
                aria-label="Close install instructions"
                data-testid="close-install-guide-button"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50 hover:text-slate-800 cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            <div className="mt-5 space-y-3">
              <div
                className={`rounded-xl border p-4 transition-colors ${
                  !isIOS
                    ? 'border-[#FF6B00] bg-orange-50/70'
                    : 'border-slate-200 bg-slate-50/80'
                }`}
              >
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-slate-900">
                  <Smartphone size={14} className="text-[#FF6B00] shrink-0" />
                  <span>Android (Chrome)</span>
                  <MoreVertical size={14} className="ml-auto text-slate-500 shrink-0" />
                </div>
                <p className="mt-2 text-sm font-medium leading-relaxed text-slate-800">
                  క్రోమ్ మెనూ (⋮) క్లిక్ చేసి{' '}
                  <span className="font-bold text-[#FF6B00]">&apos;Add to Home screen&apos;</span> లేదా{' '}
                  <span className="font-bold text-[#FF6B00]">&apos;Install app&apos;</span> సెలెక్ట్ చేసుకోండి.
                </p>
              </div>

              <div
                className={`rounded-xl border p-4 transition-colors ${
                  isIOS
                    ? 'border-[#FF6B00] bg-orange-50/70'
                    : 'border-slate-200 bg-slate-50/80'
                }`}
              >
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-slate-900">
                  <Smartphone size={14} className="text-[#10B981] shrink-0" />
                  <span>iPhone (Safari)</span>
                  <Share size={14} className="ml-auto text-slate-500 shrink-0" />
                </div>
                <p className="mt-2 text-sm font-medium leading-relaxed text-slate-800">
                  క్రింద ఉన్న Share బటన్ (📤) నొక్కి{' '}
                  <span className="font-bold text-[#FF6B00]">&apos;Add to Home Screen&apos;</span> పై క్లిక్ చేయండి.
                </p>
              </div>
            </div>

            <div className="mt-5 space-y-2.5">
              <button
                type="button"
                onClick={handleDirectModalInstall}
                data-testid="modal-direct-install-button"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#10B981] py-2.5 text-sm font-bold text-white transition-colors hover:bg-emerald-600 cursor-pointer"
              >
                <Download size={16} />
                ఇప్పుడే ఇన్స్టాల్ చేయండి (Direct Install)
              </button>

              {directPromptHint && (
                <p
                  data-testid="modal-direct-install-hint"
                  className="text-center text-xs font-medium text-slate-600"
                >
                  బ్రౌజర్ ఆటో-ప్రాంప్ట్ సిద్ధంగా లేదు — పై మెనూ స్టెప్స్ ద్వారా ఇన్‌స్టాల్ చేసుకోండి.
                </p>
              )}

              <button
                type="button"
                onClick={() => setShowInstallModal(false)}
                data-testid="modal-got-it-button"
                className="w-full rounded-lg bg-[#FF6B00] py-2.5 text-sm font-semibold text-white transition-colors hover:bg-orange-600 cursor-pointer"
              >
                సరే, అర్థమైంది (Got it)
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export function Footer({withStickyOffset = false}: {withStickyOffset?: boolean}) {
  return (
    <footer
      id="contact"
      className={`border-t border-slate-200 bg-slate-900 text-slate-300 ${
        withStickyOffset ? 'pb-16' : ''
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <Logo dark />
            <p className="mt-3 text-sm font-medium text-orange-400">{BUSINESS_INFO.brandTe}</p>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-400">
              Fast hyperlocal pickup &amp; delivery across {BUSINESS_INFO.areas.join(', ')}.
            </p>
            <p className="mt-2.5 text-xs text-slate-400">{BUSINESS_INFO.address}</p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href={`${WA}?text=${encodeURIComponent('నమస్తే Sspart Courier!')}`}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                data-testid="footer-social-whatsapp"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 text-slate-300 hover:border-[#10B981] hover:text-[#10B981] transition-colors"
              >
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                  <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.4 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.4l.9 2.1c.1.2.1.4 0 .6l-.4.6-.5.5c-.2.2-.3.4-.1.7.2.3.9 1.5 2 2.4 1.4 1.2 2.5 1.6 2.9 1.7.3.2.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2 1c.3.1.5.2.6.4 0 .1 0 .7-.2 1.2Z" />
                </svg>
              </a>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noreferrer"
                aria-label="Sspart Courier on Instagram"
                data-testid="footer-social-instagram"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 text-slate-300 hover:border-[#FF6B00] hover:text-[#FF6B00] transition-colors"
              >
                <Instagram size={16} />
              </a>
              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noreferrer"
                aria-label="Sspart Courier on Facebook"
                data-testid="footer-social-facebook"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 text-slate-300 hover:border-[#FF6B00] hover:text-[#FF6B00] transition-colors"
              >
                <Facebook size={16} />
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-2.5 text-sm">
            <span className="text-xs font-semibold tracking-wider text-slate-400">Explore</span>
            <a href="/#services" data-testid="footer-services-link" className="hover:text-white transition-colors">
              సేవలు (Services)
            </a>
            <a href="/#pricing" data-testid="footer-pricing-link" className="hover:text-white transition-colors">
              ధరలు (Rate Card)
            </a>
            <Link to="/track" data-testid="footer-track-link" className="hover:text-white transition-colors">
              ట్రాక్ (Track Parcel)
            </Link>
            <Link to="/rider" data-testid="footer-rider-board-link" className="hover:text-white transition-colors">
              రైడర్ ఆర్డర్లు (Rider Board)
            </Link>
            <a
              href="/courier_boy_app.html"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="footer-courier-boy-app-link"
              className="text-orange-400 hover:text-orange-300 transition-colors"
            >
              🛵 కొరియర్ బాయ్ యాప్ ఇక్కడ ఓపెన్ చేయండి / డౌన్లోడ్ చేసుకోండి
            </a>
            <Link to="/join-rider" className="hover:text-white transition-colors">
              రైడర్‌గా చేరండి (Join as Rider)
            </Link>
            <Link to="/driver-portal" data-testid="footer-driver-portal-link" className="text-orange-400 hover:text-orange-300 transition-colors">
              🔑 SSPART ఓనర్ &amp; డ్రైవర్ పోర్టల్ (Password Login)
            </Link>
            <Link to="/ridego-portal" data-testid="footer-ridego-portal-link" className="text-amber-400 hover:text-amber-300 transition-colors">
              🚖 RideGo సారధి డ్రైవర్ &amp; క్యాబ్ పోర్టల్
            </Link>
            <Link to="/quick-portal" data-testid="footer-quick-portal-link" className="text-orange-400 hover:text-orange-300 transition-colors">
              📝 S Spot &amp; RideGo రిజిస్టర్ పోర్టల్
            </Link>
            <a href="/#policy" data-testid="footer-policy-link" className="hover:text-white transition-colors">
              నిబంధనలు (Restricted Items)
            </a>
            <a href="/#about" data-testid="footer-about-link" className="hover:text-white transition-colors">
              మా గురించి (About Us)
            </a>
          </div>

          <div className="flex flex-col gap-2.5 text-sm">
            <span className="text-xs font-semibold tracking-wider text-slate-400">
              Helpline (హెల్ప్‌లైన్)
            </span>
            <a
              href={`tel:+91${PHONE}`}
              data-testid="footer-call-link"
              className="font-mono text-base font-bold text-[#FF6B00] tabular-nums hover:text-orange-400"
            >
              +91 {PHONE}
            </a>
            <span className="text-xs text-slate-400">{BUSINESS_INFO.hours}</span>
            <a
              href={`${WA}?text=${encodeURIComponent('నమస్తే Sspart Courier! నాకు డెలివరీ సహాయం కావాలి.')}`}
              target="_blank"
              rel="noreferrer"
              data-testid="footer-whatsapp-link"
              className="mt-1 inline-flex items-center gap-1.5 text-sm text-[#10B981] hover:text-emerald-400 transition-colors"
            >
              WhatsApp support <ArrowUpRight size={14} />
            </a>
            <Link
              to="/admin/login"
              data-testid="footer-admin-link"
              className="mt-2 text-xs text-slate-400 hover:text-white transition-colors"
            >
              Staff operations login
            </Link>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-slate-800 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Sspart Courier · Vanasthalipuram, Hyderabad</span>
          <span>Fast hyperlocal delivery in Telugu &amp; English</span>
        </div>
      </div>
    </footer>
  );
}

export function StickyCallBar() {
  return (
    <div
      data-testid="sticky-call-bar"
      className="fixed bottom-0 inset-x-0 z-30 border-t border-slate-200 bg-white/95 backdrop-blur-md"
    >
      <div className="mx-auto flex h-12 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <a
          href={`tel:+91${PHONE}`}
          data-testid="sticky-call-button"
          className="inline-flex flex-1 sm:flex-none items-center justify-center gap-2 rounded-lg bg-[#FF6B00] px-4 py-2 text-xs sm:text-sm font-bold text-white transition-colors hover:bg-orange-600 whitespace-nowrap font-mono tabular-nums"
        >
          <Phone size={15} />
          కాల్ చేసి ఆర్డర్ చేయండి: {PHONE}
        </a>
        <a
          href={`${WA}?text=${encodeURIComponent(
            'నమస్కారం Sspart Courier, నేను మీ వెబ్సైట్ ద్వారా ఆర్డర్ చేయాలనుకుంటున్నాను.'
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-[#25D366] px-4 py-2 text-xs font-bold text-white hover:bg-[#1ebe5d] whitespace-nowrap"
        >
          <MessageCircle size={14} className="shrink-0" />
          WhatsApp ఆర్డర్ ({PHONE})
          <ArrowUpRight size={14} />
        </a>
      </div>
    </div>
  );
}

export function FloatingActions() {
  return (
    <div className="fixed bottom-4 right-4 z-30 flex items-center gap-2">
      <a
        href={`${WA}?text=${encodeURIComponent('నమస్తే Sspart Courier! నాకు డెలివరీ సహాయం కావాలి.')}`}
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp Sspart Courier"
        data-testid="floating-whatsapp-button"
        className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#10B981] text-white shadow-lg transition-transform duration-150 hover:scale-105 hover:bg-emerald-600"
      >
        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
          <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.4 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.4l.9 2.1c.1.2.1.4 0 .6l-.4.6-.5.5c-.2.2-.3.4-.1.7.2.3.9 1.5 2 2.4 1.4 1.2 2.5 1.6 2.9 1.7.3.2.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2 1c.3.1.5.2.6.4 0 .1 0 .7-.2 1.2Z" />
        </svg>
      </a>
      <a
        href={`tel:+91${PHONE}`}
        aria-label="Call Sspart Courier"
        data-testid="floating-call-button"
        className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#FF6B00] text-white shadow-lg transition-transform duration-150 hover:scale-105 hover:bg-orange-600"
      >
        <Phone size={18} />
      </a>
    </div>
  );
}


export function InstallBottomBanner() {
  const {isInstallable, isInstalled, isIOS, install} = usePWAInstall();
  const [dismissed, setDismissed] = useState(false);

  if (isInstalled || dismissed) {
    return null;
  }

  if (!isInstallable && !isIOS) {
    return null;
  }

  const handleInstallClick = async () => {
    const result = await install();
    if (result === 'accepted') {
      setDismissed(true);
    }
  };

  return (
    <div
      data-testid="bottom-install-banner"
      role="region"
      aria-label="Install Sspart Courier App"
      className="fixed bottom-3 inset-x-2.5 sm:inset-x-auto sm:bottom-4 sm:left-4 z-40 sm:max-w-lg rounded-2xl border border-orange-200 bg-white/98 p-2.5 sm:p-3 shadow-xl backdrop-blur-md"
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
        <div className="flex items-center gap-2.5 min-w-0 flex-1">
          <span className="relative inline-block h-9 w-9 sm:h-10 sm:w-10 overflow-hidden rounded-full border border-orange-200 bg-[#fafaf6] shadow-xs shrink-0">
            <img
              src="/assets/aistudio/edited-photo__2__8d703393.jpg"
              alt="SSPART Courier Logo"
              className="absolute left-1/2 top-1/2 w-[235%] max-w-none -translate-x-1/2 -translate-y-[35%]"
            />
          </span>

          <div className="min-w-0 flex-1">
            <p className="text-xs sm:text-sm font-bold text-slate-900 leading-snug">
              Sspart యాప్ను మీ ఫోన్లో ఇన్స్టాల్ చేసుకోండి
            </p>
            {isInstallable ? (
              <p className="mt-0.5 text-[11px] font-medium text-slate-500 truncate">
                One-tap home screen app access
              </p>
            ) : (
              <p className="mt-0.5 text-[11px] font-medium text-[#FF6B00] leading-snug">
                Share బటన్ (📤) నొక్కి &apos;Add to Home Screen&apos; పై క్లిక్ చేయండి.
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={() => setDismissed(true)}
            aria-label="Close install banner"
            data-testid="dismiss-bottom-install-banner"
            className="inline-flex sm:hidden h-7 w-7 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-600 shrink-0 cursor-pointer"
          >
            <X size={15} />
          </button>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {isInstallable && (
            <button
              type="button"
              onClick={handleInstallClick}
              data-testid="bottom-install-app-button"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-1.5 rounded-xl bg-[#FF6B00] px-3 py-2 text-xs font-bold text-white shadow transition-colors hover:bg-orange-600 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download size={14} className="shrink-0" />
              <span>ఇప్పుడే ఇన్స్టాల్ చేయండి (Install App)</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setDismissed(true)}
            aria-label="Close install banner"
            className="hidden sm:inline-flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-600 shrink-0 cursor-pointer"
          >
            <X size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}

export function OfflineIndicator() {
  const isOnline = useOnlineStatus();
  if (isOnline) return null;

  return (
    <div className="fixed top-20 left-1/2 z-50 -translate-x-1/2 flex items-center gap-2 rounded-lg bg-[#FF6B00] px-3.5 py-2 text-xs font-semibold text-white shadow-md">
      <WifiOff size={14} />
      Offline Mode — Cached pages remain available.
    </div>
  );
}

export function Reveal({
  children,
  className = '',
  delay = 0,
  ...rest
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  'data-testid'?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{opacity: 0, y: 16}}
      whileInView={{opacity: 1, y: 0}}
      viewport={{once: true, amount: 0.1}}
      transition={{duration: 0.45, delay, ease: [0.16, 1, 0.3, 1]}}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
