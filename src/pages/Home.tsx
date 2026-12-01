import {useState} from 'react';
import type {FormEvent} from 'react';
import {Link} from 'react-router-dom';
import {
  ArrowUpRight,
  Bike,
  Car,
  Check,
  CheckCircle2,
  ClipboardList,
  Clock,
  Copy,
  MapPin,
  MessageCircle,
  Package,
  Phone,
  Scale,
  ShieldAlert,
  Truck,
  Zap,
} from 'lucide-react';
import {Footer, Nav, Reveal, WhatsAppButton} from '@/src/components/Chrome';
import {SmartLangInput, SmartLangTextarea} from '@/src/components/SmartLangInput';
import {useLanguage} from '@/src/context/LanguageContext';
import ApplianceRepairCard from '@/src/components/ApplianceRepairCard';
import AutoBrandingCard from '@/src/components/AutoBrandingCard';
import BikeRepairCard from '@/src/components/BikeRepairCard';
import CabAttachmentCard from '@/src/components/CabAttachmentCard';
import CarePetClinicCard from '@/src/components/CarePetClinicCard';
import CarMechanicCard from '@/src/components/CarMechanicCard';
import CarpenterServiceCard from '@/src/components/CarpenterServiceCard';
import CctvCameraServiceCard from '@/src/components/CctvCameraServiceCard';
import ElectricianServiceCard from '@/src/components/ElectricianServiceCard';
import InsuranceServicesCard from '@/src/components/InsuranceServicesCard';
import LadyBeauticianCard from '@/src/components/LadyBeauticianCard';
import LiveBookingPopup from '@/src/components/LiveBookingPopup';
import LocationPinModal from '@/src/components/LocationPinModal';
import type {MapCoords} from '@/src/components/LocationPinModal';
import MedicalAppointmentCard from '@/src/components/MedicalAppointmentCard';
import ModatiMuddaCard from '@/src/components/ModatiMuddaCard';
import MosquitoCurtainsCard from '@/src/components/MosquitoCurtainsCard';
import OrderModal from '@/src/components/OrderModal';
import OwnerToOwnerCarCard from '@/src/components/OwnerToOwnerCarCard';
import PackersMoversCard from '@/src/components/PackersMoversCard';
import PlumberServiceCard from '@/src/components/PlumberServiceCard';
import PromoOffersSection from '@/src/components/PromoOffersSection';
import RideGoTopCard from '@/src/components/RideGoTopCard';
import SofaRepairCard from '@/src/components/SofaRepairCard';
import SpecialFoodMenuCard from '@/src/components/SpecialFoodMenuCard';
import TechnicianAgreementBox from '@/src/components/TechnicianAgreementBox';
import TechnicianRatingCard from '@/src/components/TechnicianRatingCard';
import TelanganaSnacksCard from '@/src/components/TelanganaSnacksCard';
import TempCarDriverCard from '@/src/components/TempCarDriverCard';
import TransportServicesBanner from '@/src/components/TransportServicesBanner';
import TrustHighlightsBox from '@/src/components/TrustHighlightsBox';
import WeddingMandapEventsCard from '@/src/components/WeddingMandapEventsCard';
import WeldingTechnicianCard from '@/src/components/WeldingTechnicianCard';
import {
  API,
  BUSINESS_INFO,
  EV_SCOOTY_IMAGE,
  HERO_IMAGE,
  PHONE,
  WA,
  WHATSAPP_GROUP_URL,
  buildAdminInvoice,
  buildRiderSafeInvoice,
  expressServices,
  playOrderRingTone,
  policyItems,
  pricingRows,
  pushLiveBoyOrder,
  serviceGroups,
} from '@/src/site';
import type {ExpressServiceCategory} from '@/src/site';

function CategoryImage({
  src,
  alt,
  cropBottomWatermark = false,
}: {
  src: string;
  alt: string;
  cropBottomWatermark?: boolean;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="flex aspect-[4/3] w-full flex-col items-center justify-center bg-gradient-to-br from-orange-50 to-slate-100 text-slate-500">
        <Package size={28} className="text-[#FF6B00]" />
        <span className="mt-2 px-4 text-center text-xs font-medium">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`aspect-[4/3] w-full object-cover transition-transform duration-300 ${
        cropBottomWatermark
          ? 'object-[50%_22%] scale-[1.18] origin-top group-hover:scale-[1.21]'
          : 'group-hover:scale-[1.03]'
      }`}
    />
  );
}

const SPOTLIGHT_SERVICE_IDS = new Set([
  'modati-mudda',
  'telangana-snacks',
  'appliance-repair',
  'lady-beautician',
  'medical-appointments',
  'welding-technician',
  'plumber-service',
  'electrician-service',
  'carpenter-service',
  'sofa-repair',
  'car-mechanic',
  'bike-repair',
  'care-pet-clinic',
  'packers-movers',
  'insurance-services',
  'auto-hood-branding',
  'cctv-camera-service',
  'temp-car-driver',
  'cab-attachment-service',
  'owner-to-owner-car',
  'wedding-mandap-events',
  'mosquito-door-curtains',
  'special-food-menu',
]);

export default function Home() {
  const {lang} = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<ExpressServiceCategory | null>(null);
  const [preselectedModalItems, setPreselectedModalItems] = useState('');
  const [activeGroup, setActiveGroup] = useState<
    | 'all'
    | 'daily-food'
    | 'dry-fruits'
    | 'non-veg'
    | 'shopping-parts'
    | 'courier-parcel'
    | 'home-services'
  >('all');
  const [calcDistance, setCalcDistance] = useState<number>(3);
  const [calcWeight, setCalcWeight] = useState<number>(5);
  const [calcExpress, setCalcExpress] = useState<boolean>(false);
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);
  const [quickName, setQuickName] = useState('');
  const [quickPhone, setQuickPhone] = useState('');
  const [quickPickup, setQuickPickup] = useState('');
  const [quickItems, setQuickItems] = useState('');
  const [quickDrop, setQuickDrop] = useState('');
  const [quickAmount, setQuickAmount] = useState('');
  const [quickError, setQuickError] = useState('');
  const [mapModalMode, setMapModalMode] = useState<'pickup' | 'drop' | null>(null);
  const [pickupCoords, setPickupCoords] = useState<MapCoords | null>(null);
  const [dropCoords, setDropCoords] = useState<MapCoords | null>(null);
  const [distanceInfo, setDistanceInfo] = useState<{km: string; fare: number} | null>(null);
  const [quickSubmitting, setQuickSubmitting] = useState(false);
  const [quickTrackingId, setQuickTrackingId] = useState<string | null>(null);
  const [quickSubmittedName, setQuickSubmittedName] = useState('');
  const [quickOrderText, setQuickOrderText] = useState<string | null>(null);
  const [quickRiderInvoice, setQuickRiderInvoice] = useState<string | null>(null);
  const [quickAdminWaUrl, setQuickAdminWaUrl] = useState<string>(WHATSAPP_GROUP_URL);
  const [quickOrderCopied, setQuickOrderCopied] = useState(false);
  const [quickRiderCopied, setQuickRiderCopied] = useState(false);

  const computeDistanceAndFare = (pickup: MapCoords, drop: MapCoords) => {
    const R = 6371;
    const dLat = ((drop.lat - pickup.lat) * Math.PI) / 180;
    const dLon = ((drop.lng - pickup.lng) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((pickup.lat * Math.PI) / 180) *
        Math.cos((drop.lat * Math.PI) / 180) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const roadKm = Math.max(0.5, R * c * 1.25);
    const kmStr = roadKm.toFixed(1);

    // Sspart Courier pricing: ₹30 for first 3 km + ₹8 per additional km
    const totalFare = roadKm <= 3 ? 30 : 30 + Math.ceil((roadKm - 3) * 8);
    setDistanceInfo({km: kmStr, fare: totalFare});
    setQuickAmount(`₹${totalFare} (${kmStr} km)`);
  };

  const handleConfirmPin = (mode: 'pickup' | 'drop', coords: MapCoords, mapsLink: string) => {
    if (mode === 'pickup') {
      setPickupCoords(coords);
      setQuickPickup(mapsLink);
      if (dropCoords) {
        computeDistanceAndFare(coords, dropCoords);
      }
    } else {
      setDropCoords(coords);
      setQuickDrop(mapsLink);
      if (pickupCoords) {
        computeDistanceAndFare(pickupCoords, coords);
      }
    }
    setMapModalMode(null);
  };

  const sendOrderToWhatsAppGroup = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setQuickError('');

    const name = quickName.trim();
    const phone = quickPhone.trim();
    const pickup = quickPickup.trim();
    const items = quickItems.trim();
    const drop = quickDrop.trim();
    const amount = quickAmount.trim();

    if (!name || !phone || !pickup || !items || !drop) {
      setQuickError('దయచేసి అన్ని వివరాలను పూరించండి (Please fill in all required fields).');
      return;
    }

    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) {
      setQuickError(
        'దయచేసి సరైన 10 అంకెల ఫోన్ నంబర్ నమోదు చేయండి (Enter a valid 10-digit mobile number).'
      );
      return;
    }

    setQuickSubmitting(true);
    let trackingId: string | null = null;
    let serverFare: number | null = null;
    try {
      const res = await fetch(`${API}/pickup-requests`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          sender_name: name,
          phone,
          pickup_location: pickup,
          drop_location: drop,
          receiver_name: name,
          receiver_phone: phone,
          item_category: 'Quick Map Order',
          parcel_weight: 'Up to 10 kg',
          delivery_option: 'express',
          parcel_details: amount ? `${items} (Quoted: ${amount})` : items,
          terms_accepted: true,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        trackingId = data.tracking_id || null;
        serverFare = typeof data.fare === 'number' ? data.fare : null;
      }
    } catch {
      // Proceed smoothly to WhatsApp invoice handoff
    } finally {
      setQuickSubmitting(false);
    }

    const orderId = trackingId || `SSPOT-${Math.floor(1000 + Math.random() * 9000)}`;
    const resolvedAmount = amount || (serverFare !== null ? `₹${serverFare}` : '₹50+');

    const adminInvoice = buildAdminInvoice({
      orderId,
      customerName: name,
      customerPhone: phone,
      pickupLocation: pickup,
      dropLocation: drop,
      items,
      amount: resolvedAmount,
    });

    const riderSafeInvoice = buildRiderSafeInvoice({
      orderId,
      customerName: name,
      pickupLocation: pickup,
      dropLocation: drop,
      items,
      amount: resolvedAmount,
    });

    const officeWaUrl = `${WA}?text=${encodeURIComponent(adminInvoice)}`;

    setQuickTrackingId(trackingId);
    setQuickSubmittedName(name);
    setQuickOrderText(adminInvoice);
    setQuickRiderInvoice(riderSafeInvoice);
    setQuickAdminWaUrl(officeWaUrl);

    pushLiveBoyOrder({
      orderId,
      name,
      phone,
      pickup,
      drop,
      items,
    });
    playOrderRingTone();

    try {
      await navigator.clipboard.writeText(adminInvoice);
      setQuickOrderCopied(true);
      setTimeout(() => setQuickOrderCopied(false), 2500);
    } catch {
      // Clipboard unavailable
    }

    const link = document.createElement('a');
    link.href = officeWaUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const siteUrl = typeof window !== 'undefined' ? window.location.origin : '';
  const displayHost =
    typeof window !== 'undefined' ? window.location.host : 'sspartcourier.in';

  const copySiteLink = async () => {
    try {
      await navigator.clipboard.writeText(siteUrl);
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  const extraKm = Math.max(0, calcDistance - 3);
  const extraKg = Math.max(0, calcWeight - 5);
  const baseFare = 30 + extraKm * 8 + extraKg * 2;
  const estimatedFare = calcExpress ? baseFare + 20 : baseFare;

  const visibleGroups =
    activeGroup === 'all'
      ? serviceGroups
      : serviceGroups.filter((g) => g.id === activeGroup);

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Nav />

      <main id="home">
        {/* Clean White + Vibrant Orange Hero Section */}
        <section className="border-b border-slate-200 bg-white">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
            <div className="grid items-stretch gap-10 lg:grid-cols-12">
              <div className="flex flex-col justify-center lg:col-span-6">
                <p className="text-xs font-bold tracking-wide text-[#FF6B00]">
                  Sspart Courier &amp; Express Delivery · వనస్థలిపురం &amp; హైదరాబాద్
                </p>
                <h1 className="mt-3 font-display text-[clamp(2rem,4vw,3.35rem)] font-extrabold leading-[1.12] tracking-tight text-slate-900 text-balance">
                  Sspart - మీ ఇంటి వద్దకే తక్షణ డెలివరీ
                </h1>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-700">
                  {BUSINESS_INFO.taglineTe}
                </p>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-500">
                  Supermarket groceries, coconut water, farm eggs, tiffin &amp; meals, clothes,
                  medicines, mobile &amp; auto spare parts, gifts, parcel courier, and home hair
                  salon grooming.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href="#services"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#FF6B00] px-6 py-3 text-sm font-bold text-white shadow-sm transition-colors duration-150 hover:bg-orange-600 whitespace-nowrap"
                  >
                    ఇప్పుడే ఆర్డర్ చేయండి (Book Now)
                    <ArrowUpRight size={17} />
                  </a>
                  <WhatsAppButton label={`WhatsApp ఆర్డర్ (${PHONE})`} />
                  <Link
                    to="/track"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition-colors duration-150 hover:border-slate-400 hover:text-slate-900 whitespace-nowrap"
                  >
                    ట్రాక్ (Track)
                  </Link>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-slate-200 pt-5 text-xs text-slate-600">
                  <span className="font-mono font-bold text-[#FF6B00] tabular-nums">
                    ప్రారంభ ధర ₹30 / 3 km
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>06:00 AM – 10:00 PM Daily</span>
                  <span aria-hidden="true">·</span>
                  <span>{BUSINESS_INFO.areas.slice(0, 4).join(', ')}</span>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative h-full min-h-[250px] overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
                  {heroImgFailed ? (
                    <div className="flex h-full min-h-[280px] flex-col items-center justify-center bg-gradient-to-br from-orange-50 to-emerald-50 p-8 text-center">
                      <Truck size={42} className="text-[#FF6B00]" />
                      <p className="mt-3 font-display text-lg font-bold text-slate-900">
                        Sspart Express Delivery
                      </p>
                      <p className="mt-1 text-xs text-slate-600">
                        Vanasthalipuram &amp; East Hyderabad
                      </p>
                    </div>
                  ) : (
                    <img
                      src={HERO_IMAGE}
                      alt="Sspart Courier rider delivering parcels on a scooter"
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImgFailed(true)}
                      className="h-full w-full object-cover aspect-[16/9] lg:aspect-auto"
                    />
                  )}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 text-xs text-white">
                    <span className="inline-flex items-center gap-1.5 font-medium">
                      <MapPin size={14} className="text-[#FF6B00]" />
                      వనస్థలిపురం, LB నగర్, నాగోల్, హయత్‌నగర్
                    </span>
                    <span className="font-mono font-semibold text-emerald-300 tabular-nums">
                      Helpline: {PHONE}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Sspart Courier బ్యానర్ కింద వచ్చే RideGo Mobility కార్డ్ */}
        <RideGoTopCard />

        {/* ఎస్ స్పాట్ ట్రాన్స్పోర్ట్ సర్వీసెస్ బ్యానర్ */}
        <TransportServicesBanner />

        {/* వెబ్సైట్ ట్రస్ట్ & హైలైట్స్ బాక్స్ */}
        <TrustHighlightsBox />

        {/* మొదటి బుకింగ్ ఆఫర్, 24x7 ఎమర్జెన్సీ & రిఫర్ & ఎర్న్ */}
        <PromoOffersSection />

        {/* All Service Category Sections */}
        <section id="services" className="bg-slate-50/70 py-14 lg:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Reveal>
              <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
                <div>
                  <p className="text-xs font-bold tracking-wider text-[#FF6B00]">
                    మా పూర్తి సేవలు · ALL EXPRESS SERVICES
                  </p>
                  <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 text-balance sm:text-4xl">
                    మీకు కావాల్సిన సర్వీస్ ఎంచుకోండి
                  </h2>
                </div>

                {/* Section Filter Tabs */}
                <div
                  className="inline-flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-200 bg-white p-1"
                  data-testid="service-section-filters"
                >
                  {[
                    {id: 'all', label: 'అన్నీ (All 53)'},
                    {id: 'daily-food', label: 'ఫుడ్ & సరుకులు'},
                    {id: 'dry-fruits', label: 'డ్రై ఫ్రూట్స్'},
                    {id: 'non-veg', label: 'నాన్వెజ్'},
                    {id: 'shopping-parts', label: 'షాపింగ్ & స్పేర్ పార్ట్స్'},
                    {id: 'courier-parcel', label: 'కొరియర్ & పార్సెల్'},
                    {id: 'home-services', label: 'హోమ్ సర్వీసులు'},
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() =>
                        setActiveGroup(
                          tab.id as
                            | 'all'
                            | 'daily-food'
                            | 'dry-fruits'
                            | 'non-veg'
                            | 'shopping-parts'
                            | 'courier-parcel'
                            | 'home-services'
                        )
                      }
                      className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                        activeGroup === tab.id
                          ? 'bg-[#FF6B00] text-white'
                          : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>
            </Reveal>

            <div className="mt-10 space-y-14">
              {visibleGroups.map((group) => {
                const groupCards = expressServices.filter(
                  (s) => s.group === group.id && !SPOTLIGHT_SERVICE_IDS.has(s.id)
                );
                return (
                  <div key={group.id} data-testid={`service-section-${group.id}`}>
                    <div className="border-b border-slate-200 pb-4">
                      <p className="text-xs font-bold tracking-wider text-[#FF6B00]">
                        {group.kicker}
                      </p>
                      <div className="mt-1 flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                        <h3 className="font-display text-2xl font-extrabold text-slate-900">
                          {group.titleTe}{' '}
                          <span className="text-base font-semibold text-slate-500">
                            ({group.titleEn})
                          </span>
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-600">{group.subtitle}</p>
                      </div>
                    </div>

                    <div
                      className={
                        group.id === 'dry-fruits'
                          ? 'mt-6 grid grid-cols-2 gap-3.5 sm:gap-6'
                          : 'mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3'
                      }
                    >
                      {groupCards.map((service, idx) => {
                        const isDryFruit = group.id === 'dry-fruits';
                        return (
                          <Reveal key={service.id} delay={idx * 0.025}>
                            <article
                              data-testid={`service-card-${service.id}`}
                              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-shadow duration-150 hover:shadow-md"
                            >
                              <div className="overflow-hidden bg-slate-100">
                                <CategoryImage
                                  src={service.image}
                                  alt={`${service.titleTe} (${service.titleEn})`}
                                  cropBottomWatermark={service.id === 'jonna-rottelu'}
                                />
                              </div>

                              <div
                                className={`flex flex-1 flex-col ${
                                  isDryFruit ? 'p-3 sm:p-5' : 'p-5'
                                }`}
                              >
                                <span className="font-mono text-[11px] sm:text-xs font-semibold text-[#FF6B00] tabular-nums leading-snug">
                                  {service.no}. {service.titleEn}
                                </span>
                                <h4
                                  className={`mt-1 font-display font-bold text-slate-900 leading-snug ${
                                    isDryFruit ? 'text-base sm:text-xl' : 'text-xl'
                                  }`}
                                >
                                  {service.titleTe}
                                </h4>
                                {service.packInfo && (
                                  <span className="mt-1 text-[11px] sm:text-xs font-semibold text-[#10B981]">
                                    {service.packInfo}
                                  </span>
                                )}
                                <p
                                  className={`mt-1.5 sm:mt-2 flex-1 leading-relaxed text-slate-600 ${
                                    isDryFruit ? 'text-xs sm:text-sm' : 'text-sm'
                                  }`}
                                >
                                  {service.description}
                                </p>

                                <button
                                  type="button"
                                  onClick={() => {
                                    setPreselectedModalItems('');
                                    setSelectedCategory(service);
                                  }}
                                  data-testid={`book-now-${service.id}`}
                                  className={`mt-4 sm:mt-5 inline-flex w-full items-center justify-center gap-1.5 sm:gap-2 rounded-xl bg-gradient-to-br from-[#f97316] to-[#ea580c] font-bold text-white shadow-md shadow-orange-500/35 transition-all duration-150 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-orange-500/50 cursor-pointer ${
                                    isDryFruit
                                      ? 'px-2.5 sm:px-4 py-3 text-[11px] sm:text-base'
                                      : 'px-5 py-3.5 text-base'
                                  }`}
                                >
                                  <span>ఇప్పుడే బుక్ చేయండి (Book Now)</span>
                                  <ArrowUpRight size={17} className="shrink-0" />
                                </button>
                              </div>
                            </article>
                          </Reveal>
                        );
                      })}
                    </div>

                    {group.id === 'daily-food' && (
                      <>
                        <ModatiMuddaCard
                          onBookOrder={(itemsText) => {
                            const target =
                              expressServices.find((s) => s.id === 'modati-mudda') || null;
                            setPreselectedModalItems(itemsText);
                            setSelectedCategory(target);
                          }}
                        />
                        <TelanganaSnacksCard
                          onBookOrder={(itemsText) => {
                            const target =
                              expressServices.find((s) => s.id === 'telangana-snacks') || null;
                            setPreselectedModalItems(itemsText);
                            setSelectedCategory(target);
                          }}
                        />
                        <SpecialFoodMenuCard
                          onBookOrder={(itemsText) => {
                            const target =
                              expressServices.find((s) => s.id === 'special-food-menu') || null;
                            setPreselectedModalItems(itemsText);
                            setSelectedCategory(target);
                          }}
                        />
                      </>
                    )}

                    {group.id === 'courier-parcel' && (
                      <PackersMoversCard
                        onBookOrder={(selectedTypes) => {
                          const target =
                            expressServices.find((s) => s.id === 'packers-movers') || null;
                          setPreselectedModalItems(selectedTypes);
                          setSelectedCategory(target);
                        }}
                      />
                    )}

                    {group.id === 'home-services' && (
                      <>
                        <ApplianceRepairCard
                          onBookOrder={(servicesText) => {
                            const target =
                              expressServices.find((s) => s.id === 'appliance-repair') || null;
                            setPreselectedModalItems(servicesText);
                            setSelectedCategory(target);
                          }}
                        />
                        <LadyBeauticianCard
                          onBookOrder={(servicesText) => {
                            const target =
                              expressServices.find((s) => s.id === 'lady-beautician') || null;
                            setPreselectedModalItems(servicesText);
                            setSelectedCategory(target);
                          }}
                        />
                        <MedicalAppointmentCard
                          onBookOrder={(optionText) => {
                            const target =
                              expressServices.find((s) => s.id === 'medical-appointments') || null;
                            setPreselectedModalItems(optionText);
                            setSelectedCategory(target);
                          }}
                        />
                        <WeldingTechnicianCard
                          onBookOrder={(servicesText) => {
                            const target =
                              expressServices.find((s) => s.id === 'welding-technician') || null;
                            setPreselectedModalItems(servicesText);
                            setSelectedCategory(target);
                          }}
                        />
                        <PlumberServiceCard
                          onBookOrder={(servicesText) => {
                            const target =
                              expressServices.find((s) => s.id === 'plumber-service') || null;
                            setPreselectedModalItems(servicesText);
                            setSelectedCategory(target);
                          }}
                        />
                        <ElectricianServiceCard
                          onBookOrder={(servicesText) => {
                            const target =
                              expressServices.find((s) => s.id === 'electrician-service') || null;
                            setPreselectedModalItems(servicesText);
                            setSelectedCategory(target);
                          }}
                        />
                        <CarpenterServiceCard
                          onBookOrder={(servicesText) => {
                            const target =
                              expressServices.find((s) => s.id === 'carpenter-service') || null;
                            setPreselectedModalItems(servicesText);
                            setSelectedCategory(target);
                          }}
                        />
                        <SofaRepairCard
                          onBookOrder={(servicesText) => {
                            const target =
                              expressServices.find((s) => s.id === 'sofa-repair') || null;
                            setPreselectedModalItems(servicesText);
                            setSelectedCategory(target);
                          }}
                        />
                        <CarMechanicCard
                          onBookOrder={(servicesText) => {
                            const target =
                              expressServices.find((s) => s.id === 'car-mechanic') || null;
                            setPreselectedModalItems(servicesText);
                            setSelectedCategory(target);
                          }}
                        />
                        <BikeRepairCard
                          onBookOrder={(servicesText) => {
                            const target =
                              expressServices.find((s) => s.id === 'bike-repair') || null;
                            setPreselectedModalItems(servicesText);
                            setSelectedCategory(target);
                          }}
                        />
                        <CarePetClinicCard
                          onBookOrder={(servicesText) => {
                            const target =
                              expressServices.find((s) => s.id === 'care-pet-clinic') || null;
                            setPreselectedModalItems(servicesText);
                            setSelectedCategory(target);
                          }}
                        />
                        <InsuranceServicesCard
                          onBookOrder={(servicesText) => {
                            const target =
                              expressServices.find((s) => s.id === 'insurance-services') || null;
                            setPreselectedModalItems(servicesText);
                            setSelectedCategory(target);
                          }}
                        />
                        <AutoBrandingCard
                          onBookOrder={(selectedPackage) => {
                            const target =
                              expressServices.find((s) => s.id === 'auto-hood-branding') || null;
                            setPreselectedModalItems(selectedPackage);
                            setSelectedCategory(target);
                          }}
                        />
                        <CctvCameraServiceCard
                          onBookOrder={(selectedServices) => {
                            const target =
                              expressServices.find((s) => s.id === 'cctv-camera-service') || null;
                            setPreselectedModalItems(selectedServices);
                            setSelectedCategory(target);
                          }}
                        />
                        <TempCarDriverCard
                          onBookOrder={(selectedServices) => {
                            const target =
                              expressServices.find((s) => s.id === 'temp-car-driver') || null;
                            setPreselectedModalItems(selectedServices);
                            setSelectedCategory(target);
                          }}
                        />
                        <CabAttachmentCard
                          onBookOrder={(selectedVehicle) => {
                            const target =
                              expressServices.find((s) => s.id === 'cab-attachment-service') || null;
                            setPreselectedModalItems(selectedVehicle);
                            setSelectedCategory(target);
                          }}
                        />
                        <OwnerToOwnerCarCard
                          onBookOrder={(selectedDeal) => {
                            const target =
                              expressServices.find((s) => s.id === 'owner-to-owner-car') || null;
                            setPreselectedModalItems(selectedDeal);
                            setSelectedCategory(target);
                          }}
                        />
                        <WeddingMandapEventsCard
                          onBookOrder={(selectedServices) => {
                            const target =
                              expressServices.find((s) => s.id === 'wedding-mandap-events') || null;
                            setPreselectedModalItems(selectedServices);
                            setSelectedCategory(target);
                          }}
                        />
                        <MosquitoCurtainsCard
                          onBookOrder={(selectedFeatures) => {
                            const target =
                              expressServices.find((s) => s.id === 'mosquito-door-curtains') || null;
                            setPreselectedModalItems(selectedFeatures);
                            setSelectedCategory(target);
                          }}
                        />
                        <TechnicianAgreementBox />
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Transparent Pricing & Fare Estimator */}
        <section id="pricing" className="border-y border-slate-200 bg-white py-14 lg:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
              <div className="space-y-6 lg:col-span-7">
                <div
                  data-testid="rate-card-box"
                  className="rounded-[20px] border-2 border-slate-200 bg-white p-5 sm:p-7 shadow-sm"
                >
                  <p className="text-[13px] font-bold uppercase tracking-wider text-[#d97706]">
                    ధరల వివరాలు (Pricing Details)
                  </p>
                  <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 text-balance">
                    డెలివరీ చార్జీలు (Delivery Charges)
                  </h2>

                  <div className="mt-5 space-y-4">
                    {pricingRows.map((row) => {
                      const isGreen = row.tone === 'green';
                      return (
                        <div
                          key={row.label}
                          className={`rounded-[14px] border p-4 text-left ${
                            isGreen
                              ? 'border-[#bbf7d0] bg-[#f0fdf4]'
                              : 'border-[#fbcfe8] bg-[#fdf2f8]'
                          }`}
                        >
                          <div className="text-sm font-bold text-slate-700">{row.label}</div>
                          <div
                            className={`mt-1 font-mono text-[26px] font-extrabold tabular-nums ${
                              isGreen ? 'text-[#16a34a]' : 'text-[#ea580c]'
                            }`}
                          >
                            {row.value}
                            {row.unit && (
                              <span className="ml-1.5 text-base font-semibold text-slate-500">
                                {row.unit}
                              </span>
                            )}
                          </div>
                          <p className="mt-1 text-[13px] leading-relaxed text-slate-600">
                            {row.te}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Sspart Courier - 10kg Weight Limit & Pricing Notice */}
                <div
                  data-testid="weight-notice-card"
                  className="rounded-[20px] border-2 border-slate-200 bg-white p-5 sm:p-7 shadow-sm text-center"
                >
                  <p className="text-[13px] font-bold uppercase tracking-wider text-[#d97706]">
                    ముఖ్య గమనిక · Service Weight Policy
                  </p>
                  <h3 className="mt-1.5 font-display text-xl sm:text-2xl font-extrabold text-slate-900">
                    బరువు పరిమితి మరియు చార్జీల వివరాలు
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    మన Sspart Courier సర్వీసు ద్వారా గరిష్టంగా{' '}
                    <strong className="font-bold text-slate-900">
                      10 కిలోల (Up to 10 kg) వరకు మాత్రమే
                    </strong>{' '}
                    పార్సెల్స్ మరియు సరుకులు డెలివరీ చేయబడతాయి.
                  </p>

                  <div className="mt-4 rounded-xl border border-[#bbf7d0] bg-[#f0fdf4] p-4">
                    <div className="inline-flex items-center justify-center gap-1.5 text-sm font-bold text-[#16a34a]">
                      <Scale size={16} className="shrink-0" />
                      <span>గరిష్ట సర్వీసు పరిమితి: 10 kg వరకు మాత్రమే!</span>
                    </div>
                    <p className="mt-1.5 text-[13px] font-semibold leading-relaxed text-[#ea580c]">
                      <Zap size={14} className="mr-1 -mt-0.5 inline-block shrink-0" />
                      5 కేజీల వరకు బేసిక్ రేటు వర్తిస్తుంది. ఆపై బరువు పెరిగే కొద్దీ ప్రతి అదనపు కిలోకి{' '}
                      <strong className="font-extrabold">+₹2</strong> ఎక్స్ట్రా అవుతుంది.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8 lg:col-span-5">
                <p className="text-xs font-bold tracking-wider text-[#10B981]">
                  Fare Estimator (ధర అంచనా)
                </p>
                <h3 className="mt-1.5 font-display text-xl font-bold text-slate-900">
                  దూరం &amp; బరువు ప్రకారం డెలివరీ చార్జ్
                </h3>

                <div className="mt-6">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-600">దూరం (Distance)</span>
                    <span className="font-mono font-bold text-slate-900 tabular-nums">
                      {calcDistance} km
                    </span>
                  </div>
                  <div className="mt-3 grid grid-cols-5 gap-2">
                    {[3, 5, 8, 10, 15].map((km) => (
                      <button
                        key={km}
                        type="button"
                        onClick={() => setCalcDistance(km)}
                        className={`rounded-lg py-2 font-mono text-xs font-bold tabular-nums transition-colors cursor-pointer ${
                          calcDistance === km
                            ? 'bg-[#FF6B00] text-white'
                            : 'border border-slate-300 bg-white text-slate-700 hover:border-slate-400'
                        }`}
                      >
                        {km} km
                      </button>
                    ))}
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={30}
                    value={calcDistance}
                    aria-label="Distance in kilometers"
                    onChange={(e) => setCalcDistance(Number(e.target.value))}
                    className="mt-4 w-full accent-[#FF6B00] cursor-pointer"
                  />
                  <div className="mt-1 flex justify-between font-mono text-[11px] text-slate-400 tabular-nums">
                    <span>1 km</span>
                    <span>15 km</span>
                    <span>30 km</span>
                  </div>
                </div>

                <div className="mt-5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-600">బరువు (Weight · Max 10 kg)</span>
                    <span className="font-mono font-bold text-slate-900 tabular-nums">
                      {calcWeight} kg
                    </span>
                  </div>
                  <div className="mt-2.5 grid grid-cols-5 gap-2">
                    {[1, 3, 5, 8, 10].map((kg) => (
                      <button
                        key={kg}
                        type="button"
                        onClick={() => setCalcWeight(kg)}
                        className={`rounded-lg py-2 font-mono text-xs font-bold tabular-nums transition-colors cursor-pointer ${
                          calcWeight === kg
                            ? 'bg-[#16a34a] text-white'
                            : 'border border-slate-300 bg-white text-slate-700 hover:border-slate-400'
                        }`}
                      >
                        {kg} kg
                      </button>
                    ))}
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={10}
                    value={calcWeight}
                    aria-label="Weight in kilograms"
                    onChange={(e) => setCalcWeight(Number(e.target.value))}
                    className="mt-3 w-full accent-[#16a34a] cursor-pointer"
                  />
                  <div className="mt-1 flex justify-between font-mono text-[11px] text-slate-400 tabular-nums">
                    <span>1 kg</span>
                    <span>5 kg (Base)</span>
                    <span>10 kg (+₹2/kg)</span>
                  </div>
                </div>

                <div className="mt-5">
                  <span className="block text-sm text-slate-600">డెలివరీ రకం (Speed)</span>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setCalcExpress(false)}
                      className={`rounded-lg px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                        !calcExpress
                          ? 'bg-slate-900 text-white'
                          : 'border border-slate-300 bg-white text-slate-700 hover:border-slate-400'
                      }`}
                    >
                      Standard same-day
                    </button>
                    <button
                      type="button"
                      onClick={() => setCalcExpress(true)}
                      className={`rounded-lg px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                        calcExpress
                          ? 'bg-slate-900 text-white'
                          : 'border border-slate-300 bg-white text-slate-700 hover:border-slate-400'
                      }`}
                    >
                      Express (+₹20)
                    </button>
                  </div>
                </div>

                <div className="mt-6 flex items-baseline justify-between border-t border-slate-200 pt-5">
                  <div>
                    <span className="block text-xs text-slate-500">అంచనా ధర (Estimated fare)</span>
                    <span className="text-xs font-mono text-slate-500 tabular-nums">
                      {calcDistance <= 3 ? '3 km (₹30)' : `₹30 + ${extraKm}km×₹8`}
                      {extraKg > 0 ? ` + ${extraKg}kg×₹2` : ' · ≤5 kg base'}
                    </span>
                  </div>
                  <strong className="font-mono text-3xl font-extrabold text-[#10B981] tabular-nums">
                    ₹{estimatedFare}
                  </strong>
                </div>

                <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedCategory(
                        expressServices.find((s) => s.id === 'custom-parcel') || expressServices[0]
                      )
                    }
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#FF6B00] px-4 py-3 text-sm font-bold text-white hover:bg-orange-600 transition-colors"
                  >
                    ఇప్పుడే బుక్ చేయండి
                    <ArrowUpRight size={15} />
                  </button>
                  <a
                    href={`tel:+91${PHONE}`}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-100 font-mono tabular-nums"
                  >
                    <Phone size={15} />
                    {PHONE}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Restricted Items Policy */}
        <section id="policy" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-10">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#FF6B00]">
                  <ShieldAlert size={14} />
                  భద్రతా నిబంధనలు · SAFETY POLICY
                </p>
                <h2 className="mt-1.5 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
                  మేము తీసుకెళ్లని వస్తువులు (Restricted Items)
                </h2>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
                <Clock size={14} />
                Verified at pickup for safety
              </span>
            </div>

            <div className="mt-7 grid gap-6 sm:grid-cols-2">
              {policyItems.map(([title, desc]) => (
                <div key={title} className="border-t border-slate-200 pt-4">
                  <h3 className="text-sm font-bold text-slate-900">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About Us: Founder Story & Community Promise */}
        <section id="about" className="mx-auto max-w-6xl px-4 pb-14 sm:px-6">
          <Reveal>
            <div
              data-testid="about-section"
              className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-10"
            >
              <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
                <div className="lg:col-span-7">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#FF6B00]">
                    మా గురించి · ABOUT US &amp; OUR STORY
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-slate-900 text-balance sm:text-3xl">
                    Every great initiative is born out of a real-life challenge.
                  </h2>
                  <div className="mt-4 max-w-[65ch] space-y-3.5 text-sm sm:text-[15px] leading-relaxed text-slate-700">
                    <p>
                      It all started on a day when I fell ill with a sudden fever and had to visit
                      the hospital. Once I reached there, I urgently needed a few essential items.
                      However, since my home was quite far away, there was no one immediately
                      available to bring them to me. In that moment of helplessness, a strong
                      thought crossed my mind:{' '}
                      <span className="font-semibold text-slate-900">
                        &ldquo;How wonderful would it be if someone could quickly deliver these
                        essential supplies right when we need them?&rdquo;
                      </span>
                    </p>
                    <p>
                      That experience opened my eyes to the struggles faced by many in our
                      community. Especially vulnerable individuals—such as elderly citizens, young
                      children, and women staying at home—often find themselves unable to step out
                      easily, especially when hospitals or stores are far away, or when they are
                      unfamiliar with how to travel or manage things on their own.
                    </p>
                    <p>
                      This inspired a deeper purpose: to build a reliable service that helps people
                      in need while simultaneously creating employment opportunities—serving society
                      and generating meaningful livelihoods at the same time. Driven by this vision,
                      I gathered a passionate group of like-minded individuals, brainstormed
                      solutions, and built this platform to serve you every single day.
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-emerald-200 bg-emerald-50/60 p-6 sm:p-7">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#16a34a]">
                      మా వాగ్దానం · OUR PROMISE
                    </p>
                    <blockquote className="mt-3 font-display text-lg sm:text-xl font-bold leading-snug text-slate-900">
                      &ldquo;We promise to deliver your essentials quickly, reliably, and
                      responsibly right when you need them the most. Through our platform, we are
                      committed to serving our community while empowering local youth with
                      meaningful employment opportunities.&rdquo;
                    </blockquote>
                  </div>

                  <div className="mt-6 space-y-3 border-t border-emerald-200/80 pt-5">
                    <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                      <CheckCircle2 size={16} className="mt-0.5 text-[#16a34a] shrink-0" />
                      <span>
                        Support for elderly citizens, families at hospitals, and households across
                        our neighborhood
                      </span>
                    </div>
                    <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                      <CheckCircle2 size={16} className="mt-0.5 text-[#16a34a] shrink-0" />
                      <span>
                        Dignified local livelihoods empowering young riders in East Hyderabad
                      </span>
                    </div>
                    <div className="pt-2 flex flex-col gap-2">
                      <Link
                        to="/join-rider"
                        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#FF6B00] hover:underline"
                      >
                        <span>రైడర్‌గా మా టీమ్‌లో చేరండి (Join Local Youth Fleet)</span>
                        <ArrowUpRight size={15} />
                      </Link>
                      <a
                        href="/courier_boy_app.html"
                        target="_blank"
                        rel="noopener noreferrer"
                        data-testid="about-courier-boy-app-link"
                        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#1f6cb0] hover:underline"
                      >
                        <span>🛵 కొరియర్ బాయ్ యాప్ ఇక్కడ ఓపెన్ చేయండి / డౌన్లోడ్ చేసుకోండి</span>
                        <ArrowUpRight size={15} />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        {/* EV Vehicle & Scooty Rentals Section with Application Link */}
        <section
          id="ev-scooty-rentals"
          className="bg-[#f8fafc] py-12 px-4 sm:px-6 mb-12 border-y border-slate-200"
        >
          <div className="mx-auto max-w-5xl grid gap-6 md:grid-cols-2 items-stretch">
            {/* Card 1: New Vehicles Purchase & EV Application */}
            <Reveal>
              <div
                data-testid="ev-vehicle-rentals-card"
                className="flex h-full flex-col justify-between overflow-hidden rounded-[24px] border-2 border-slate-200 bg-white px-5 py-8 shadow-lg text-center"
              >
                <div>
                  <div className="mx-auto mb-3 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                    <Car size={26} />
                  </div>
                  <p className="text-sm font-bold uppercase tracking-wide text-[#2563eb]">
                    RideGo Mobility &amp; EV Hub
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-extrabold leading-snug tracking-tight text-slate-900">
                    కొత్త EV వెహికల్స్ కొనుగోలు చేయండి
                  </h2>
                  <p className="mt-3 text-[15px] font-semibold leading-relaxed text-slate-600">
                    తక్కువ డౌన్ పేమెంట్ మరియు సులభమైన ఈఎంఐ (EMI) ఆప్షన్లతో
                    <br />
                    <span className="text-[13px] font-normal text-slate-500">
                      కొత్త ఎలక్ట్రిక్ వెహికల్స్‌ను ఇప్పుడే సొంతం చేసుకోండి!
                    </span>
                  </p>
                </div>

                <div className="mt-6 border-t border-slate-100 pt-5">
                  <a
                    href="https://www.ridegoev.com/apply"
                    target="_blank"
                    rel="noreferrer"
                    data-testid="ev-vehicle-apply-button"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-br from-[#2563eb] to-[#1d4ed8] px-5 py-3.5 text-[15px] font-bold text-white shadow-lg shadow-blue-600/30 transition-transform duration-150 hover:-translate-y-0.5"
                  >
                    <ClipboardList size={18} className="shrink-0" />
                    <span>కొత్త వెహికల్ కోసం ఇక్కడ అప్లై చేయండి</span>
                  </a>
                </div>
              </div>
            </Reveal>

            {/* Card 2: EV Scooty Rentals */}
            <Reveal delay={0.05}>
              <div
                data-testid="ev-scooty-rentals-section"
                className="flex h-full flex-col overflow-hidden rounded-[20px] border-2 border-[#a7f3d0] bg-white shadow-md text-center"
              >
                <div className="px-6 pt-7 pb-3">
                  <div className="mb-2 flex items-center justify-center gap-2">
                    <span className="inline-flex items-center gap-1 rounded-md bg-[#059669] px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
                      <Bike size={14} />
                      ప్రత్యేక ఆఫర్
                    </span>
                  </div>
                  <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#064e3b]">
                    EV స్కూటీ అద్దెలు (EV Scooty Rentals)
                  </h2>
                  <p className="mt-2 text-sm text-slate-600">
                    డెలివరీ రైడర్లు మరియు పార్సెల్ బాయ్స్ కోసం ప్రత్యేకంగా!
                  </p>
                </div>

                <div className="mx-6 mt-2 overflow-hidden rounded-xl border border-emerald-100 bg-gradient-to-b from-slate-50 to-white px-3 py-2">
                  <img
                    src={EV_SCOOTY_IMAGE}
                    alt="EV Scooty Rentals - RideGo Mobility"
                    className="mx-auto max-h-44 w-full object-contain"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between px-6 pt-5 pb-7">
                  <ul className="mx-auto mb-6 inline-block space-y-2.5 text-left">
                    <li className="flex items-center gap-2.5 text-sm font-semibold text-slate-700">
                      <Zap size={16} className="text-[#059669] shrink-0" />
                      <span>రోజువారీ మరియు నెలవారీ అద్దె ప్రాతిపదికన</span>
                    </li>
                    <li className="flex items-center gap-2.5 text-sm font-semibold text-slate-700">
                      <Zap size={16} className="text-[#059669] shrink-0" />
                      <span>పెట్రోల్ ఖర్చు లేదు - పూర్తి సేవింగ్స్</span>
                    </li>
                    <li className="flex items-center gap-2.5 text-sm font-semibold text-slate-700">
                      <Zap size={16} className="text-[#059669] shrink-0" />
                      <span>డెలివరీ రైడర్లకు తక్షణ సపోర్ట్</span>
                    </li>
                  </ul>

                  <div className="space-y-3">
                    <a
                      href="https://ridepe.app/#join"
                      target="_blank"
                      rel="noreferrer"
                      data-testid="ev-scooty-apply-button"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-br from-[#059669] to-[#047857] px-5 py-3.5 text-[15px] font-bold text-white shadow-md shadow-emerald-600/25 transition-transform duration-150 hover:-translate-y-0.5"
                    >
                      <ClipboardList size={18} className="shrink-0" />
                      <span>EV స్కూటీ కోసం అప్లై చేయండి (Apply Here)</span>
                    </a>

                    <a
                      href={`${WA}?text=${encodeURIComponent(
                        'Hello, I want to rent an EV Scooty'
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      data-testid="ev-scooty-whatsapp-button"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-slate-300 bg-slate-100 px-5 py-3 text-sm font-semibold text-slate-900 transition-transform duration-150 hover:-translate-y-0.5 hover:bg-slate-200/70"
                    >
                      <MessageCircle size={17} className="text-[#059669] shrink-0" />
                      <span>స్కూటీ రెంట్ కోసం WhatsApp చేయండి</span>
                    </a>

                    <a
                      href="/courier_boy_app.html"
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid="courier-boy-app-button"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-5 py-3 text-xs sm:text-sm font-bold text-[#c2410c] transition-colors duration-150 hover:bg-orange-100"
                    >
                      <span>🛵 కొరియర్ బాయ్ యాప్ ఇక్కడ ఓపెన్ చేయండి / డౌన్లోడ్ చేసుకోండి</span>
                      <ArrowUpRight size={15} className="shrink-0" />
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Sspart Courier - Order Form with GPS Map Location & WhatsApp Group */}
        <section
          id="quick-order"
          className="bg-[#f8fafc] py-12 px-4 sm:px-6 border-t border-slate-200"
        >
          <Reveal>
            <div
              data-testid="quick-whatsapp-order-card"
              className="mx-auto w-full max-w-[480px] rounded-[24px] border-2 border-slate-200 bg-white px-5 py-8 sm:px-7 shadow-lg text-center"
            >
              <p className="text-[13px] font-bold uppercase tracking-wider text-[#d97706]">
                తక్షణ ఆర్డర్ &amp; ఇన్వైస్ · Booking &amp; Invoice
              </p>
              <h2 className="mt-2 font-display text-2xl font-extrabold leading-snug tracking-tight text-slate-900">
                Sspart Courier &amp; Delivery
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                వేడి వేడి జొన్న రొట్టెలు &amp; పార్సెల్ డెలివరీ (మ్యాప్ లొకేషన్‌తో)
              </p>

              <form
                id="mapOrderForm"
                onSubmit={sendOrderToWhatsAppGroup}
                data-testid="quick-whatsapp-order-form"
                className="mt-5 space-y-4 border-t border-slate-100 pt-5 text-left"
              >
                <div
                  data-testid="home-typing-mode-hint"
                  className={`rounded-lg border-l-4 px-3 py-2 text-[11px] sm:text-xs font-semibold ${
                    lang === 'te'
                      ? 'border-[#2e7d32] bg-[#e8f5e9] text-[#2e7d32]'
                      : 'border-[#1565c0] bg-[#e3f2fd] text-[#1565c0]'
                  }`}
                >
                  {lang === 'te'
                    ? '⌨️ తెలుగు టైపింగ్ ఆన్లో ఉంది: ఇంగ్లీష్లో టైప్ చేసి Space నొక్కితే తెలుగులోకి మారుతుంది.'
                    : '⌨️ English Typing Mode is ON: Type directly in English.'}
                </div>

                <div>
                  <label
                    htmlFor="customerName"
                    className="mb-1.5 block text-[13px] font-semibold text-slate-700"
                  >
                    1. కస్టమర్ పేరు (Customer Name) *
                  </label>
                  <SmartLangInput
                    type="text"
                    id="customerName"
                    required
                    value={quickName}
                    onValueChange={setQuickName}
                    placeholder={lang === 'te' ? 'ఉదా: ramesh + Space → రమేష్' : 'e.g. Ramesh'}
                    data-testid="quick-order-name"
                    className="w-full rounded-[10px] border border-slate-300 px-3.5 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#d35400] focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="customerPhone"
                    className="mb-1.5 block text-[13px] font-semibold text-slate-700"
                  >
                    2. కస్టమర్ ఫోన్ నంబర్ (Phone Number) *
                  </label>
                  <input
                    type="tel"
                    id="customerPhone"
                    required
                    value={quickPhone}
                    onChange={(e) => setQuickPhone(e.target.value)}
                    placeholder="ఉదా: 9876543210"
                    data-testid="quick-order-phone"
                    className="w-full rounded-[10px] border border-slate-300 px-3.5 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#d35400] focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="pickupLocation"
                    className="mb-1.5 block text-[13px] font-semibold text-slate-700"
                  >
                    3. పిక్అప్ లొకేషన్ (ఎక్కడి నుండి / Map Link) *
                  </label>
                  <div className="flex gap-2">
                    <SmartLangInput
                      type="text"
                      id="pickupLocation"
                      required
                      value={quickPickup}
                      onValueChange={setQuickPickup}
                      placeholder={
                        lang === 'te'
                          ? 'ఉదా: ఎల్బీనగర్ / వనస్థలిపురం లేదా మ్యాప్ నొక్కండి'
                          : 'e.g. LB Nagar / Vanasthalipuram or tap Map'
                      }
                      data-testid="quick-order-pickup"
                      className="min-w-0 flex-1 rounded-[10px] border border-slate-300 px-3.5 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#d35400] focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                    />
                    <button
                      type="button"
                      onClick={() => setMapModalMode('pickup')}
                      data-testid="quick-order-pickup-gps"
                      className="inline-flex shrink-0 items-center gap-1 rounded-[10px] border border-blue-200 bg-[#eef5ff] px-3 text-[13px] font-bold text-[#0d47a1] whitespace-nowrap transition-colors hover:bg-[#dceaff] cursor-pointer"
                    >
                      <MapPin size={14} className="shrink-0" />
                      <span>లైవ్ మ్యాప్</span>
                    </button>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="dropLocation"
                    className="mb-1.5 block text-[13px] font-semibold text-slate-700"
                  >
                    4. డ్రాప్ లొకేషన్ (ఎక్కడికి / Map Link) *
                  </label>
                  <div className="flex gap-2">
                    <SmartLangInput
                      type="text"
                      id="dropLocation"
                      required
                      value={quickDrop}
                      onValueChange={setQuickDrop}
                      placeholder={
                        lang === 'te'
                          ? 'ఉదా: హైటెక్ సిటీ / పిన్ సెట్ చేయండి'
                          : 'e.g. Hitech City or set Pin'
                      }
                      data-testid="quick-order-drop"
                      className="min-w-0 flex-1 rounded-[10px] border border-slate-300 px-3.5 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#d35400] focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                    />
                    <button
                      type="button"
                      onClick={() => setMapModalMode('drop')}
                      data-testid="quick-order-drop-gps"
                      className="inline-flex shrink-0 items-center gap-1 rounded-[10px] border border-blue-200 bg-[#eef5ff] px-3 text-[13px] font-bold text-[#0d47a1] whitespace-nowrap transition-colors hover:bg-[#dceaff] cursor-pointer"
                    >
                      <MapPin size={14} className="shrink-0" />
                      <span>పిన్ సెట్</span>
                    </button>
                  </div>
                  {distanceInfo && (
                    <div
                      id="distanceInfo"
                      data-testid="quick-order-distance-badge"
                      className="mt-2 rounded-lg border border-emerald-200 bg-[#e8f5e9] px-3 py-2 text-xs font-bold text-[#1b5e20] tabular-nums"
                    >
                      📏 అంచనా దూరం: {distanceInfo.km} కి.మీ | డెలివరీ ఛార్జీ: ₹{distanceInfo.fare}
                    </div>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="itemDetails"
                    className="mb-1.5 block text-[13px] font-semibold text-slate-700"
                  >
                    5. ఐటెమ్స్ వివరాలు (Items / Parcel Details) *
                  </label>
                  <SmartLangTextarea
                    id="itemDetails"
                    rows={2}
                    required
                    value={quickItems}
                    onValueChange={setQuickItems}
                    placeholder={
                      lang === 'te'
                        ? 'ఉదా: 10 జొన్న రొట్టెలు / డాక్యుమెంట్స్ / 5kg బియ్యం'
                        : 'e.g. 10 Jonna Rotis / Documents / 5kg Rice'
                    }
                    data-testid="quick-order-items"
                    className="w-full rounded-[10px] border border-slate-300 px-3.5 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#d35400] focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="orderAmount"
                    className="mb-1.5 block text-[13px] font-semibold text-slate-700"
                  >
                    6. డెలివరీ ఛార్జీ / మొత్తం (₹ Amount)
                  </label>
                  <input
                    type="text"
                    id="orderAmount"
                    value={quickAmount}
                    onChange={(e) => setQuickAmount(e.target.value)}
                    placeholder="ఉదా: ₹150 (లొకేషన్ పిన్ పెడితే ఆటోమేటిక్గా వస్తుంది)"
                    data-testid="quick-order-amount"
                    className="w-full rounded-[10px] border border-slate-300 px-3.5 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#d35400] focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                  />
                </div>

                {quickError && (
                  <p
                    role="alert"
                    data-testid="quick-order-error"
                    className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700"
                  >
                    {quickError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={quickSubmitting}
                  data-testid="quick-order-submit"
                  className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-br from-[#25d366] to-[#128c7e] px-5 py-3.5 text-[15px] font-bold text-white shadow-lg shadow-emerald-500/30 transition-transform duration-150 hover:-translate-y-0.5 disabled:opacity-60 cursor-pointer"
                >
                  <MessageCircle size={18} className="shrink-0" />
                  <span>
                    {quickSubmitting
                      ? 'బుకింగ్ & ఇన్వైస్ సిద్ధమవుతోంది…'
                      : '✅ బుక్ చేసి ఆఫీస్ ఇన్వైస్ పంపండి'}
                  </span>
                </button>
              </form>

              {quickOrderText && (
                <div
                  id="invoiceBox"
                  data-testid="quick-order-group-notice"
                  className="mt-5 rounded-xl border border-dashed border-[#d35400] bg-[#fff9f2] p-4 text-left text-xs text-slate-800 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-bold text-[#9a3412]">
                      ధన్యవాదాలు {quickSubmittedName}! ఆఫీస్ ఇన్వైస్ &amp; రైడర్ బోర్డ్ ఆర్డర్ సిద్ధం.
                    </p>
                    {quickTrackingId && (
                      <Link
                        to={`/track?id=${quickTrackingId}`}
                        className="font-bold text-[#FF6B00] hover:underline"
                      >
                        ట్రాక్: {quickTrackingId} →
                      </Link>
                    )}
                  </div>

                  <pre className="whitespace-pre-wrap rounded-lg bg-white p-3 font-sans text-[12px] leading-relaxed text-slate-900 border border-amber-200/80">
                    {quickOrderText}
                  </pre>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={async () => {
                        try {
                          await navigator.clipboard.writeText(quickOrderText);
                          setQuickOrderCopied(true);
                          setTimeout(() => setQuickOrderCopied(false), 2000);
                        } catch {
                          // Clipboard unavailable
                        }
                      }}
                      className="inline-flex items-center gap-1 rounded-lg border border-amber-300 bg-white px-2.5 py-1.5 font-semibold text-amber-950 hover:bg-amber-50 cursor-pointer"
                    >
                      {quickOrderCopied ? <Check size={12} /> : <Copy size={12} />}
                      {quickOrderCopied ? 'ఇన్వైస్ కాపీ అయింది' : 'ఆఫీస్ ఇన్వైస్ కాపీ'}
                    </button>
                    <a
                      href={quickAdminWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg bg-[#25D366] px-3 py-1.5 font-bold text-white hover:bg-[#1ebe57]"
                    >
                      <span>ఆఫీస్ WhatsApp కు పంపు</span>
                      <ArrowUpRight size={13} />
                    </a>
                  </div>

                  {quickRiderInvoice && (
                    <div className="border-t border-amber-200/90 pt-3 space-y-2">
                      <a
                        href={`https://api.whatsapp.com/send?text=${encodeURIComponent(
                          quickRiderInvoice
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-testid="send-to-rider-group-btn"
                        className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#007bff] px-4 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#0056b3]"
                      >
                        <span>🛵 రైడర్ల గ్రూప్కు పంపు (కస్టమర్ నంబర్ లేకుండా)</span>
                        <ArrowUpRight size={15} />
                      </a>
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-600">
                        <span>కస్టమర్ ఫోన్ నంబర్ హైడ్ చేయబడింది (Office Bridge: {PHONE})</span>
                        <button
                          type="button"
                          onClick={async () => {
                            try {
                              await navigator.clipboard.writeText(quickRiderInvoice);
                              setQuickRiderCopied(true);
                              setTimeout(() => setQuickRiderCopied(false), 2000);
                            } catch {
                              // Clipboard unavailable
                            }
                          }}
                          className="inline-flex items-center gap-1 font-semibold text-blue-700 hover:underline cursor-pointer"
                        >
                          {quickRiderCopied ? <Check size={11} /> : <Copy size={11} />}
                          {quickRiderCopied ? 'కాపీ అయింది' : 'రైడర్ మెసేజ్ కాపీ'}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}

              <p className="mt-4 text-xs text-slate-500">
                📞 ఆఫీస్ హెల్ప్లైన్:{' '}
                <a href={`tel:+91${PHONE}`} className="font-bold text-slate-800 hover:underline">
                  {PHONE}
                </a>
              </p>

              <div
                data-testid="quick-share-card"
                className="mt-6 flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3 text-left"
              >
                <div className="min-w-0 flex-1">
                  <span className="block text-[11px] font-medium text-slate-500">
                    అధికారిక వెబ్సైట్ లింక్
                  </span>
                  <span className="block truncate font-mono text-xs sm:text-sm font-semibold text-[#FF6B00]">
                    {displayHost}
                  </span>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={copySiteLink}
                    data-testid="copy-site-link-button"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
                  >
                    {linkCopied ? <Check size={13} className="text-[#10B981]" /> : <Copy size={13} />}
                    {linkCopied ? 'కాపీ అయింది' : 'లింక్ కాపీ'}
                  </button>
                  <a
                    href="#services"
                    className="rounded-lg bg-[#FF6B00] px-3.5 py-2 text-xs font-bold text-white hover:bg-orange-600 transition-colors"
                  >
                    ఓపెన్ చేయండి
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        {/* Customer Technician Rating & Reviews Section */}
        <section
          id="ratings"
          aria-label="Technician Ratings"
          className="border-t border-slate-200 bg-[#F8FAFC] py-12 px-4 sm:px-6"
        >
          <div className="mx-auto max-w-6xl">
            <TechnicianRatingCard />
          </div>
        </section>

        {/* Highlighted Terms & Conditions Box above Footer */}
        <section
          id="terms"
          aria-labelledby="terms-heading"
          className="border-t border-amber-200 bg-amber-50/40 py-8 px-4 sm:px-6"
        >
          <div className="mx-auto max-w-4xl">
            <div
              data-testid="terms-conditions-box"
              className="rounded-2xl border-2 border-amber-300 bg-[#fffbeb] px-6 py-6 sm:px-8 sm:py-7 shadow-sm"
            >
              <div className="flex flex-wrap items-center gap-2 text-xs font-bold tracking-wider text-[#b45309]">
                <ShieldAlert size={16} className="shrink-0 text-[#d97706]" />
                <span>ముఖ్య గమనిక</span>
                <span aria-hidden="true" className="text-amber-400">
                  ·
                </span>
                <span>Terms &amp; Conditions</span>
              </div>

              <h2
                id="terms-heading"
                className="mt-2 font-display text-xl sm:text-2xl font-extrabold text-[#78350f]"
              >
                షరతులు:
              </h2>

              <ol className="mt-3 space-y-2.5 text-sm sm:text-base font-semibold leading-relaxed text-[#78350f]">
                <li>1. ఓన్లీ డెలివరీ కి మాత్రమే ఈ రేట్స్ వర్తిస్తాయి.</li>
                <li>
                  2. సర్వీస్ ప్రొవైడర్స్ కు (టెక్నీషియన్స్, బ్యూటిషన్ మొదలైనవి) ఈ డెలివరీ రేట్స్ కు
                  ఎటువంటి సంబంధం ఉండదు.
                </li>
              </ol>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <OrderModal
        category={selectedCategory}
        initialItems={preselectedModalItems}
        onClose={() => {
          setSelectedCategory(null);
          setPreselectedModalItems('');
        }}
      />

      <LocationPinModal
        mode={mapModalMode}
        initialCoords={mapModalMode === 'pickup' ? pickupCoords : dropCoords}
        fallbackCenter={mapModalMode === 'drop' ? pickupCoords : null}
        onClose={() => setMapModalMode(null)}
        onConfirm={handleConfirmPin}
      />

      <LiveBookingPopup />
    </div>
  );
}
