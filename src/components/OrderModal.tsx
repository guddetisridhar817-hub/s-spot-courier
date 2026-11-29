import {useEffect, useState} from 'react';
import type {ChangeEvent, FormEvent} from 'react';
import {Link} from 'react-router-dom';
import {ArrowUpRight, Check, CheckCircle2, Copy, MessageCircle, X} from 'lucide-react';
import {
  API,
  APPLIANCE_REPAIR_SERVICES,
  AUTO_BRANDING_PACKAGES,
  BIKE_REPAIR_SERVICES,
  CAB_ATTACHMENT_VEHICLES,
  CARE_PET_CLINIC_SERVICES,
  CARPENTER_SERVICES,
  CAR_MECHANIC_SERVICES,
  CCTV_SERVICE_TYPES,
  CCTV_WA,
  ELECTRICIAN_SERVICES,
  INSURANCE_SERVICE_TYPES,
  LADY_BEAUTICIAN_SERVICES,
  MEDICAL_SERVICE_OPTIONS,
  MODATI_MUDDA_MENU,
  MOSQUITO_CURTAINS_FEATURES,
  OWNER_TO_OWNER_CAR_DEALS,
  PACKERS_MOVERS_TYPES,
  PLUMBER_SERVICES,
  SOFA_REPAIR_SERVICES,
  SPECIAL_FOOD_MENU_ITEMS,
  TELANGANA_SNACKS_ITEMS,
  TEMP_CAR_DRIVER_SERVICES,
  WA,
  WEDDING_MANDAP_SERVICES,
  WELDING_TECHNICIAN_SERVICES,
  WHATSAPP_GROUP_URL,
  buildAdminInvoice,
  buildRiderSafeInvoice,
  expressServices,
  playOrderRingTone,
  pushLiveBoyOrder,
} from '@/src/site';
import type {ExpressServiceCategory} from '@/src/site';
import {CustomerTermsPopupModal} from '@/src/components/TechnicianAgreementBox';
import {CctvTermsPopupModal} from '@/src/components/CctvCameraServiceCard';

interface OrderFormState {
  categoryLabel: string;
  customer_name: string;
  phone: string;
  shop_name: string;
  items_list: string;
  dry_fruit_quantity: string;
  dry_fruit_custom_quantity: string;
  nonveg_quantity: string;
  salon_service: string;
  physio_problem: string;
  physio_time: string;
  tuition_subject: string;
  tuition_time: string;
  ice_cream_flavor: string;
  ice_cream_pack: string;
  ice_cream_custom: string;
  car_type: string;
  car_wash_package: string;
  ac_type: string;
  ac_service_type: string;
  jcb_work_type: string;
  jcb_duration: string;
  jonna_quantity: string;
  jonna_custom_quantity: string;
  jonna_addon: string;
  pet_details: string;
  pet_time: string;
  shift_date: string;
  auto_count: string;
  pickup_date: string;
  time_slot: string;
  delivery_address: string;
}

const DRY_FRUIT_QUANTITIES = ['250g', '500g', '1kg', 'Custom'] as const;
const NONVEG_QUICK_QUANTITIES = ['500g', '1kg', '1.5kg', '2kg'] as const;
const JONNA_ROTTE_QUANTITIES = ['5 Rotis', '10 Rotis', '15 Rotis', '20 Rotis', 'Custom'] as const;
const JONNA_ROTTE_ADDONS = [
  'Only Rotis',
  'నువ్వుల పొడి (Sesame Podi)',
  'ఎండు కారం (Garlic Karam)',
  'కూరతో (With Curry)',
] as const;
const PHYSIO_PROBLEMS = [
  'వెన్ను నొప్పి (Back Pain)',
  'మోకాళ్ల నొప్పి (Knee Pain)',
  'మెడ & భుజం నొప్పి (Neck/Shoulder)',
  'పక్షవాతం (Paralysis Rehab)',
  'ఆపరేషన్ తర్వాత ఫిజియోథెరపీ',
  'ఇతర నొప్పులు',
] as const;
const TUITION_SUBJECTS = [
  'అన్ని సబ్జెక్టులు (All Subjects)',
  'గణితం & సైన్స్ (Maths & Science)',
  'ఇంగ్లీష్ (English Spoken & Grammar)',
  'ఇతర సబ్జెక్ట్',
] as const;
const ICE_CREAM_FLAVORS = [
  'Chocolate / Belgian Dark',
  'Vanilla / Butterscotch',
  'Mango / Strawberry',
  'Dry Fruit / Kaju Kishmish',
  'Pista / Kulfi',
  'Mixed / Other Flavors',
] as const;
const ICE_CREAM_PACKS = [
  'Family Pack (500ml/1L)',
  '2–4 Cups / Cones',
  '1 Tub + Cones',
  'Custom',
] as const;
const ICE_CREAM_BRANDS = ['Cream Stone', 'Scoops', 'Amul Parlour', 'Kwality Wall\'s / Natural'] as const;
const CAR_TYPES = [
  'Hatchback (Swift / i20 / Baleno)',
  'Sedan (City / Dzire / Verna)',
  'SUV / MPV (Creta / Innova / XUV)',
] as const;
const CAR_WASH_PACKAGES = [
  'Full Wash (Exterior Foam + Interior Vacuum)',
  'Exterior Pressure & Snow Foam Wash',
  'Deep Interior + Dashboard Polish',
  'Doorstep Car + Bike Combo Wash',
] as const;
const AC_TYPES = [
  'Split AC (1 Ton / 1.5 Ton / 2 Ton)',
  'Window AC',
  'Inverter Split AC / Other',
] as const;
const AC_SERVICE_ISSUES = [
  'Foam Jet Servicing & Deep Cleaning',
  'Not Cooling / Gas Check & Refill',
  'Water Leakage / Noise Repair',
  'AC Installation / Uninstallation',
] as const;
const JCB_WORK_TYPES = [
  'ప్లాట్ క్లీనింగ్ & లెవలింగ్ (Plot Leveling)',
  'ఫౌండేషన్ / సంప్ తవ్వకం (Excavation)',
  'మట్టి / చెత్త లోడింగ్ (Debris & Soil Loading)',
  'ట్రెంచింగ్ / బ్రేకింగ్ పని (Trenching / Breaking)',
] as const;
const JCB_DURATIONS = [
  '2–3 Hours (కనీస అద్దె)',
  'Half Day (4 Hours)',
  'Full Day (8 Hours)',
  'Custom / Site Inspection',
] as const;
const DRY_CLEANING_TYPES = [
  'Suits',
  'Sarees',
  'Regular Clothes',
  'Blankets',
  'Steam Ironing',
] as const;

interface OrderConfirmation {
  trackingId: string | null;
  customerName: string;
  waUrl: string;
  formattedSummary: string;
  riderSafeSummary: string;
}

const SALON_SERVICES = ['Haircut', 'Shaving', 'Beard Trim', 'Facial', 'Kids Haircut'];
const SALON_TIME_SLOTS = [
  'ఉదయం 7:00 – 10:00 AM',
  'ఉదయం 10:00 – 1:00 PM',
  'మధ్యాహ్నం 1:00 – 4:00 PM',
  'సాయంత్రం 4:00 – 7:00 PM',
  'రాత్రి 7:00 – 9:30 PM',
];

function getTodayDateString() {
  const now = new Date();
  const offset = now.getTimezoneOffset();
  const local = new Date(now.getTime() - offset * 60_000);
  return local.toISOString().slice(0, 10);
}

function getCategoryLabel(cat: ExpressServiceCategory) {
  return cat.modalLabel || `${cat.titleTe} (${cat.titleEn})`;
}

export default function OrderModal({
  category,
  initialItems = '',
  onClose,
}: {
  category: ExpressServiceCategory | null;
  initialItems?: string;
  onClose: () => void;
}) {
  const [form, setForm] = useState<OrderFormState>({
    categoryLabel: '',
    customer_name: '',
    phone: '',
    shop_name: '',
    items_list: '',
    dry_fruit_quantity: '500g',
    dry_fruit_custom_quantity: '',
    nonveg_quantity: '1kg',
    salon_service: 'Haircut',
    physio_problem: PHYSIO_PROBLEMS[0],
    physio_time: '',
    tuition_subject: TUITION_SUBJECTS[0],
    tuition_time: '',
    ice_cream_flavor: ICE_CREAM_FLAVORS[0],
    ice_cream_pack: ICE_CREAM_PACKS[0],
    ice_cream_custom: '',
    car_type: CAR_TYPES[1],
    car_wash_package: CAR_WASH_PACKAGES[0],
    ac_type: AC_TYPES[0],
    ac_service_type: AC_SERVICE_ISSUES[0],
    jcb_work_type: JCB_WORK_TYPES[0],
    jcb_duration: JCB_DURATIONS[1],
    jonna_quantity: '10 Rotis',
    jonna_custom_quantity: '',
    jonna_addon: 'నువ్వుల పొడి (Sesame Podi)',
    pet_details: '',
    pet_time: '',
    shift_date: '',
    auto_count: '',
    pickup_date: getTodayDateString(),
    time_slot: SALON_TIME_SLOTS[1],
    delivery_address: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [confirmed, setConfirmed] = useState<OrderConfirmation | null>(null);
  const [copied, setCopied] = useState(false);
  const [summaryCopied, setSummaryCopied] = useState(false);
  const [techTermsAccepted, setTechTermsAccepted] = useState(false);
  const [showTechTermsModal, setShowTechTermsModal] = useState(false);

  const resetBookingForm = () => {
    const targetCategory = category;
    setForm({
      categoryLabel: targetCategory ? getCategoryLabel(targetCategory) : '',
      customer_name: '',
      phone: '',
      shop_name: '',
      items_list: initialItems || '',
      dry_fruit_quantity: '500g',
      dry_fruit_custom_quantity: '',
      nonveg_quantity: '1kg',
      salon_service: 'Haircut',
      physio_problem: PHYSIO_PROBLEMS[0],
      physio_time: '',
      tuition_subject: TUITION_SUBJECTS[0],
      tuition_time: '',
      ice_cream_flavor: ICE_CREAM_FLAVORS[0],
      ice_cream_pack: ICE_CREAM_PACKS[0],
      ice_cream_custom: '',
      car_type: CAR_TYPES[1],
      car_wash_package: CAR_WASH_PACKAGES[0],
      ac_type: AC_TYPES[0],
      ac_service_type: AC_SERVICE_ISSUES[0],
      jcb_work_type: JCB_WORK_TYPES[0],
      jcb_duration: JCB_DURATIONS[1],
      jonna_quantity: '10 Rotis',
      jonna_custom_quantity: '',
      jonna_addon: 'నువ్వుల పొడి (Sesame Podi)',
      pet_details: '',
      pet_time: '',
      shift_date: '',
      auto_count: '',
      pickup_date: getTodayDateString(),
      time_slot: SALON_TIME_SLOTS[1],
      delivery_address: '',
    });
    setError('');
    setConfirmed(null);
  };

  useEffect(() => {
    if (category) {
      setForm({
        categoryLabel: getCategoryLabel(category),
        customer_name: '',
        phone: '',
        shop_name: '',
        items_list:
          initialItems ||
          (category.id === 'care-pet-clinic' ? CARE_PET_CLINIC_SERVICES[0] : ''),
        dry_fruit_quantity: '500g',
        dry_fruit_custom_quantity: '',
        nonveg_quantity: '1kg',
        salon_service: 'Haircut',
        physio_problem: PHYSIO_PROBLEMS[0],
        physio_time: '',
        tuition_subject: TUITION_SUBJECTS[0],
        tuition_time: '',
        ice_cream_flavor: ICE_CREAM_FLAVORS[0],
        ice_cream_pack: ICE_CREAM_PACKS[0],
        ice_cream_custom: '',
        car_type: CAR_TYPES[1],
        car_wash_package: CAR_WASH_PACKAGES[0],
        ac_type: AC_TYPES[0],
        ac_service_type: AC_SERVICE_ISSUES[0],
        jcb_work_type: JCB_WORK_TYPES[0],
        jcb_duration: JCB_DURATIONS[1],
        jonna_quantity: '10 Rotis',
        jonna_custom_quantity: '',
        jonna_addon: 'నువ్వుల పొడి (Sesame Podi)',
        pet_details: '',
        pet_time: '',
        shift_date: '',
        auto_count: '',
        pickup_date: getTodayDateString(),
        time_slot: SALON_TIME_SLOTS[1],
        delivery_address: '',
      });
      setError('');
      setConfirmed(null);
      setTechTermsAccepted(false);
      setShowTechTermsModal(false);
    }
  }, [category, initialItems]);

  useEffect(() => {
    if (!category) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !showTechTermsModal) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [category, showTechTermsModal, onClose]);

  if (!category) return null;

  const activeCategoryObj =
    expressServices.find((s) => getCategoryLabel(s) === form.categoryLabel) || category;
  const isSalonService = activeCategoryObj.id === 'hair-salon';
  const isDryCleaningService = activeCategoryObj.id === 'dry-cleaning';
  const isPhysioService = activeCategoryObj.id === 'physiotherapy-home-care';
  const isTuitionService = activeCategoryObj.id === 'home-tuition';
  const isIceCreamService = activeCategoryObj.id === 'ice-cream';
  const isCarWashService = activeCategoryObj.id === 'car-washing';
  const isAcService = activeCategoryObj.id === 'ac-service-repair';
  const isJcbService = activeCategoryObj.id === 'jcb-earth-mover';
  const isJonnaRotteService = activeCategoryObj.id === 'jonna-rottelu';
  const isModatiMuddaService = activeCategoryObj.id === 'modati-mudda';
  const isTelanganaSnacksService = activeCategoryObj.id === 'telangana-snacks';
  const isApplianceRepairService = activeCategoryObj.id === 'appliance-repair';
  const isLadyBeauticianService = activeCategoryObj.id === 'lady-beautician';
  const isMedicalAppointmentService = activeCategoryObj.id === 'medical-appointments';
  const isWeldingTechnicianService = activeCategoryObj.id === 'welding-technician';
  const isPlumberService = activeCategoryObj.id === 'plumber-service';
  const isElectricianService = activeCategoryObj.id === 'electrician-service';
  const isCarpenterService = activeCategoryObj.id === 'carpenter-service';
  const isSofaRepairService = activeCategoryObj.id === 'sofa-repair';
  const isCarMechanicService = activeCategoryObj.id === 'car-mechanic';
  const isBikeRepairService = activeCategoryObj.id === 'bike-repair';
  const isCarePetClinicService = activeCategoryObj.id === 'care-pet-clinic';
  const isPackersMoversService = activeCategoryObj.id === 'packers-movers';
  const isInsuranceService = activeCategoryObj.id === 'insurance-services';
  const isAutoBrandingService = activeCategoryObj.id === 'auto-hood-branding';
  const isCctvCameraService = activeCategoryObj.id === 'cctv-camera-service';
  const isTempCarDriverService = activeCategoryObj.id === 'temp-car-driver';
  const isCabAttachmentService = activeCategoryObj.id === 'cab-attachment-service';
  const isOwnerToOwnerCarService = activeCategoryObj.id === 'owner-to-owner-car';
  const isWeddingMandapService = activeCategoryObj.id === 'wedding-mandap-events';
  const isMosquitoCurtainsService = activeCategoryObj.id === 'mosquito-door-curtains';
  const isSpecialFoodMenuService = activeCategoryObj.id === 'special-food-menu';
  const isHomeServiceGroup = activeCategoryObj.group === 'home-services';
  const isDryFruitService = activeCategoryObj.group === 'dry-fruits';
  const isNonVegService = activeCategoryObj.group === 'non-veg';

  const effectiveDryFruitQuantity =
    form.dry_fruit_quantity === 'Custom'
      ? form.dry_fruit_custom_quantity.trim()
      : form.dry_fruit_quantity;

  const effectiveJonnaQuantity =
    form.jonna_quantity === 'Custom'
      ? form.jonna_custom_quantity.trim()
      : form.jonna_quantity;

  const effectiveIceCreamDetails =
    form.ice_cream_pack === 'Custom'
      ? form.ice_cream_custom.trim()
      : `${form.ice_cream_flavor} (${form.ice_cream_pack})${
          form.ice_cream_custom.trim() ? ` - ${form.ice_cream_custom.trim()}` : ''
        }`;

  const update = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({...prev, [e.target.name]: e.target.value}));
  };

  const toggleSalonOption = (option: string) => {
    setForm((prev) => {
      const current = prev.salon_service
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      const exists = current.includes(option);
      const next = exists ? current.filter((s) => s !== option) : [...current, option];
      return {
        ...prev,
        salon_service: next.join(', '),
      };
    });
  };

  const toggleDryCleaningType = (option: string) => {
    setForm((prev) => {
      const current = prev.items_list
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      const exists = current.includes(option);
      const next = exists ? current.filter((s) => s !== option) : [...current, option];
      return {
        ...prev,
        items_list: next.join(', '),
      };
    });
  };

  const toggleModatiMuddaItem = (item: string) => {
    setForm((prev) => {
      const current = prev.items_list
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      const exists = current.includes(item);
      const next = exists ? current.filter((s) => s !== item) : [...current, item];
      return {
        ...prev,
        items_list: next.join(', '),
      };
    });
  };

  const buildWhatsAppMessage = (trackingId: string | null) => {
    if (isSalonService) {
      const lines = [
        'నమస్తే Sspart! హెయిర్ సెలూన్ బాయ్ (Hair Salon at Home) బుకింగ్:',
        trackingId ? `🔖 బుకింగ్ ID: ${trackingId}` : '',
        `💈 సర్వీస్ కేటగిరీ: ${form.categoryLabel}`,
        `👤 కస్టమర్ పేరు (Name): ${form.customer_name}`,
        `📞 ఫోన్ నంబర్ (Phone): ${form.phone}`,
        `✂️ కావాల్సిన సర్వీస్ (Service Needed): ${form.salon_service}`,
        `⏰ కావాల్సిన సమయం / స్లాట్ (Preferred Time Slot): ${form.time_slot}`,
        `📍 ఇంటి అడ్రస్ (Home Address): ${form.delivery_address}`,
      ].filter(Boolean);
      return lines.join('\n\n');
    }

    if (isDryCleaningService) {
      const lines = [
        'నమస్తే Sspart! డ్రై క్లీనింగ్ & లాండ్రీ సర్వీస్ ఆర్డర్ (Dry Cleaning & Laundry):',
        trackingId ? `🔖 బుకింగ్ ID: ${trackingId}` : '',
        `🧺 సర్వీస్ (Service): ${form.categoryLabel}`,
        `👤 కస్టమర్ పేరు (Customer Name): ${form.customer_name}`,
        `📞 ఫోన్ నంబర్ (Phone Number): ${form.phone}`,
        `👔 బట్టల వివరాలు / రకం (Items / Clothes Type): ${form.items_list}`,
        `📅 పికప్ తేదీ & సమయం (Pickup Date & Time Slot): ${form.pickup_date} · ${form.time_slot}`,
        `📍 ఇంటి అడ్రస్ (Pickup & Delivery Address): ${form.delivery_address}`,
      ].filter(Boolean);
      return lines.join('\n\n');
    }

    if (isPhysioService) {
      const bookingId = trackingId || `PHYSIO-${Math.floor(1000 + Math.random() * 9000)}`;
      return [
        '🩺 *కొత్త ఫిజియోథెరపీ అపాయింట్మెంట్*',
        '----------------------------------',
        `🆔 *బుకింగ్ ఐడీ:* ${bookingId}`,
        `👤 *పేషెంట్ పేరు:* ${form.customer_name}`,
        `📞 *ఫోన్ నంబర్:* ${form.phone}`,
        `🦴 *సమస్య:* ${form.physio_problem}`,
        `⏰ *సమయం:* ${form.physio_time}`,
        `📍 *అడ్రస్:* ${form.delivery_address}`,
        '----------------------------------',
        'దయచేసి డాక్టర్ విజిట్ కన్ఫర్మ్ చేయగలరు.',
      ].join('\n');
    }

    if (isTuitionService) {
      const bookingId = trackingId || `TUITION-${Math.floor(1000 + Math.random() * 9000)}`;
      return [
        '📚 *కొత్త హోమ్ ట్యూషన్ బుకింగ్*',
        '----------------------------------',
        `🆔 *బుకింగ్ ఐడీ:* ${bookingId}`,
        `👦 *విద్యార్థి/తరగతి:* ${form.customer_name}`,
        `📞 *ఫోన్ నంబర్:* ${form.phone}`,
        `📖 *సబ్జెక్ట్:* ${form.tuition_subject}`,
        `⏰ *సమయం:* ${form.tuition_time}`,
        `📍 *అడ్రస్:* ${form.delivery_address}`,
        '----------------------------------',
        'దయచేసి ట్యూషన్ టీచర్ను కేటాయించగలరు.',
      ].join('\n');
    }

    if (isIceCreamService) {
      const bookingId = trackingId || `ICE-${Math.floor(1000 + Math.random() * 9000)}`;
      return [
        '🍨 *కొత్త ఐస్ క్రీమ్ డెలివరీ ఆర్డర్*',
        '----------------------------------',
        `🆔 *ఆర్డర్ ఐడీ:* ${bookingId}`,
        `👤 *కస్టమర్ పేరు:* ${form.customer_name}`,
        `📞 *ఫోన్ నంబర్:* ${form.phone}`,
        `🏪 *పార్లర్ / బ్రాండ్:* ${form.shop_name}`,
        `🍦 *ఫ్లేవర్ & ప్యాక్:* ${effectiveIceCreamDetails}`,
        `📍 *డెలివరీ అడ్రస్:* ${form.delivery_address}`,
        '----------------------------------',
        'దయచేసి కరిగిపోకముందే త్వరగా డెలివరీ చేయగలరు.',
      ].join('\n');
    }

    if (isCarWashService) {
      const bookingId = trackingId || `CARWASH-${Math.floor(1000 + Math.random() * 9000)}`;
      return [
        '🚗 *కొత్త ప్రొఫెషనల్ కార్ వాషింగ్ బుకింగ్*',
        '----------------------------------',
        `🆔 *బుకింగ్ ఐడీ:* ${bookingId}`,
        `👤 *కస్టమర్ పేరు:* ${form.customer_name}`,
        `📞 *ఫోన్ నంబర్:* ${form.phone}`,
        `🚙 *కారు రకం:* ${form.car_type}`,
        `🧼 *వాష్ ప్యాకేజీ:* ${form.car_wash_package}`,
        `⏰ *సమయం:* ${form.time_slot}`,
        `📍 *అడ్రస్:* ${form.delivery_address}`,
        '----------------------------------',
        'నమస్కారం, నేను కార్ వాషింగ్ బుక్ చేయాలనుకుంటున్నాను.',
      ].join('\n');
    }

    if (isAcService) {
      const bookingId = trackingId || `AC-${Math.floor(1000 + Math.random() * 9000)}`;
      return [
        '❄️ *కొత్త ఏసీ సర్వీస్ & రిపేర్ బుకింగ్*',
        '----------------------------------',
        `🆔 *బుకింగ్ ఐడీ:* ${bookingId}`,
        `👤 *కస్టమర్ పేరు:* ${form.customer_name}`,
        `📞 *ఫోన్ నంబర్:* ${form.phone}`,
        `🧊 *ఏసీ రకం:* ${form.ac_type}`,
        `🔧 *సర్వీస్ / సమస్య:* ${form.ac_service_type}`,
        `⏰ *సమయం:* ${form.time_slot}`,
        `📍 *అడ్రస్:* ${form.delivery_address}`,
        '----------------------------------',
        'నమస్కారం, నేను ఏసీ సర్వీస్ బుక్ చేయాలనుకుంటున్నాను.',
      ].join('\n');
    }

    if (isJcbService) {
      const bookingId = trackingId || `JCB-${Math.floor(1000 + Math.random() * 9000)}`;
      return [
        '🚜 *కొత్త ఎర్త్ మూవర్ JCB బుకింగ్*',
        '----------------------------------',
        `🆔 *బుకింగ్ ఐడీ:* ${bookingId}`,
        `👤 *కస్టమర్ పేరు:* ${form.customer_name}`,
        `📞 *ఫోన్ నంబర్:* ${form.phone}`,
        `🛠️ *పని వివరాలు:* ${form.jcb_work_type}`,
        `⏱️ *అవసరమైన సమయం:* ${form.jcb_duration}`,
        `📅 *తేదీ:* ${form.pickup_date}`,
        `📍 *సైట్ లొకేషన్:* ${form.delivery_address}`,
        '----------------------------------',
        'నమస్కారం, నేను JCB సర్వీస్ బుక్ చేయాలనుకుంటున్నాను.',
      ].join('\n');
    }

    if (isJonnaRotteService) {
      return buildAdminInvoice({
        orderId: trackingId || `SSPOT-${Math.floor(1000 + Math.random() * 9000)}`,
        customerName: form.customer_name,
        customerPhone: form.phone,
        pickupLocation: 'Fresh Jonna Rotte Kitchen, Vanasthalipuram',
        dropLocation: form.delivery_address,
        items: `జొన్న రొట్టెలు: ${effectiveJonnaQuantity} (${form.jonna_addon}, ${form.time_slot})`,
        amount: '₹50+',
      });
    }

    if (isModatiMuddaService) {
      const orderId = trackingId || `MM-${Math.floor(1000 + Math.random() * 9000)}`;
      return [
        "నమస్కారం! నాకు 'మొదటి ముద్ద' నుండి పార్సల్ కావాలి.",
        '----------------------------------',
        `🆔 *ఆర్డర్ ఐడీ:* ${orderId}`,
        `👤 *కస్టమర్ పేరు:* ${form.customer_name}`,
        `📞 *ఫోన్ నంబర్:* ${form.phone}`,
        `🍲 *కావాల్సిన పదార్థాలు:* ${form.items_list}`,
        `📍 *డెలివరీ అడ్రస్:* ${form.delivery_address}`,
        '----------------------------------',
      ].join('\n');
    }

    if (isApplianceRepairService) {
      const bookingId = trackingId || `TECH-${Math.floor(1000 + Math.random() * 9000)}`;
      return [
        'నమస్కారం! నాకు ఫ్రిడ్జ్ / వాషింగ్ మెషిన్ / వాటర్ ప్యూరిఫైయర్ రిపేర్ కోసం టెక్నీషియన్ కావాలి.',
        '----------------------------------',
        `🆔 *బుకింగ్ ఐడీ:* ${bookingId}`,
        `👤 *కస్టమర్ పేరు:* ${form.customer_name}`,
        `📞 *ఫోన్ నంబర్:* ${form.phone}`,
        `🛠️ *అప్లయన్స్ & సమస్య:* ${form.items_list}`,
        `⏰ *సమయం:* ${form.time_slot}`,
        `📍 *అడ్రస్:* ${form.delivery_address}`,
        '----------------------------------',
      ].join('\n');
    }

    if (isTelanganaSnacksService) {
      const orderId = trackingId || `SNACK-${Math.floor(1000 + Math.random() * 9000)}`;
      return [
        'నమస్కారం! నాకు తెలంగాణ పిండి వంటలు / స్నాక్స్ పార్సల్ కావాలి.',
        '----------------------------------',
        `🆔 *ఆర్డర్ ఐడీ:* ${orderId}`,
        `👤 *కస్టమర్ పేరు:* ${form.customer_name}`,
        `📞 *ఫోన్ నంబర్:* ${form.phone}`,
        `🥨 *పిండి వంటలు:* ${form.items_list}`,
        `📍 *డెలివరీ అడ్రస్:* ${form.delivery_address}`,
        '----------------------------------',
      ].join('\n');
    }

    if (isLadyBeauticianService) {
      const bookingId = trackingId || `BEAUTY-${Math.floor(1000 + Math.random() * 9000)}`;
      return [
        'నమస్కారం! నాకు లేడీ బ్యూటిషన్ సర్వీస్ కోసం అపాయింట్మెంట్ కావాలి.',
        '----------------------------------',
        `🆔 *బుకింగ్ ఐడీ:* ${bookingId}`,
        `👤 *కస్టమర్ పేరు:* ${form.customer_name}`,
        `📞 *ఫోన్ నంబర్:* ${form.phone}`,
        `💄 *బ్యూటీ సర్వీసెస్:* ${form.items_list}`,
        `⏰ *సమయం:* ${form.time_slot}`,
        `📍 *అడ్రస్:* ${form.delivery_address}`,
        '----------------------------------',
      ].join('\n');
    }

    if (isMedicalAppointmentService) {
      const bookingId = trackingId || `MED-${Math.floor(1000 + Math.random() * 9000)}`;
      return [
        '🩺 *కొత్త మెడికల్ అపాయింట్మెంట్ బుకింగ్*',
        '----------------------------------',
        `🆔 *బుకింగ్ ఐడీ:* ${bookingId}`,
        `👤 *పేషెంట్ పేరు:* ${form.customer_name}`,
        `📞 *ఫోన్ నంబర్:* ${form.phone}`,
        `👨‍⚕️ *కావాల్సిన మెడికల్ సేవ:* ${form.items_list}`,
        `⏰ *సమయం:* ${form.time_slot}`,
        `📍 *అడ్రస్:* ${form.delivery_address}`,
        '----------------------------------',
        'హలో, నేను మెడికల్ అపాయింట్మెంట్ బుక్ చేసుకోవాలనుకుంటున్నాను.',
      ].join('\n');
    }

    if (isWeldingTechnicianService) {
      const bookingId = trackingId || `WELD-${Math.floor(1000 + Math.random() * 9000)}`;
      return [
        'నమస్కారం! నాకు వెల్డింగ్ టెక్నీషియన్ సర్వీస్ కావాలి.',
        '----------------------------------',
        `🆔 *బుకింగ్ ఐడీ:* ${bookingId}`,
        `👤 *కస్టమర్ పేరు:* ${form.customer_name}`,
        `📞 *ఫోన్ నంబర్:* ${form.phone}`,
        `🔥 *వెల్డింగ్ పని వివరాలు:* ${form.items_list}`,
        `⏰ *సమయం:* ${form.time_slot}`,
        `📍 *అడ్రస్:* ${form.delivery_address}`,
        '----------------------------------',
      ].join('\n');
    }

    if (isPlumberService) {
      const bookingId = trackingId || `PLUMB-${Math.floor(1000 + Math.random() * 9000)}`;
      return [
        'నమస్కారం! నాకు ప్లంబర్ సర్వీస్ కావాలి.',
        '----------------------------------',
        `🆔 *బుకింగ్ ఐడీ:* ${bookingId}`,
        `👤 *కస్టమర్ పేరు:* ${form.customer_name}`,
        `📞 *ఫోన్ నంబర్:* ${form.phone}`,
        `🔧 *ప్లంబింగ్ పని వివరాలు:* ${form.items_list}`,
        `⏰ *సమయం:* ${form.time_slot}`,
        `📍 *అడ్రస్:* ${form.delivery_address}`,
        '----------------------------------',
      ].join('\n');
    }

    if (isElectricianService) {
      const bookingId = trackingId || `ELEC-${Math.floor(1000 + Math.random() * 9000)}`;
      return [
        'నమస్కారం! నాకు హౌస్ వైరింగ్ / ఎలక్ట్రీషియన్ సర్వీస్ కావాలి.',
        '----------------------------------',
        `🆔 *బుకింగ్ ఐడీ:* ${bookingId}`,
        `👤 *కస్టమర్ పేరు:* ${form.customer_name}`,
        `📞 *ఫోన్ నంబర్:* ${form.phone}`,
        `⚡ *ఎలక్ట్రికల్ పని వివరాలు:* ${form.items_list}`,
        `⏰ *సమయం:* ${form.time_slot}`,
        `📍 *అడ్రస్:* ${form.delivery_address}`,
        '----------------------------------',
      ].join('\n');
    }

    if (isCarpenterService) {
      const bookingId = trackingId || `CARP-${Math.floor(1000 + Math.random() * 9000)}`;
      return [
        'నమస్కారం, నాకు కార్పెంటర్ సర్వీస్ బుక్ చేసుకోవాలి.',
        '----------------------------------',
        `🆔 *బుకింగ్ ఐడీ:* ${bookingId}`,
        `👤 *కస్టమర్ పేరు:* ${form.customer_name}`,
        `📞 *ఫోన్ నంబర్:* ${form.phone}`,
        `🪵 *వుడ్ వర్క్ వివరాలు:* ${form.items_list}`,
        `⏰ *సమయం:* ${form.time_slot}`,
        `📍 *అడ్రస్:* ${form.delivery_address}`,
        '----------------------------------',
      ].join('\n');
    }

    if (isSofaRepairService) {
      const bookingId = trackingId || `SOFA-${Math.floor(1000 + Math.random() * 9000)}`;
      return [
        'నమస్కారం, నాకు సోఫా రిపేర్ సర్వీస్ కావాలి.',
        '----------------------------------',
        `🆔 *బుకింగ్ ఐడీ:* ${bookingId}`,
        `👤 *కస్టమర్ పేరు:* ${form.customer_name}`,
        `📞 *ఫోన్ నంబర్:* ${form.phone}`,
        `🛋️ *సోఫా / కుషన్ వివరాలు:* ${form.items_list}`,
        `⏰ *సమయం:* ${form.time_slot}`,
        `📍 *అడ్రస్:* ${form.delivery_address}`,
        '----------------------------------',
      ].join('\n');
    }

    if (isCarMechanicService) {
      const bookingId = trackingId || `CARMECH-${Math.floor(1000 + Math.random() * 9000)}`;
      return [
        'నమస్కారం, నాకు కార్ మెకానిక్ సర్వీస్ కావాలి.',
        '----------------------------------',
        `🆔 *బుకింగ్ ఐడీ:* ${bookingId}`,
        `👤 *కస్టమర్ పేరు:* ${form.customer_name}`,
        `📞 *ఫోన్ నంబర్:* ${form.phone}`,
        `🚗 *కార్ మెకానిక్ పని వివరాలు:* ${form.items_list}`,
        `⏰ *సమయం:* ${form.time_slot}`,
        `📍 *అడ్రస్:* ${form.delivery_address}`,
        '----------------------------------',
      ].join('\n');
    }

    if (isBikeRepairService) {
      const bookingId = trackingId || `BIKE-${Math.floor(1000 + Math.random() * 9000)}`;
      return [
        'నమస్కారం, నాకు బైక్ సర్వీస్ బుక్ చేసుకోవాలి.',
        '----------------------------------',
        `🆔 *బుకింగ్ ఐడీ:* ${bookingId}`,
        `👤 *కస్టమర్ పేరు:* ${form.customer_name}`,
        `📞 *ఫోన్ నంబర్:* ${form.phone}`,
        `🏍️ *బైక్ రిపేర్ వివరాలు:* ${form.items_list}`,
        `⏰ *సమయం:* ${form.time_slot}`,
        `📍 *అడ్రస్:* ${form.delivery_address}`,
        '----------------------------------',
      ].join('\n');
    }

    if (isCarePetClinicService) {
      const bookingId = trackingId || `PET-${Math.floor(1000 + Math.random() * 9000)}`;
      return [
        '🐾 *కొత్త పెట్ క్లినిక్ అపాయింట్మెంట్*',
        '----------------------------------',
        `🆔 *బుకింగ్ ఐడీ:* ${bookingId}`,
        `👤 *యజమాని:* ${form.customer_name}`,
        `📞 *ఫోన్ నంబర్:* ${form.phone}`,
        `🐶 *పెట్ వివరాలు:* ${form.pet_details}`,
        `💉 *సర్వీస్:* ${form.items_list}`,
        `⏰ *సమయం:* ${form.pet_time}`,
        `📍 *అడ్రస్ / విజిట్:* ${form.delivery_address}`,
        '----------------------------------',
        'దయచేసి అపాయింట్మెంట్ కన్ఫర్మ్ చేయగలరు.',
      ].join('\n');
    }

    if (isPackersMoversService) {
      const bookingId = trackingId || `PACK-${Math.floor(1000 + Math.random() * 9000)}`;
      return [
        '🚚 *S Spot Packers & Movers బుకింగ్*',
        '----------------------------------',
        `🆔 *బుకింగ్ ఐడీ:* ${bookingId}`,
        `👤 *కస్టమర్ పేరు:* ${form.customer_name}`,
        `📞 *ఫోన్ నంబర్:* ${form.phone}`,
        `📍 *పికప్ (Pickup):* ${form.shop_name}`,
        `🏁 *డ్రాప్ (Drop):* ${form.delivery_address}`,
        `📦 *సామాగ్రి వివరాలు:* ${form.items_list}`,
        `📅 *తేదీ & సమయం:* ${form.shift_date}`,
        '----------------------------------',
        'దయచేసి షిఫ్టింగ్ కొటేషన్ & కన్ఫర్మేషన్ ఇవ్వగలరు.',
      ].join('\n');
    }

    if (isInsuranceService) {
      const bookingId = trackingId || `INS-${Math.floor(1000 + Math.random() * 9000)}`;
      return [
        '🛡️ *కొత్త ఇన్సూరెన్స్ పాలసీ బుకింగ్*',
        '----------------------------------',
        `🆔 *బుకింగ్ ఐడీ:* ${bookingId}`,
        `👤 *కస్టమర్ పేరు:* ${form.customer_name}`,
        `📞 *ఫోన్ నంబర్:* ${form.phone}`,
        `📋 *ఇన్సూరెన్స్ వివరాలు:* ${form.items_list}`,
        `📍 *అడ్రస్ / ఏరియా:* ${form.delivery_address}`,
        '----------------------------------',
        'నమస్కారం, నాకు ఇన్సూరెన్స్ కావాలి.',
      ].join('\n');
    }

    if (isAutoBrandingService) {
      const bookingId = trackingId || `AUTO-AD-${Math.floor(1000 + Math.random() * 9000)}`;
      return [
        '🛺 *కొత్త ఆటో యాడ్స్ / బ్రాండింగ్ బుకింగ్*',
        '----------------------------------',
        `🆔 *బుకింగ్ ఐడీ:* ${bookingId}`,
        `🏢 *వ్యాపారం పేరు:* ${form.customer_name}`,
        `📞 *ఫోన్ నంబర్:* ${form.phone}`,
        `🛺 *ఆటోల సంఖ్య:* ${form.auto_count}`,
        `📍 *ప్రాంతం:* ${form.delivery_address}`,
        `📝 *వివరాలు:* ${form.items_list}`,
        '----------------------------------',
        'దయచేసి క్యాంపెయిన్ వివరాలు కన్ఫర్మ్ చేయగలరు.',
      ].join('\n');
    }

    if (isCctvCameraService) {
      const bookingId = trackingId || `CCTV-${Math.floor(1000 + Math.random() * 9000)}`;
      return [
        '📷 *కొత్త సీసీ కెమెరా సర్వీస్ బుకింగ్*',
        '----------------------------------',
        `🆔 *బుకింగ్ ఐడీ:* ${bookingId}`,
        `👤 *కస్టమర్ పేరు:* ${form.customer_name}`,
        `📞 *ఫోన్ నంబర్:* ${form.phone}`,
        `🛠️ *సర్వీస్ వివరాలు:* ${form.items_list}`,
        `⏰ *సమయం:* ${form.time_slot}`,
        `📍 *అడ్రస్:* ${form.delivery_address}`,
        '----------------------------------',
        'నమస్కారం, నేను సీసీ కెమెరా సర్వీస్ కోసం టెక్నీషియన్ను బుక్ చేస్తున్నాను.',
      ].join('\n');
    }

    if (isTempCarDriverService) {
      const bookingId = trackingId || `DRV-${Math.floor(1000 + Math.random() * 9000)}`;
      return [
        '🚘 *టెంపరరీ కార్ డ్రైవర్ సర్వీస్ బుకింగ్*',
        '----------------------------------',
        `🆔 *బుకింగ్ ఐడీ:* ${bookingId}`,
        `👤 *కస్టమర్ పేరు:* ${form.customer_name}`,
        `📞 *ఫోన్ నంబర్:* ${form.phone}`,
        `🚗 *ట్రిప్ / డ్రైవర్ వివరాలు:* ${form.items_list}`,
        `⏰ *సమయం:* ${form.time_slot}`,
        `📍 *పికప్ అడ్రస్:* ${form.delivery_address}`,
        '----------------------------------',
        'నమస్కారం, నాకు టెంపరరీ కార్ డ్రైవర్ సర్వీస్ కావాలి. వివరాలు తెలపగలరు.',
      ].join('\n');
    }

    if (isCabAttachmentService) {
      const bookingId = trackingId || `CAB-${Math.floor(1000 + Math.random() * 9000)}`;
      return [
        '🚕 *ఐటీ కంపెనీ క్యాబ్ అటాచ్మెంట్ రిక్వెస్ట్*',
        '----------------------------------',
        `🆔 *రిక్వెస్ట్ ఐడీ:* ${bookingId}`,
        `👤 *యజమాని / డ్రైవర్ పేరు:* ${form.customer_name}`,
        `📞 *ఫోన్ నంబర్:* ${form.phone}`,
        `🚘 *కారు / వాహన వివరాలు:* ${form.items_list}`,
        `⏰ *మాట్లాడేందుకు అనుకూల సమయం:* ${form.time_slot}`,
        `📍 *లొకేషన్ / ఏరియా:* ${form.delivery_address}`,
        '----------------------------------',
        'నమస్కారం, నేను నా కారును ఐటీ కంపెనీలో అటాచ్ చేయాలనుకుంటున్నాను. వివరాలు తెలపగలరు.',
      ].join('\n');
    }

    if (isOwnerToOwnerCarService) {
      const bookingId = trackingId || `O2O-${Math.floor(1000 + Math.random() * 9000)}`;
      return [
        '🤝 *ఓనర్ టు ఓనర్ కార్ డీల్ రిక్వెస్ట్*',
        '----------------------------------',
        `🆔 *రిక్వెస్ట్ ఐడీ:* ${bookingId}`,
        `👤 *పేరు:* ${form.customer_name}`,
        `📞 *ఫోన్ నంబర్:* ${form.phone}`,
        `🚗 *డీల్ & కారు వివరాలు:* ${form.items_list}`,
        `⏰ *మాట్లాడేందుకు అనుకూల సమయం:* ${form.time_slot}`,
        `📍 *లొకేషన్ / ఏరియా:* ${form.delivery_address}`,
        '----------------------------------',
        'నమస్కారం, నేను ఓనర్ టు ఓనర్ కార్ డీల్ గురించి మాట్లాడాలనుకుంటున్నాను.',
      ].join('\n');
    }

    if (isWeddingMandapService) {
      const bookingId = trackingId || `EVT-${Math.floor(1000 + Math.random() * 9000)}`;
      return [
        '🎊 *పెళ్లి మండపం & ఈవెంట్ సెట్టింగ్స్ బుకింగ్*',
        '----------------------------------',
        `🆔 *బుకింగ్ ఐడీ:* ${bookingId}`,
        `👤 *కస్టమర్ పేరు:* ${form.customer_name}`,
        `📞 *ఫోన్ నంబర్:* ${form.phone}`,
        `🌸 *కావాల్సిన సేవలు:* ${form.items_list}`,
        `📅 *వేడుక తేదీ:* ${form.pickup_date}`,
        `📍 *ఫంక్షన్ హాల్ / వేదిక చిరునామా:* ${form.delivery_address}`,
        '----------------------------------',
        'హలో, నాకు పెళ్లి మండపం ఈవెంట్ సెట్టింగ్స్ గురించి సమాచారం కావాలి.',
      ].join('\n');
    }

    if (isMosquitoCurtainsService) {
      const bookingId = trackingId || `MOSQ-${Math.floor(1000 + Math.random() * 9000)}`;
      return [
        '🪟 *మస్కిటో డోర్ కర్టెన్స్ & టెక్నీషియన్ బుకింగ్*',
        '----------------------------------',
        `🆔 *బుకింగ్ ఐడీ:* ${bookingId}`,
        `👤 *కస్టమర్ పేరు:* ${form.customer_name}`,
        `📞 *ఫోన్ నంబర్:* ${form.phone}`,
        `🛡️ *కావాల్సిన వివరాలు:* ${form.items_list}`,
        `⏰ *టెక్నీషియన్ విజిట్ సమయం:* ${form.time_slot}`,
        `📍 *ఇంటి అడ్రస్:* ${form.delivery_address}`,
        '----------------------------------',
        'నమస్కారం, మా ఇంటికి దోమతెర కర్టెన్స్ మరియు టెక్నీషియన్ కావాలి.',
      ].join('\n');
    }

    if (isSpecialFoodMenuService) {
      const orderId = trackingId || `CAFE-${Math.floor(1000 + Math.random() * 9000)}`;
      return [
        '🍔 *మా ప్రత్యేక రుచులు - కొత్త ఫుడ్ ఆర్డర్*',
        '----------------------------------',
        `🆔 *ఆర్డర్ ఐడీ:* ${orderId}`,
        `👤 *కస్టమర్ పేరు:* ${form.customer_name}`,
        `📞 *ఫోన్ నంబర్:* ${form.phone}`,
        ...(form.shop_name.trim() ? [`🏪 *కేఫ్ / షాప్:* ${form.shop_name}`] : []),
        `🍕 *కావాల్సిన ఐటమ్స్:* ${form.items_list}`,
        `📍 *డెలివరీ అడ్రస్:* ${form.delivery_address}`,
        '----------------------------------',
        'నమస్కారం, దయచేసి నా ఆర్డర్ కన్ఫర్మ్ చేయగలరు.',
      ].join('\n');
    }

    if (isDryFruitService) {
      const lines = [
        'నమస్తే Sspart Courier! ప్రీమియం డ్రై ఫ్రూట్స్ ఆర్డర్ (Dry Fruits Order):',
        trackingId ? `🔖 ట్రాకింగ్ ID: ${trackingId}` : '',
        `🌰 డ్రై ఫ్రూట్ (Item): ${form.categoryLabel}`,
        `👤 కస్టమర్ పేరు (Customer Name): ${form.customer_name}`,
        `📞 ఫోన్ నంబర్ (Phone Number): ${form.phone}`,
        `⚖️ పరిమాణం (Quantity): ${effectiveDryFruitQuantity}`,
        `📍 డెలివరీ అడ్రస్ (Delivery Address): ${form.delivery_address}`,
      ].filter(Boolean);
      return lines.join('\n\n');
    }

    if (isNonVegService) {
      const lines = [
        'నమస్తే Sspart Courier! నాన్వెజ్ పార్సెల్ ఆర్డర్ (Non-Veg Delivery):',
        trackingId ? `🔖 ట్రాకింగ్ ID: ${trackingId}` : '',
        `🍗 ఐటమ్ (Item): ${form.categoryLabel}`,
        `👤 కస్టమర్ పేరు (Customer Name): ${form.customer_name}`,
        `📞 ఫోన్ నంబర్ (Phone Number): ${form.phone}`,
        `🏪 షాప్ / సెంటర్ (Shop Name & Area): ${form.shop_name}`,
        `⚖️ పరిమాణం (Quantity / Kgs): ${form.nonveg_quantity}`,
        `📍 డెలివరీ అడ్రస్ (Delivery Address): ${form.delivery_address}`,
      ].filter(Boolean);
      return lines.join('\n\n');
    }

    const lines = [
      'నమస్తే Sspart Courier! కొత్త డెలివరీ ఆర్డర్ (New Order):',
      trackingId ? `🔖 ట్రాకింగ్ ID: ${trackingId}` : '',
      `📦 కేటగిరీ (Category): ${form.categoryLabel}`,
      `👤 కస్టమర్ పేరు (Name): ${form.customer_name}`,
      `📞 ఫోన్ నంబర్ (Phone): ${form.phone}`,
      `🏪 షాప్ / హోటల్ (Shop/Center): ${form.shop_name}`,
      `📝 కావాల్సిన ఐటమ్స్ (Items):\n${form.items_list}`,
      `📍 డెలివరీ అడ్రస్ (Address): ${form.delivery_address}`,
    ].filter(Boolean);
    return lines.join('\n\n');
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 10) {
      setError('దయచేసి సరైన 10 అంకెల ఫోన్ నంబర్ నమోదు చేయండి (Enter a valid 10-digit phone number).');
      return;
    }

    if (isSalonService && !form.salon_service.trim()) {
      setError('దయచేసి మీకు కావాల్సిన సర్వీస్ నమోదు చేయండి (Enter the grooming service needed).');
      return;
    }

    if (isDryCleaningService && !form.items_list.trim()) {
      setError('దయచేసి బట్టల వివరాలు / రకం నమోదు చేయండి (Enter clothes type e.g., Suits, Sarees).');
      return;
    }

    if (isPhysioService && !form.physio_time.trim()) {
      setError('దయచేసి కావాల్సిన తేదీ & సమయం నమోదు చేయండి (Enter preferred date and time).');
      return;
    }

    if (isTuitionService && !form.tuition_time.trim()) {
      setError('దయచేసి ప్రిఫర్డ్ టైమ్ నమోదు చేయండి (Enter preferred tuition time).');
      return;
    }

    if (isIceCreamService && !effectiveIceCreamDetails) {
      setError('దయచేసి ఐస్ క్రీమ్ ఫ్లేవర్ మరియు ప్యాక్ వివరాలు నమోదు చేయండి.');
      return;
    }

    if (isJonnaRotteService && !effectiveJonnaQuantity) {
      setError('దయచేసి ఎన్ని జొన్న రొట్టెలు కావాలో నమోదు చేయండి (Enter the number of rotis needed).');
      return;
    }

    if (isModatiMuddaService && !form.items_list.trim()) {
      setError('దయచేసి మొదటి ముద్ద నుండి కావాల్సిన పదార్థాలను ఎంచుకోండి లేదా రాయండి.');
      return;
    }

    if (isApplianceRepairService && !form.items_list.trim()) {
      setError('దయచేసి ఏ అప్లయన్స్ రిపేర్ కావాలో ఎంచుకోండి లేదా రాయండి.');
      return;
    }

    if (isTelanganaSnacksService && !form.items_list.trim()) {
      setError('దయచేసి కావాల్సిన పిండి వంటలను ఎంచుకోండి లేదా రాయండి.');
      return;
    }

    if (isLadyBeauticianService && !form.items_list.trim()) {
      setError('దయచేసి కావాల్సిన బ్యూటీ సర్వీసులను ఎంచుకోండి లేదా రాయండి.');
      return;
    }

    if (isMedicalAppointmentService && !form.items_list.trim()) {
      setError('దయచేసి డాక్టర్ / నర్స్ / డెంటిస్ట్ / ల్యాబ్ టెస్ట్ సేవను ఎంచుకోండి లేదా రాయండి.');
      return;
    }

    if (isWeldingTechnicianService && !form.items_list.trim()) {
      setError('దయచేసి కావాల్సిన వెల్డింగ్ పని వివరాలను ఎంచుకోండి లేదా రాయండి.');
      return;
    }

    if (isPlumberService && !form.items_list.trim()) {
      setError('దయచేసి కావాల్సిన ప్లంబింగ్ పని వివరాలను ఎంచుకోండి లేదా రాయండి.');
      return;
    }

    if (isElectricianService && !form.items_list.trim()) {
      setError('దయచేసి కావాల్సిన ఎలక్ట్రికల్ / వైరింగ్ పని వివరాలను ఎంచుకోండి లేదా రాయండి.');
      return;
    }

    if (isCarpenterService && !form.items_list.trim()) {
      setError('దయచేసి కావాల్సిన కార్పెంటర్ / వుడ్ వర్క్ వివరాలను ఎంచుకోండి లేదా రాయండి.');
      return;
    }

    if (isSofaRepairService && !form.items_list.trim()) {
      setError('దయచేసి కావాల్సిన సోఫా / కుషన్ రిపేర్ వివరాలను ఎంచుకోండి లేదా రాయండి.');
      return;
    }

    if (isCarMechanicService && !form.items_list.trim()) {
      setError('దయచేసి కావాల్సిన కార్ మెకానిక్ / ఇంజిన్ రిపేర్ వివరాలను ఎంచుకోండి లేదా రాయండి.');
      return;
    }

    if (isBikeRepairService && !form.items_list.trim()) {
      setError('దయచేసి కావాల్సిన బైక్ రిపేర్ / సర్వీసింగ్ వివరాలను ఎంచుకోండి లేదా రాయండి.');
      return;
    }

    if (isCarePetClinicService && (!form.pet_details.trim() || !form.pet_time.trim() || !form.items_list.trim())) {
      setError('దయచేసి పెంపుడు జంతువు వివరాలు, చికిత్స రకం మరియు ప్రిఫర్డ్ టైమ్ నమోదు చేయండి.');
      return;
    }

    if (
      isPackersMoversService &&
      (!form.shop_name.trim() || !form.items_list.trim() || !form.shift_date.trim())
    ) {
      setError('దయచేసి పికప్ లొకేషన్, సామాగ్రి వివరాలు మరియు షిఫ్టింగ్ తేదీ నమోదు చేయండి.');
      return;
    }

    if (isInsuranceService && !form.items_list.trim()) {
      setError('దయచేసి కావాల్సిన ఇన్సూరెన్స్ రకం (బైక్, కారు, కమర్షియల్ లేదా హెల్త్) ఎంచుకోండి లేదా రాయండి.');
      return;
    }

    if (isAutoBrandingService && (!form.auto_count.trim() || !form.items_list.trim())) {
      setError('దయచేసి కావాల్సిన ఆటోల సంఖ్య మరియు ప్రకటన వివరాలను నమోదు చేయండి.');
      return;
    }

    if (isCctvCameraService && !form.items_list.trim()) {
      setError('దయచేసి కావాల్సిన సీసీ కెమెరా సర్వీస్ వివరాలను ఎంచుకోండి లేదా రాయండి.');
      return;
    }

    if (isTempCarDriverService && !form.items_list.trim()) {
      setError('దయచేసి కావాల్సిన కార్ డ్రైవర్ ట్రిప్ రకం లేదా వివరాలను ఎంచుకోండి లేదా రాయండి.');
      return;
    }

    if (isCabAttachmentService && !form.items_list.trim()) {
      setError('దయచేసి మీ క్యాబ్ / SUV / సెడాన్ వాహన రకం మరియు మోడల్ వివరాలను నమోదు చేయండి.');
      return;
    }

    if (isOwnerToOwnerCarService && !form.items_list.trim()) {
      setError('దయచేసి కారు కొనాలా లేదా అమ్మాలా మరియు మోడల్ వివరాలను నమోదు చేయండి.');
      return;
    }

    if (isWeddingMandapService && !form.items_list.trim()) {
      setError('దయచేసి మండప అలంకరణ, రిసెప్షన్ స్టేజ్ లేదా ఈవెంట్ మేనేజ్మెంట్ వివరాలను ఎంచుకోండి.');
      return;
    }

    if (isMosquitoCurtainsService && !form.items_list.trim()) {
      setError('దయచేసి కావాల్సిన దోమతెర కర్టెన్స్ వివరాలు లేదా తలుపుల సంఖ్య నమోదు చేయండి.');
      return;
    }

    if (isSpecialFoodMenuService && !form.items_list.trim()) {
      setError('దయచేసి Burger, Pizza లేదా Sandwich లో కావాల్సిన ఐటమ్స్ ఎంచుకోండి లేదా రాయండి.');
      return;
    }

    if (isDryFruitService && !effectiveDryFruitQuantity) {
      setError('దయచేసి కావాల్సిన పరిమాణం నమోదు చేయండి (Enter the quantity needed).');
      return;
    }

    if (isNonVegService && !form.nonveg_quantity.trim()) {
      setError('దయచేసి ఎంత పరిమాణం కావాలో నమోదు చేయండి (Enter quantity e.g., 500g, 1kg).');
      return;
    }

    if (isHomeServiceGroup && !techTermsAccepted) {
      setError('దయచేసి ముందుగా నిబంధనలకు అంగీకరిస్తున్నట్లు టిక్ (✓) పెట్టండి.');
      return;
    }

    setSubmitting(true);
    let trackingId: string | null = null;
    let serverFare: number | null = null;

    try {
      const res = await fetch(`${API}/pickup-requests`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          sender_name: form.customer_name,
          phone: form.phone,
          pickup_location: isSalonService
            ? `Home Salon (${form.time_slot})`
            : isPhysioService
            ? `Physiotherapy Home Visit (${form.physio_time})`
            : isTuitionService
            ? `Home Tuition (${form.tuition_time})`
            : isCarWashService
            ? `Car Wash Service (${form.time_slot})`
            : isAcService
            ? `AC Technician Home Visit (${form.time_slot})`
            : isJcbService
            ? `JCB Earth Mover (${form.pickup_date})`
            : isDryCleaningService
            ? form.delivery_address
            : isJonnaRotteService
            ? 'Fresh Jonna Rotte Kitchen, Vanasthalipuram'
            : isModatiMuddaService
            ? 'మొదటి ముద్ద - చిరుధాన్యాల పలహారశాల'
            : isTelanganaSnacksService
            ? 'తెలంగాణ పిండి వంటలు (Homemade Snacks Hub)'
            : isApplianceRepairService
            ? `Home Appliance Technician (${form.time_slot})`
            : isLadyBeauticianService
            ? `Lady Beautician Home Visit (${form.time_slot})`
            : isMedicalAppointmentService
            ? `Medical Appointment / Home Care (${form.time_slot})`
            : isWeldingTechnicianService
            ? `Welding Technician Visit (${form.time_slot})`
            : isPlumberService
            ? `Plumber Technician Visit (${form.time_slot})`
            : isElectricianService
            ? `Electrician Home Visit (${form.time_slot})`
            : isCarpenterService
            ? `Carpenter Woodwork Visit (${form.time_slot})`
            : isSofaRepairService
            ? `Sofa Repair Technician Visit (${form.time_slot})`
            : isCarMechanicService
            ? `Car Mechanic Technician Visit (${form.time_slot})`
            : isBikeRepairService
            ? `Bike Mechanic Service Visit (${form.time_slot})`
            : isCarePetClinicService
            ? `Care Pet Clinic (${form.pet_time})`
            : isPackersMoversService
            ? form.shop_name
            : isInsuranceService
            ? 'Sspart Insurance Desk, Vanasthalipuram'
            : isAutoBrandingService
            ? `Auto Hood & Ads Branding (${form.auto_count})`
            : isCctvCameraService
            ? `CCTV Camera Technician (${form.time_slot})`
            : isTempCarDriverService
            ? `Temporary Car Driver Visit (${form.time_slot})`
            : isCabAttachmentService
            ? `IT Cab Attachment Desk (${form.time_slot})`
            : isOwnerToOwnerCarService
            ? `Owner to Owner Car Desk (${form.time_slot})`
            : isWeddingMandapService
            ? `Grand Wedding & Event Settings (${form.pickup_date})`
            : isMosquitoCurtainsService
            ? `Mosquito Curtains Technician (${form.time_slot})`
            : isSpecialFoodMenuService
            ? form.shop_name.trim() || 'Local Café / Fast Food Center'
            : isDryFruitService
            ? 'Premium Dry Fruits Hub, Vanasthalipuram'
            : form.shop_name,
          drop_location: form.delivery_address,
          receiver_name: form.customer_name,
          receiver_phone: form.phone,
          item_category: form.categoryLabel,
          parcel_weight: isSalonService
            ? 'Service'
            : isPhysioService
            ? 'Home Visit'
            : isTuitionService
            ? 'Home Tuition'
            : isCarWashService
            ? form.car_type
            : isAcService
            ? form.ac_type
            : isJcbService
            ? form.jcb_duration
            : isIceCreamService
            ? form.ice_cream_pack
            : isDryCleaningService
            ? 'Laundry Pickup'
            : isJonnaRotteService
            ? effectiveJonnaQuantity
            : isModatiMuddaService || isTelanganaSnacksService
            ? 'Food Parcel'
            : isApplianceRepairService
            ? 'Technician Visit'
            : isLadyBeauticianService
            ? 'Beauty Home Visit'
            : isMedicalAppointmentService
            ? 'Medical Appointment'
            : isWeldingTechnicianService
            ? 'Welding Technician'
            : isPlumberService
            ? 'Plumber Visit'
            : isElectricianService
            ? 'Electrician Visit'
            : isCarpenterService
            ? 'Carpenter Visit'
            : isSofaRepairService
            ? 'Sofa Repair Visit'
            : isCarMechanicService
            ? 'Car Mechanic Visit'
            : isBikeRepairService
            ? 'Bike Repair Visit'
            : isCarePetClinicService
            ? 'Pet Clinic Appointment'
            : isPackersMoversService
            ? 'Packers & Movers'
            : isInsuranceService
            ? 'Insurance Policy'
            : isAutoBrandingService
            ? 'Auto Branding Campaign'
            : isCctvCameraService
            ? 'CCTV Technician Visit'
            : isTempCarDriverService
            ? 'Temporary Driver'
            : isCabAttachmentService
            ? 'IT Cab Attachment'
            : isOwnerToOwnerCarService
            ? 'Owner to Owner Car'
            : isWeddingMandapService
            ? 'Wedding & Event Settings'
            : isMosquitoCurtainsService
            ? 'Mosquito Door Curtains'
            : isSpecialFoodMenuService
            ? 'Fast Food Parcel'
            : isDryFruitService
            ? effectiveDryFruitQuantity
            : isNonVegService
            ? form.nonveg_quantity
            : '1 kg',
          delivery_option: 'express',
          parcel_details: isSalonService
            ? `${form.salon_service} · Slot: ${form.time_slot}`
            : isPhysioService
            ? `${form.physio_problem} · Time: ${form.physio_time}`
            : isTuitionService
            ? `${form.tuition_subject} · Time: ${form.tuition_time}`
            : isCarWashService
            ? `${form.car_type} · ${form.car_wash_package} · Slot: ${form.time_slot}`
            : isAcService
            ? `${form.ac_type} · ${form.ac_service_type} · Slot: ${form.time_slot}`
            : isJcbService
            ? `${form.jcb_work_type} · ${form.jcb_duration} · Date: ${form.pickup_date}`
            : isIceCreamService
            ? `Ice Cream: ${effectiveIceCreamDetails}`
            : isDryCleaningService
            ? `${form.items_list} · Pickup: ${form.pickup_date} (${form.time_slot})`
            : isJonnaRotteService
            ? `జొన్న రొట్టెలు: ${effectiveJonnaQuantity} · ${form.jonna_addon} · Slot: ${form.time_slot}`
            : isModatiMuddaService
            ? `మొదటి ముద్ద పార్సల్: ${form.items_list}`
            : isTelanganaSnacksService
            ? `తెలంగాణ పిండి వంటలు: ${form.items_list}`
            : isApplianceRepairService
            ? `Appliance Repair: ${form.items_list} · Slot: ${form.time_slot}`
            : isLadyBeauticianService
            ? `Lady Beautician: ${form.items_list} · Slot: ${form.time_slot}`
            : isMedicalAppointmentService
            ? `Medical Appointment: ${form.items_list} · Slot: ${form.time_slot}`
            : isWeldingTechnicianService
            ? `Welding Service: ${form.items_list} · Slot: ${form.time_slot}`
            : isPlumberService
            ? `Plumber Service: ${form.items_list} · Slot: ${form.time_slot}`
            : isElectricianService
            ? `Electrician Service: ${form.items_list} · Slot: ${form.time_slot}`
            : isCarpenterService
            ? `Carpenter Service: ${form.items_list} · Slot: ${form.time_slot}`
            : isSofaRepairService
            ? `Sofa Repair: ${form.items_list} · Slot: ${form.time_slot}`
            : isCarMechanicService
            ? `Car Mechanic: ${form.items_list} · Slot: ${form.time_slot}`
            : isBikeRepairService
            ? `Bike Repair: ${form.items_list} · Slot: ${form.time_slot}`
            : isCarePetClinicService
            ? `Pet: ${form.pet_details} · ${form.items_list} · Time: ${form.pet_time}`
            : isPackersMoversService
            ? `Packers & Movers: ${form.items_list} · Date: ${form.shift_date}`
            : isInsuranceService
            ? `Insurance: ${form.items_list}`
            : isAutoBrandingService
            ? `Auto Ads (${form.auto_count}): ${form.items_list}`
            : isCctvCameraService
            ? `CCTV Service: ${form.items_list} · Slot: ${form.time_slot}`
            : isTempCarDriverService
            ? `Temp Car Driver: ${form.items_list} · Slot: ${form.time_slot}`
            : isCabAttachmentService
            ? `IT Cab Attachment: ${form.items_list} · Slot: ${form.time_slot}`
            : isOwnerToOwnerCarService
            ? `Owner-to-Owner Car: ${form.items_list} · Slot: ${form.time_slot}`
            : isWeddingMandapService
            ? `Wedding & Event Settings: ${form.items_list} · Event Date: ${form.pickup_date}`
            : isMosquitoCurtainsService
            ? `Mosquito Door Curtains: ${form.items_list} · Slot: ${form.time_slot}`
            : isSpecialFoodMenuService
            ? `Special Cafe Order: ${form.items_list}`
            : isDryFruitService
            ? `${form.categoryLabel} · Quantity: ${effectiveDryFruitQuantity}`
            : isNonVegService
            ? `${form.categoryLabel} · Quantity: ${form.nonveg_quantity}`
            : form.items_list,
          terms_accepted: true,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        trackingId = data.tracking_id || null;
        serverFare = typeof data.fare === 'number' ? data.fare : null;
      }
    } catch {
      // Proceed smoothly to WhatsApp handoff
    } finally {
      setSubmitting(false);
    }

    const messageText = buildWhatsAppMessage(trackingId);
    const riderSafeSummary = buildRiderSafeInvoice({
      orderId: trackingId || `SSPOT-${Math.floor(1000 + Math.random() * 9000)}`,
      customerName: form.customer_name.trim(),
      pickupLocation: isSalonService
        ? `Home Salon (${form.time_slot})`
        : isPhysioService
        ? `Physiotherapy Home Visit (${form.physio_time})`
        : isTuitionService
        ? `Home Tuition (${form.tuition_time})`
        : isCarWashService
        ? `Car Wash Service (${form.time_slot})`
        : isAcService
        ? `AC Technician Home Visit (${form.time_slot})`
        : isJcbService
        ? `JCB Earth Mover (${form.pickup_date})`
        : isDryCleaningService
        ? form.delivery_address
        : isJonnaRotteService
        ? 'Fresh Jonna Rotte Kitchen, Vanasthalipuram'
        : isModatiMuddaService
        ? 'మొదటి ముద్ద - చిరుధాన్యాల పలహారశాల'
        : isTelanganaSnacksService
        ? 'తెలంగాణ పిండి వంటలు (Homemade Snacks Hub)'
        : isApplianceRepairService
        ? `Home Appliance Technician (${form.time_slot})`
        : isLadyBeauticianService
        ? `Lady Beautician Home Visit (${form.time_slot})`
        : isMedicalAppointmentService
        ? `Medical Appointment (${form.time_slot})`
        : isWeldingTechnicianService
        ? `Welding Technician (${form.time_slot})`
        : isPlumberService
        ? `Plumber Technician (${form.time_slot})`
        : isElectricianService
        ? `Electrician Visit (${form.time_slot})`
        : isCarpenterService
        ? `Carpenter Visit (${form.time_slot})`
        : isSofaRepairService
        ? `Sofa Repair Visit (${form.time_slot})`
        : isCarMechanicService
        ? `Car Mechanic Visit (${form.time_slot})`
        : isBikeRepairService
        ? `Bike Repair Visit (${form.time_slot})`
        : isCarePetClinicService
        ? `Care Pet Clinic (${form.pet_time})`
        : isPackersMoversService
        ? form.shop_name
        : isInsuranceService
        ? 'Sspart Insurance Desk, Vanasthalipuram'
        : isAutoBrandingService
        ? `Auto Hood Branding (${form.auto_count})`
        : isCctvCameraService
        ? `CCTV Camera Technician (${form.time_slot})`
        : isTempCarDriverService
        ? `Temporary Car Driver (${form.time_slot})`
        : isCabAttachmentService
        ? `IT Cab Attachment (${form.time_slot})`
        : isOwnerToOwnerCarService
        ? `Owner to Owner Car (${form.time_slot})`
        : isWeddingMandapService
        ? `Wedding & Event Settings (${form.pickup_date})`
        : isMosquitoCurtainsService
        ? `Mosquito Curtains Technician (${form.time_slot})`
        : isSpecialFoodMenuService
        ? form.shop_name.trim() || 'Local Café / Fast Food Center'
        : isDryFruitService
        ? 'Premium Dry Fruits Hub, Vanasthalipuram'
        : form.shop_name,
      dropLocation: form.delivery_address,
      items: isSalonService
        ? `${form.salon_service} · ${form.time_slot}`
        : isPhysioService
        ? `${form.physio_problem} · Time: ${form.physio_time}`
        : isTuitionService
        ? `${form.tuition_subject} · Time: ${form.tuition_time}`
        : isCarWashService
        ? `${form.car_type} · ${form.car_wash_package}`
        : isAcService
        ? `${form.ac_type} · ${form.ac_service_type}`
        : isJcbService
        ? `${form.jcb_work_type} · ${form.jcb_duration}`
        : isIceCreamService
        ? `Ice Cream: ${effectiveIceCreamDetails}`
        : isJonnaRotteService
        ? `జొన్న రొట్టెలు: ${effectiveJonnaQuantity} · ${form.jonna_addon}`
        : isModatiMuddaService
        ? `మొదటి ముద్ద: ${form.items_list}`
        : isTelanganaSnacksService
        ? `తెలంగాణ పిండి వంటలు: ${form.items_list}`
        : isApplianceRepairService
        ? `Appliance Repair: ${form.items_list}`
        : isLadyBeauticianService
        ? `Lady Beautician: ${form.items_list}`
        : isMedicalAppointmentService
        ? `Medical Appointment: ${form.items_list}`
        : isWeldingTechnicianService
        ? `Welding Service: ${form.items_list}`
        : isPlumberService
        ? `Plumber Service: ${form.items_list}`
        : isElectricianService
        ? `Electrician Service: ${form.items_list}`
        : isCarpenterService
        ? `Carpenter Service: ${form.items_list}`
        : isSofaRepairService
        ? `Sofa Repair: ${form.items_list}`
        : isCarMechanicService
        ? `Car Mechanic: ${form.items_list}`
        : isBikeRepairService
        ? `Bike Repair: ${form.items_list}`
        : isCarePetClinicService
        ? `Pet: ${form.pet_details} · ${form.items_list}`
        : isPackersMoversService
        ? `Packers & Movers: ${form.items_list} · ${form.shift_date}`
        : isInsuranceService
        ? `Insurance: ${form.items_list}`
        : isAutoBrandingService
        ? `Auto Ads (${form.auto_count}): ${form.items_list}`
        : isCctvCameraService
        ? `CCTV Service: ${form.items_list}`
        : isTempCarDriverService
        ? `Temp Car Driver: ${form.items_list}`
        : isCabAttachmentService
        ? `IT Cab Attachment: ${form.items_list}`
        : isOwnerToOwnerCarService
        ? `Owner-to-Owner Car: ${form.items_list}`
        : isWeddingMandapService
        ? `Wedding & Event Settings: ${form.items_list} · ${form.pickup_date}`
        : isMosquitoCurtainsService
        ? `Mosquito Door Curtains: ${form.items_list}`
        : isSpecialFoodMenuService
        ? `Special Cafe Order: ${form.items_list}`
        : isDryFruitService
        ? `${form.categoryLabel} · ${effectiveDryFruitQuantity}`
        : isNonVegService
        ? `${form.categoryLabel} · ${form.nonveg_quantity}`
        : form.items_list,
      amount: serverFare !== null ? `₹${serverFare}` : '₹50+',
    });

    const targetWaBase = isCctvCameraService ? CCTV_WA : WA;
    const officeWaUrl = `${targetWaBase}?text=${encodeURIComponent(messageText)}`;

    try {
      await navigator.clipboard.writeText(messageText);
      setSummaryCopied(true);
      setTimeout(() => setSummaryCopied(false), 2500);
    } catch {
      // Clipboard unavailable
    }

    const resolvedOrderId = trackingId || `SSPOT-${Math.floor(1000 + Math.random() * 9000)}`;
    pushLiveBoyOrder({
      orderId: resolvedOrderId,
      name: form.customer_name.trim(),
      phone: form.phone.trim(),
      pickup: form.shop_name.trim() || form.categoryLabel,
      drop: form.delivery_address.trim(),
      items: form.items_list.trim() || form.categoryLabel,
    });
    playOrderRingTone();

    setConfirmed({
      trackingId,
      customerName: form.customer_name.trim(),
      waUrl: WHATSAPP_GROUP_URL,
      formattedSummary: messageText,
      riderSafeSummary,
    });

    const link = document.createElement('a');
    link.href = officeWaUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const copyTracking = async () => {
    if (!confirmed?.trackingId) return;
    try {
      await navigator.clipboard.writeText(confirmed.trackingId);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard unavailable
    }
  };

  const inputClass =
    'mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#FF6B00] focus:outline-none focus:ring-2 focus:ring-orange-500/20';

  const selectedSalonList = form.salon_service
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

  const selectedDryCleaningList = form.items_list
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/60 p-0 sm:p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-modal-title"
      data-testid="order-modal"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg max-h-[92vh] overflow-y-auto rounded-t-2xl sm:rounded-2xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white px-5 py-4">
          <div>
            <p className="text-xs font-semibold text-[#FF6B00]">
              {isSalonService
                ? 'హోమ్ సెలూన్ బుకింగ్ · Home Salon Booking'
                : isPhysioService
                ? 'ఫిజియోథెరపీ హోమ్ కేర్ · Physiotherapy Home Visit'
                : isTuitionService
                ? 'హోమ్ ట్యూషన్ సేవలు · Book Home Teacher'
                : isIceCreamService
                ? 'ఐస్ క్రీమ్ డెలివరీ · Chilled Express Delivery'
                : isCarWashService
                ? 'ప్రొఫెషనల్ కార్ వాషింగ్ · మీ కారును కొత్తదానిలా మెరిపించండి'
                : isAcService
                ? 'ప్రొఫెషనల్ ఏసీ సర్వీస్ & రిపేర్ · AC Technician Visit'
                : isJcbService
                ? 'ఎర్త్ మూవర్ JCB సర్వీస్ · Earth Mover & Site Work'
                : isDryCleaningService
                ? 'డ్రై క్లీనింగ్ & లాండ్రీ పికప్ · Laundry & Ironing'
                : isModatiMuddaService
                ? 'మొదటి ముద్ద · చిరుధాన్యాలతో సంప్రదాయ పలహారశాల'
                : isTelanganaSnacksService
                ? 'తెలంగాణ పిండి వంటలు · Homemade Traditional Snacks'
                : isApplianceRepairService
                ? 'తక్షణ డోర్‌స్టెప్ టెక్నీషియన్ సర్వీస్ · Home Appliance Repair'
                : isLadyBeauticianService
                ? 'ప్రొఫెషనల్ డోర్‌స్టెప్ బ్యూటీ సర్వీస్ · Lady Beautician at Home'
                : isMedicalAppointmentService
                ? 'మెడికల్ అపాయింట్మెంట్ బుకింగ్ · Doctor, Nurse, Dentist & Lab'
                : isWeldingTechnicianService
                ? 'నిపుణులైన వెల్డింగ్ సర్వీస్ · Gates, Grills & Metal Fabrication'
                : isPlumberService
                ? 'తక్షణ ప్లంబింగ్ & పైప్ రిపేర్ సర్వీస్ · Taps, Leaks & Motor Work'
                : isElectricianService
                ? 'తక్షణ హౌస్ వైరింగ్ & ఎలక్ట్రికల్ సర్వీస్ · Wiring, Fans & MCB Repair'
                : isCarpenterService
                ? 'కార్పెంటర్ సర్వీసెస్ · Woodwork, Furniture & Repairs'
                : isSofaRepairService
                ? 'సోఫా రిపేర్ & కుషన్ సర్వీసెస్ · Upholstery & Cushion Work'
                : isCarMechanicService
                ? 'కార్ మెకానిక్ సర్వీసెస్ · Engine Checkup & Car Repairs'
                : isBikeRepairService
                ? 'బైక్ రిపేర్ సర్వీసెస్ · Engine Work, Servicing & Breakdown'
                : isCarePetClinicService
                ? '🐾 Care Pet Clinic · మీ పెంపుడు జంతువుల కోసం ఉత్తమ వైద్య సేవలు'
                : isPackersMoversService
                ? '🚚 S Spot Packers & Movers · ఇంటి మార్పు & ఆఫీస్ షిఫ్టింగ్ సురక్షితంగా'
                : isInsuranceService
                ? '🛡️ అన్ని రకాల ఇన్సూరెన్స్ సేవలు · Bike, Commercial Vehicle & Health'
                : isAutoBrandingService
                ? '🛺 ఆటో యాడ్స్ & టెంటు బ్రాండింగ్ · Auto Hood & Ads Branding'
                : isCctvCameraService
                ? '📷 సీసీ కెమెరా సర్వీస్ బుకింగ్ · CCTV Installation & Repair'
                : isTempCarDriverService
                ? '🚘 టెంపరరీ కార్ డ్రైవర్ సర్వీస్ · Local & Outstation Driver'
                : isCabAttachmentService
                ? '🚕 క్యాబ్ అటాచ్మెంట్ సర్వీస్ · IT Company Cab, SUV & Sedan Attachment'
                : isOwnerToOwnerCarService
                ? '🤝 ఓనర్ టు ఓనర్ కార్ సర్వీస్ · Direct Car Buy & Sell (Zero Middlemen)'
                : isWeddingMandapService
                ? 'గ్రాండ్ వెడ్డింగ్ & ఈవెంట్ సెట్టింగ్స్ · Mandap Decoration & Stage Designs'
                : isMosquitoCurtainsService
                ? 'మస్కిటో డోర్ కర్టెన్స్ & టెక్నీషియన్ సర్వీసెస్ · Custom Magnetic Fitting'
                : isSpecialFoodMenuService
                ? '🍔 మా ప్రత్యేక రుచులు · Tasty Burger, Delicious Pizza & Grilled Sandwich'
                : isDryFruitService
                ? 'ప్రీమియం డ్రై ఫ్రూట్స్ ఆర్డర్ · Dry Fruits Delivery'
                : isNonVegService
                ? 'నాన్వెజ్ పార్సెల్ ఆర్డర్ · Fresh Chicken, Fish & Mutton'
                : 'తక్షణ ఆర్డర్ ఫారమ్ · Express Order'}
            </p>
            <h2 id="order-modal-title" className="font-display text-lg font-bold text-slate-900">
              {activeCategoryObj.modalLabel || (
                <>
                  {activeCategoryObj.titleTe}{' '}
                  <span className="text-sm font-medium text-slate-500">
                    ({activeCategoryObj.titleEn})
                  </span>
                </>
              )}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking form"
            data-testid="close-order-modal"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-5 pb-7 sm:p-6">
          {confirmed ? (
            <div data-testid="order-modal-confirmation" className="space-y-4 py-2">
              <div className="flex items-start gap-3">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-[#10B981] shrink-0">
                  <CheckCircle2 size={22} />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-slate-900">
                    {isSalonService ||
                    isPhysioService ||
                    isTuitionService ||
                    isCarWashService ||
                    isAcService ||
                    isJcbService ||
                    isMedicalAppointmentService ||
                    isWeldingTechnicianService ||
                    isPlumberService ||
                    isElectricianService ||
                    isCarpenterService ||
                    isSofaRepairService ||
                    isCarMechanicService ||
                    isBikeRepairService ||
                    isCarePetClinicService ||
                    isPackersMoversService ||
                    isInsuranceService ||
                    isAutoBrandingService ||
                    isCctvCameraService ||
                    isTempCarDriverService ||
                    isCabAttachmentService ||
                    isOwnerToOwnerCarService ||
                    isWeddingMandapService ||
                    isMosquitoCurtainsService
                      ? 'బుకింగ్ సిద్ధమైంది! (Booking Ready)'
                      : 'ఆర్డర్ నమోదైంది! (Order Ready)'}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    ధన్యవాదాలు {confirmed.customerName}! మీ ఆర్డర్ వివరాలు విజయవంతంగా తీసుకోబడ్డాయి.
                    ఇప్పుడు మా వాట్సాప్ గ్రూప్ ఓపెన్ అవుతుంది.
                  </p>
                </div>
              </div>

              {confirmed.trackingId && (
                <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
                  <div>
                    <span className="block text-[11px] font-semibold text-slate-500">
                      BOOKING / TRACKING ID
                    </span>
                    <strong className="font-mono text-lg font-bold text-slate-900 tabular-nums">
                      {confirmed.trackingId}
                    </strong>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={copyTracking}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                    >
                      <Copy size={13} />
                      {copied ? 'Copied' : 'Copy'}
                    </button>
                    <Link
                      to={`/track?id=${confirmed.trackingId}`}
                      onClick={onClose}
                      className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800"
                    >
                      Track
                    </Link>
                  </div>
                </div>
              )}

              <div className="rounded-xl border border-dashed border-[#d35400] bg-[#fff9f2] p-3 text-xs text-slate-800">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="font-semibold text-[#9a3412]">
                    ఆఫీస్ ఇన్వైస్ &amp; ఆర్డర్ వివరాలు (Office Invoice):
                  </span>
                  <button
                    type="button"
                    onClick={async () => {
                      try {
                        await navigator.clipboard.writeText(confirmed.formattedSummary);
                        setSummaryCopied(true);
                        setTimeout(() => setSummaryCopied(false), 2000);
                      } catch {
                        // Clipboard unavailable
                      }
                    }}
                    className="inline-flex items-center gap-1 rounded-lg border border-amber-300 bg-white px-2.5 py-1 text-[11px] font-semibold text-amber-950 hover:bg-amber-50 cursor-pointer"
                  >
                    {summaryCopied ? <Check size={12} /> : <Copy size={12} />}
                    {summaryCopied ? 'కాపీ అయింది' : 'వివరాలు కాపీ చేయండి'}
                  </button>
                </div>
                <pre className="max-h-40 overflow-y-auto whitespace-pre-wrap rounded-lg bg-white p-2.5 font-sans text-[11px] text-slate-800 border border-amber-200/80">
                  {confirmed.formattedSummary}
                </pre>
              </div>

              <div className="flex flex-col gap-2.5 pt-1">
                <a
                  href={`${WA}?text=${encodeURIComponent(confirmed.formattedSummary)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="whatsapp-confirm-link"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#25d366] px-5 py-3.5 text-sm font-bold text-white shadow-sm hover:bg-[#1ebe5d] transition-colors"
                >
                  <MessageCircle size={18} />
                  <span>ఆఫీస్ WhatsApp కు పంపు (Send to Office)</span>
                  <ArrowUpRight size={16} />
                </a>
                <a
                  href={`https://api.whatsapp.com/send?text=${encodeURIComponent(
                    confirmed.riderSafeSummary
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="whatsapp-rider-safe-link"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#007bff] px-5 py-3 text-xs sm:text-sm font-bold text-white shadow-sm hover:bg-[#0056b3] transition-colors"
                >
                  <span>🛵 రైడర్ల గ్రూప్కు పంపు (కస్టమర్ నంబర్ లేకుండా)</span>
                  <ArrowUpRight size={15} />
                </a>
                <button
                  type="button"
                  onClick={resetBookingForm}
                  data-testid="book-new-reset-button"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0277bd] px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-[#01579b] transition-colors cursor-pointer"
                >
                  <span>➕ Book New (కొత్త బుకింగ్ చేయండి)</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full rounded-xl border border-slate-200 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                >
                  మూసివేయండి (Close)
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={submit} data-testid="express-order-form" className="space-y-4">
              <label className="block text-xs font-semibold text-slate-700">
                సర్వీస్ కేటగిరీ (Selected Category)
                <select
                  name="categoryLabel"
                  value={form.categoryLabel}
                  onChange={update}
                  className={inputClass}
                >
                  {expressServices.map((s) => {
                    const label = getCategoryLabel(s);
                    return (
                      <option key={s.id} value={label}>
                        {label}
                      </option>
                    );
                  })}
                </select>
              </label>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-xs font-semibold text-slate-700">
                  {isTuitionService
                    ? '1. విద్యార్థి పేరు & తరగతి (Student Name & Class) *'
                    : isCarePetClinicService
                    ? '1. యజమాని పేరు (Owner Name) *'
                    : isAutoBrandingService
                    ? '1. వ్యాపారం / కంపెనీ పేరు (Business Name) *'
                    : '1. కస్టమర్ పేరు (Customer Name) *'}
                  <input
                    required
                    name="customer_name"
                    value={form.customer_name}
                    onChange={update}
                    placeholder={
                      isTuitionService
                        ? 'ఉదా: రాహుల్ - 8వ తరగతి'
                        : isCarePetClinicService
                        ? 'ఉదా: సురేష్'
                        : isAutoBrandingService
                        ? 'ఉదా: మీ షాప్ / కంపెనీ పేరు'
                        : 'మీ పూర్తి పేరు'
                    }
                    data-testid="order-customer-name"
                    className={inputClass}
                  />
                </label>
                <label className="block text-xs font-semibold text-slate-700">
                  {isTuitionService
                    ? '2. తల్లిదండ్రుల ఫోన్ నంబర్ (Parent Phone) *'
                    : '2. ఫోన్ నంబర్ (Phone Number) *'}
                  <input
                    required
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={update}
                    placeholder={isTuitionService ? 'ఉదా: 9876543210' : '10-digit mobile'}
                    data-testid="order-phone"
                    className={inputClass}
                  />
                </label>
              </div>

              {isSalonService ? (
                <>
                  <div className="space-y-2">
                    <span className="block text-xs font-semibold text-slate-700">
                      3. ఏ సర్వీస్ కావాలి? (Service Needed) *
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {SALON_SERVICES.map((opt) => {
                        const active = selectedSalonList.includes(opt);
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => toggleSalonOption(opt)}
                            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                              active
                                ? 'bg-[#FF6B00] text-white'
                                : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    <input
                      required
                      name="salon_service"
                      value={form.salon_service}
                      onChange={update}
                      placeholder="ఉదా: Haircut, Shaving, Beard Trim, Facial, Kids Haircut"
                      data-testid="salon-service-input"
                      className={inputClass}
                    />
                  </div>

                  <label className="block text-xs font-semibold text-slate-700">
                    4. కావాల్సిన సమయం / స్లాట్ (Preferred Time Slot) *
                    <select
                      name="time_slot"
                      value={form.time_slot}
                      onChange={update}
                      data-testid="salon-time-slot"
                      className={inputClass}
                    >
                      {SALON_TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block text-xs font-semibold text-slate-700">
                    5. ఇంటి అడ్రస్ (Home Address / Landmark) *
                    <input
                      required
                      name="delivery_address"
                      value={form.delivery_address}
                      onChange={update}
                      placeholder="ఇంటి నంబర్, కాలనీ, ల్యాండ్‌మార్క్, వనస్థలిపురం"
                      data-testid="order-delivery-address"
                      className={inputClass}
                    />
                  </label>
                </>
              ) : isDryCleaningService ? (
                <>
                  <div className="space-y-2">
                    <span className="block text-xs font-semibold text-slate-700">
                      3. బట్టల వివరాలు / రకం (Items / Clothes Type: e.g., Suits, Sarees, Regular Clothes, Blankets) *
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {DRY_CLEANING_TYPES.map((opt) => {
                        const active = selectedDryCleaningList.includes(opt);
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => toggleDryCleaningType(opt)}
                            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#FF6B00] text-white'
                                : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    <textarea
                      required
                      rows={2}
                      name="items_list"
                      value={form.items_list}
                      onChange={update}
                      placeholder={activeCategoryObj.itemsPlaceholder}
                      data-testid="dry-cleaning-items-input"
                      className={inputClass}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <span className="block text-xs font-semibold text-slate-700">
                      4. పికప్ కావాల్సిన తేదీ &amp; సమయం (Pickup Date &amp; Time Slot) *
                    </span>
                    <div className="grid gap-3 sm:grid-cols-2">
                      <input
                        required
                        type="date"
                        name="pickup_date"
                        value={form.pickup_date}
                        onChange={update}
                        data-testid="dry-cleaning-pickup-date"
                        className={inputClass}
                      />
                      <select
                        name="time_slot"
                        value={form.time_slot}
                        onChange={update}
                        data-testid="dry-cleaning-time-slot"
                        className={inputClass}
                      >
                        {SALON_TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <label className="block text-xs font-semibold text-slate-700">
                    5. ఇంటి అడ్రస్ (Pickup &amp; Delivery Address / Landmark) *
                    <input
                      required
                      name="delivery_address"
                      value={form.delivery_address}
                      onChange={update}
                      placeholder="ఇంటి నంబర్, కాలనీ, ల్యాండ్‌మార్క్, వనస్థలిపురం"
                      data-testid="order-delivery-address"
                      className={inputClass}
                    />
                  </label>
                </>
              ) : isPhysioService ? (
                <>
                  <div className="rounded-xl border border-sky-200 bg-sky-50/70 p-3 text-xs text-sky-900">
                    <p className="font-bold">
                      అనుభవజ్ఞులైన డాక్టర్లచే ఇంటి వద్దకే ఫిజియోథెరపీ సేవలు
                    </p>
                    <p className="mt-1 text-[11px] text-sky-800">
                      వెన్ను నొప్పి · మోకాళ్ల నొప్పులు · మెడ నొప్పి · పక్షవాతం (Paralysis)
                    </p>
                  </div>

                  <label className="block text-xs font-semibold text-slate-700">
                    3. సమస్య / చికిత్స వివరాలు (Condition / Treatment Needed) *
                    <select
                      required
                      name="physio_problem"
                      value={form.physio_problem}
                      onChange={update}
                      data-testid="physio-problem-select"
                      className={inputClass}
                    >
                      {PHYSIO_PROBLEMS.map((prob) => (
                        <option key={prob} value={prob}>
                          {prob}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block text-xs font-semibold text-slate-700">
                    4. కావాల్సిన తేదీ &amp; సమయం (Preferred Date &amp; Time) *
                    <input
                      required
                      name="physio_time"
                      value={form.physio_time}
                      onChange={update}
                      placeholder="ఉదా: రేపు ఉదయం 10 గంటలకు"
                      data-testid="physio-preferred-time"
                      className={inputClass}
                    />
                  </label>

                  <label className="block text-xs font-semibold text-slate-700">
                    5. ఇంటి అడ్రస్ / ఏరియా (Home Address / Area) *
                    <textarea
                      required
                      rows={2}
                      name="delivery_address"
                      value={form.delivery_address}
                      onChange={update}
                      placeholder="మీ పూర్తి అడ్రస్ రాయండి"
                      data-testid="order-delivery-address"
                      className={inputClass}
                    />
                  </label>
                </>
              ) : isTuitionService ? (
                <>
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 text-xs text-emerald-950">
                    <p className="font-bold">
                      అనుభవజ్ఞులైన టీచర్ల ద్వారా ఇంటి వద్దకే నాణ్యమైన ట్యూషన్
                    </p>
                    <p className="mt-1 text-[11px] text-emerald-800">
                      మ్యాథ్స్ (Maths) · సైన్స్ (Science) · ఇంగ్లీష్ (English) · అన్ని సబ్జెక్టులు (1st to 10th)
                    </p>
                  </div>

                  <label className="block text-xs font-semibold text-slate-700">
                    3. కావాల్సిన సబ్జెక్ట్ (Subject Needed) *
                    <select
                      required
                      name="tuition_subject"
                      value={form.tuition_subject}
                      onChange={update}
                      data-testid="tuition-subject-select"
                      className={inputClass}
                    >
                      {TUITION_SUBJECTS.map((subj) => (
                        <option key={subj} value={subj}>
                          {subj}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block text-xs font-semibold text-slate-700">
                    4. ప్రిఫర్డ్ టైమ్ (Preferred Time) *
                    <input
                      required
                      name="tuition_time"
                      value={form.tuition_time}
                      onChange={update}
                      placeholder="ఉదా: సాయంత్రం 5 నుండి 7 గంటల వరకు"
                      data-testid="tuition-preferred-time"
                      className={inputClass}
                    />
                  </label>

                  <label className="block text-xs font-semibold text-slate-700">
                    5. ఇంటి అడ్రస్ / ఏరియా (Home Address / Area) *
                    <textarea
                      required
                      rows={2}
                      name="delivery_address"
                      value={form.delivery_address}
                      onChange={update}
                      placeholder="మీ పూర్తి అడ్రస్ రాయండి"
                      data-testid="order-delivery-address"
                      className={inputClass}
                    />
                  </label>
                </>
              ) : isIceCreamService ? (
                <>
                  <div className="rounded-xl border-l-4 border-[#d81b60] bg-[#fce4ec] px-3.5 py-2.5 text-xs font-semibold text-[#880e4f]">
                    🍨 వేడిని మర్చిపోండి, చల్లని ఐస్ క్రీమ్తో చిల్ అవ్వండి! మీకు నచ్చిన ఫ్లేవర్ కరిగిపోకముందే వేగంగా ఇంటి వద్దకే డెలివరీ.
                  </div>

                  <div className="space-y-2">
                    <span className="block text-xs font-semibold text-slate-700">
                      3. ఏ ఐస్ క్రీమ్ పార్లర్ / బ్రాండ్ నుండి తేవాలి? (Parlour / Brand) *
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {ICE_CREAM_BRANDS.map((brand) => {
                        const active = form.shop_name === brand;
                        return (
                          <button
                            key={brand}
                            type="button"
                            onClick={() =>
                              setForm((prev) => ({...prev, shop_name: brand}))
                            }
                            className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#d81b60] text-white'
                                : 'border border-pink-200 bg-white text-slate-700 hover:bg-pink-50'
                            }`}
                          >
                            {brand}
                          </button>
                        );
                      })}
                    </div>
                    <input
                      required
                      name="shop_name"
                      value={form.shop_name}
                      onChange={update}
                      placeholder={activeCategoryObj.shopPlaceholder}
                      data-testid="order-shop-name"
                      className={inputClass}
                    />
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <label className="block text-xs font-semibold text-slate-700">
                      4. ఫ్లేవర్ (Flavor) *
                      <select
                        name="ice_cream_flavor"
                        value={form.ice_cream_flavor}
                        onChange={update}
                        data-testid="ice-cream-flavor-select"
                        className={inputClass}
                      >
                        {ICE_CREAM_FLAVORS.map((flav) => (
                          <option key={flav} value={flav}>
                            {flav}
                          </option>
                        ))}
                      </select>
                    </label>

                    <label className="block text-xs font-semibold text-slate-700">
                      ప్యాక్ / పరిమాణం (Pack Size) *
                      <select
                        name="ice_cream_pack"
                        value={form.ice_cream_pack}
                        onChange={update}
                        data-testid="ice-cream-pack-select"
                        className={inputClass}
                      >
                        {ICE_CREAM_PACKS.map((pack) => (
                          <option key={pack} value={pack}>
                            {pack}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>

                  <label className="block text-xs font-semibold text-slate-700">
                    ప్రత్యేక వివరాలు / ఇతర ఫ్లేవర్లు (Extra Flavors / Cones / Quantity){' '}
                    {form.ice_cream_pack === 'Custom' ? '*' : '(Optional)'}
                    <input
                      required={form.ice_cream_pack === 'Custom'}
                      name="ice_cream_custom"
                      value={form.ice_cream_custom}
                      onChange={update}
                      placeholder="ఉదా: 2 Chocolate Waffle Cones, 1 Mango 500ml Tub"
                      data-testid="ice-cream-custom-input"
                      className={inputClass}
                    />
                  </label>

                  <label className="block text-xs font-semibold text-slate-700">
                    5. డెలివరీ అడ్రస్ (Delivery Address / Landmark) *
                    <textarea
                      required
                      rows={2}
                      name="delivery_address"
                      value={form.delivery_address}
                      onChange={update}
                      placeholder="ఇంటి నంబర్, కాలనీ, ల్యాండ్‌మార్క్, వనస్థలిపురం"
                      data-testid="order-delivery-address"
                      className={inputClass}
                    />
                  </label>
                </>
              ) : isCarWashService ? (
                <>
                  <div className="rounded-xl border border-sky-200 bg-sky-50/80 p-3 text-xs text-sky-950">
                    <p className="font-bold">
                      🚗 ప్రొఫెషనల్ కార్ వాషింగ్ సర్వీస్ — మీ కారును కొత్తదానిలా మెరిపించండి
                    </p>
                    <p className="mt-1 text-[11px] text-sky-800">
                      ఫోమ్ వాష్ · ఇంటీరియర్ వాక్యూమ్ · డ్యాష్బోర్డ్ &amp; టైర్ పాలిష్ · డోర్‌స్టెప్ సర్వీస్
                    </p>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <label className="block text-xs font-semibold text-slate-700">
                      3. కారు రకం (Car Type) *
                      <select
                        name="car_type"
                        value={form.car_type}
                        onChange={update}
                        data-testid="car-type-select"
                        className={inputClass}
                      >
                        {CAR_TYPES.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </label>

                    <label className="block text-xs font-semibold text-slate-700">
                      4. వాష్ ప్యాకేజీ (Wash Package) *
                      <select
                        name="car_wash_package"
                        value={form.car_wash_package}
                        onChange={update}
                        data-testid="car-wash-package-select"
                        className={inputClass}
                      >
                        {CAR_WASH_PACKAGES.map((pkg) => (
                          <option key={pkg} value={pkg}>
                            {pkg}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>

                  <label className="block text-xs font-semibold text-slate-700">
                    5. కావాల్సిన సమయం / స్లాట్ (Preferred Time Slot) *
                    <select
                      name="time_slot"
                      value={form.time_slot}
                      onChange={update}
                      data-testid="car-wash-time-slot"
                      className={inputClass}
                    >
                      {SALON_TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block text-xs font-semibold text-slate-700">
                    6. ఇంటి అడ్రస్ / పార్కింగ్ లొకేషన్ (Address / Area) *
                    <textarea
                      required
                      rows={2}
                      name="delivery_address"
                      value={form.delivery_address}
                      onChange={update}
                      placeholder="ఇంటి నంబర్, కాలనీ, ల్యాండ్‌మార్క్, వనస్థలిపురం"
                      data-testid="order-delivery-address"
                      className={inputClass}
                    />
                  </label>
                </>
              ) : isAcService ? (
                <>
                  <div className="rounded-xl border border-cyan-200 bg-cyan-50/80 p-3 text-xs text-cyan-950">
                    <p className="font-bold">
                      ❄️ ప్రొఫెషనల్ ఏసీ సర్వీస్ &amp; రిపేర్ — మీ ఇంటి వద్దే అత్యుత్తమ ఏసీ టెక్నీషియన్ సేవలు
                    </p>
                    <p className="mt-1 text-[11px] text-cyan-900">
                      ఫోమ్ జెట్ క్లీనింగ్ · గ్యాస్ రీఫిల్ &amp; లీక్ చెక్ · రిపేర్ &amp; ఇన్స్టాలేషన్
                    </p>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <label className="block text-xs font-semibold text-slate-700">
                      3. ఏసీ రకం (AC Type) *
                      <select
                        name="ac_type"
                        value={form.ac_type}
                        onChange={update}
                        data-testid="ac-type-select"
                        className={inputClass}
                      >
                        {AC_TYPES.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </label>

                    <label className="block text-xs font-semibold text-slate-700">
                      4. కావాల్సిన సర్వీస్ (Service / Repair) *
                      <select
                        name="ac_service_type"
                        value={form.ac_service_type}
                        onChange={update}
                        data-testid="ac-service-type-select"
                        className={inputClass}
                      >
                        {AC_SERVICE_ISSUES.map((issue) => (
                          <option key={issue} value={issue}>
                            {issue}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>

                  <label className="block text-xs font-semibold text-slate-700">
                    5. కావాల్సిన సమయం / స్లాట్ (Preferred Time Slot) *
                    <select
                      name="time_slot"
                      value={form.time_slot}
                      onChange={update}
                      data-testid="ac-time-slot"
                      className={inputClass}
                    >
                      {SALON_TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block text-xs font-semibold text-slate-700">
                    6. ఇంటి అడ్రస్ / ఏరియా (Home Address / Area) *
                    <textarea
                      required
                      rows={2}
                      name="delivery_address"
                      value={form.delivery_address}
                      onChange={update}
                      placeholder="ఇంటి నంబర్, కాలనీ, ల్యాండ్‌మార్క్, వనస్థలిపురం"
                      data-testid="order-delivery-address"
                      className={inputClass}
                    />
                  </label>
                </>
              ) : isJcbService ? (
                <>
                  <div className="rounded-xl border border-amber-200 bg-amber-50/80 p-3 text-xs text-amber-950">
                    <p className="font-bold">
                      🚜 ఎర్త్ మూవర్ JCB సర్వీస్ — అనుభవజ్ఞులైన ఆపరేటర్‌తో సైట్ వర్క్
                    </p>
                    <p className="mt-1 text-[11px] text-amber-900">
                      ప్లాట్ క్లీనింగ్ &amp; లెవలింగ్ · ఫౌండేషన్ తవ్వకం · మట్టి/డెబ్రిస్ లోడింగ్
                    </p>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <label className="block text-xs font-semibold text-slate-700">
                      3. కావాల్సిన పని (Work Type) *
                      <select
                        name="jcb_work_type"
                        value={form.jcb_work_type}
                        onChange={update}
                        data-testid="jcb-work-type-select"
                        className={inputClass}
                      >
                        {JCB_WORK_TYPES.map((work) => (
                          <option key={work} value={work}>
                            {work}
                          </option>
                        ))}
                      </select>
                    </label>

                    <label className="block text-xs font-semibold text-slate-700">
                      4. వ్యవధి (Duration / Rental) *
                      <select
                        name="jcb_duration"
                        value={form.jcb_duration}
                        onChange={update}
                        data-testid="jcb-duration-select"
                        className={inputClass}
                      >
                        {JCB_DURATIONS.map((dur) => (
                          <option key={dur} value={dur}>
                            {dur}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>

                  <label className="block text-xs font-semibold text-slate-700">
                    5. కావాల్సిన తేదీ (Preferred Date) *
                    <input
                      required
                      type="date"
                      name="pickup_date"
                      value={form.pickup_date}
                      onChange={update}
                      data-testid="jcb-booking-date"
                      className={inputClass}
                    />
                  </label>

                  <label className="block text-xs font-semibold text-slate-700">
                    6. సైట్ లొకేషన్ / అడ్రస్ (Site Address / Area) *
                    <textarea
                      required
                      rows={2}
                      name="delivery_address"
                      value={form.delivery_address}
                      onChange={update}
                      placeholder="ప్లాట్ నంబర్, కాలనీ, ల్యాండ్‌మార్క్, వనస్థలిపురం"
                      data-testid="order-delivery-address"
                      className={inputClass}
                    />
                  </label>
                </>
              ) : isJonnaRotteService ? (
                <>
                  <div className="space-y-2">
                    <span className="block text-xs font-semibold text-slate-700">
                      3. ఎన్ని జొన్న రొట్టెలు కావాలి? (Number of Rotis: 5 / 10 / 15 / 20 / Custom) *
                    </span>
                    <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                      {JONNA_ROTTE_QUANTITIES.map((qty) => {
                        const active = form.jonna_quantity === qty;
                        return (
                          <button
                            key={qty}
                            type="button"
                            onClick={() =>
                              setForm((prev) => ({...prev, jonna_quantity: qty}))
                            }
                            data-testid={`jonna-qty-${qty.toLowerCase().replace(/\s+/g, '-')}`}
                            className={`rounded-lg py-2 px-2 font-mono text-xs font-bold transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#d35400] text-white'
                                : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                            }`}
                          >
                            {qty}
                          </button>
                        );
                      })}
                    </div>
                    {form.jonna_quantity === 'Custom' && (
                      <input
                        required
                        name="jonna_custom_quantity"
                        value={form.jonna_custom_quantity}
                        onChange={update}
                        placeholder="ఉదా: 25 Rotis / 30 Rotis (ఫంక్షన్ ఆర్డర్)"
                        data-testid="jonna-custom-qty-input"
                        className={inputClass}
                      />
                    )}
                  </div>

                  <div className="space-y-2">
                    <span className="block text-xs font-semibold text-slate-700">
                      4. తోడుగా ఏమి కావాలి? (Optional Side / Add-on)
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      {JONNA_ROTTE_ADDONS.map((addon) => {
                        const active = form.jonna_addon === addon;
                        return (
                          <button
                            key={addon}
                            type="button"
                            onClick={() =>
                              setForm((prev) => ({...prev, jonna_addon: addon}))
                            }
                            className={`rounded-lg px-2.5 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#FF6B00] text-white'
                                : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                            }`}
                          >
                            {addon}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <label className="block text-xs font-semibold text-slate-700">
                    5. డెలివరీ సమయం (Preferred Delivery Slot) *
                    <select
                      name="time_slot"
                      value={form.time_slot}
                      onChange={update}
                      data-testid="jonna-time-slot"
                      className={inputClass}
                    >
                      {SALON_TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block text-xs font-semibold text-slate-700">
                    6. డెలివరీ అడ్రస్ (Delivery Address / Landmark) *
                    <input
                      required
                      name="delivery_address"
                      value={form.delivery_address}
                      onChange={update}
                      placeholder="ఇంటి నంబర్, కాలనీ, ల్యాండ్‌మార్క్, వనస్థలిపురం"
                      data-testid="order-delivery-address"
                      className={inputClass}
                    />
                  </label>
                </>
              ) : isModatiMuddaService ? (
                <>
                  <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3 text-xs text-amber-950">
                    <p className="font-bold">
                      మొదటి ముద్ద నుండి పార్సల్ తెచ్చి ఇవ్వబడును — చిరుధాన్యాలతో సంప్రదాయ పలహారశాల
                    </p>
                  </div>

                  <div className="space-y-2">
                    <span className="block text-xs font-semibold text-slate-700">
                      3. లభించే పదార్థాలు (Select Menu Items or Type Quantity) *
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {MODATI_MUDDA_MENU.map((item) => {
                        const active = form.items_list
                          .split(',')
                          .map((s) => s.trim())
                          .includes(item);
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => toggleModatiMuddaItem(item)}
                            className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                              active
                                ? 'bg-amber-900 text-white'
                                : 'border border-amber-200 bg-white text-slate-700 hover:bg-amber-50'
                            }`}
                          >
                            {active ? `✔ ${item}` : item}
                          </button>
                        );
                      })}
                    </div>
                    <textarea
                      required
                      rows={2}
                      name="items_list"
                      value={form.items_list}
                      onChange={update}
                      placeholder={activeCategoryObj.itemsPlaceholder}
                      data-testid="modati-mudda-items-input"
                      className={inputClass}
                    />
                  </div>

                  <label className="block text-xs font-semibold text-slate-700">
                    4. డెలివరీ అడ్రస్ (Delivery Address / Landmark) *
                    <textarea
                      required
                      rows={2}
                      name="delivery_address"
                      value={form.delivery_address}
                      onChange={update}
                      placeholder="ఇంటి నంబర్, కాలనీ, ల్యాండ్‌మార్క్, వనస్థలిపురం"
                      data-testid="order-delivery-address"
                      className={inputClass}
                    />
                  </label>
                </>
              ) : isApplianceRepairService ? (
                <>
                  <div className="rounded-xl border border-indigo-200 bg-sky-50/70 p-3 text-xs text-blue-950">
                    <p className="font-bold">
                      🛠️ తక్షణ డోర్‌స్టెప్ టెక్నీషియన్ సర్వీస్ — అనుభవజ్ఞులైన టెక్నీషియన్లచే నమ్మకమైన రిపేర్
                    </p>
                  </div>

                  <div className="space-y-2">
                    <span className="block text-xs font-semibold text-slate-700">
                      3. ఏ అప్లయన్స్ రిపేర్ కావాలి? (Select Appliance / Service Needed) *
                    </span>
                    <div className="flex flex-col gap-1.5">
                      {APPLIANCE_REPAIR_SERVICES.map((item) => {
                        const active = form.items_list
                          .split(',')
                          .map((s) => s.trim())
                          .includes(item);
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => toggleModatiMuddaItem(item)}
                            className={`rounded-lg px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#1e3a8a] text-white'
                                : 'border border-indigo-200 bg-white text-slate-700 hover:bg-sky-50'
                            }`}
                          >
                            {active ? `✔ ${item}` : item}
                          </button>
                        );
                      })}
                    </div>
                    <textarea
                      required
                      rows={2}
                      name="items_list"
                      value={form.items_list}
                      onChange={update}
                      placeholder={activeCategoryObj.itemsPlaceholder}
                      data-testid="appliance-repair-items-input"
                      className={inputClass}
                    />
                  </div>

                  <label className="block text-xs font-semibold text-slate-700">
                    4. కావాల్సిన సమయం / స్లాట్ (Preferred Time Slot) *
                    <select
                      name="time_slot"
                      value={form.time_slot}
                      onChange={update}
                      data-testid="appliance-time-slot"
                      className={inputClass}
                    >
                      {SALON_TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block text-xs font-semibold text-slate-700">
                    5. ఇంటి అడ్రస్ / ఏరియా (Home Address / Area) *
                    <textarea
                      required
                      rows={2}
                      name="delivery_address"
                      value={form.delivery_address}
                      onChange={update}
                      placeholder="ఇంటి నంబర్, కాలనీ, ల్యాండ్‌మార్క్, వనస్థలిపురం"
                      data-testid="order-delivery-address"
                      className={inputClass}
                    />
                  </label>
                </>
              ) : isTelanganaSnacksService ? (
                <>
                  <div className="rounded-xl border border-amber-300 bg-[#fff8e1] p-3 text-xs text-[#5d4037]">
                    <p className="font-extrabold text-[#b71c1c]">
                      🥨 తెలంగాణ పిండి వంటలు &amp; సంప్రదాయ స్నాక్స్ — స్వచ్ఛమైన ఇంటి వంటకాలు
                    </p>
                  </div>

                  <div className="space-y-2">
                    <span className="block text-xs font-semibold text-slate-700">
                      3. కావాల్సిన పిండి వంటలు ఎంచుకోండి (Select Snacks &amp; Quantity) *
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {TELANGANA_SNACKS_ITEMS.map((item) => {
                        const active = form.items_list
                          .split(',')
                          .map((s) => s.trim())
                          .includes(item);
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => toggleModatiMuddaItem(item)}
                            className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#b71c1c] text-white'
                                : 'border border-amber-300 bg-white text-[#5d4037] hover:bg-amber-50'
                            }`}
                          >
                            {active ? `✔ ${item}` : item}
                          </button>
                        );
                      })}
                    </div>
                    <textarea
                      required
                      rows={2}
                      name="items_list"
                      value={form.items_list}
                      onChange={update}
                      placeholder={activeCategoryObj.itemsPlaceholder}
                      data-testid="telangana-snacks-items-input"
                      className={inputClass}
                    />
                  </div>

                  <label className="block text-xs font-semibold text-slate-700">
                    4. డెలివరీ అడ్రస్ (Delivery Address / Landmark) *
                    <textarea
                      required
                      rows={2}
                      name="delivery_address"
                      value={form.delivery_address}
                      onChange={update}
                      placeholder="ఇంటి నంబర్, కాలనీ, ల్యాండ్‌మార్క్, వనస్థలిపురం"
                      data-testid="order-delivery-address"
                      className={inputClass}
                    />
                  </label>
                </>
              ) : isLadyBeauticianService ? (
                <>
                  <div className="rounded-xl border border-[#fecdd3] bg-[#fff1f2] p-3 text-xs text-[#881337]">
                    <p className="font-bold text-[#831843]">
                      💄 ప్రొఫెషనల్ డోర్స్టెప్ బ్యూటీ సర్వీస్ — అనుభవజ్ఞులైన లేడీ బ్యూటిషన్ సేవలు
                    </p>
                  </div>

                  <div className="space-y-2">
                    <span className="block text-xs font-semibold text-slate-700">
                      3. కావాల్సిన బ్యూటీ సర్వీసెస్ ఎంచుకోండి (Select Beauty Services) *
                    </span>
                    <div className="flex flex-col gap-1.5">
                      {LADY_BEAUTICIAN_SERVICES.map((item) => {
                        const active = form.items_list
                          .split(',')
                          .map((s) => s.trim())
                          .includes(item);
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => toggleModatiMuddaItem(item)}
                            className={`rounded-lg px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#be185d] text-white'
                                : 'border border-[#fecdd3] bg-white text-[#881337] hover:bg-[#fff1f2]'
                            }`}
                          >
                            {active ? `✔ ${item}` : item}
                          </button>
                        );
                      })}
                    </div>
                    <textarea
                      required
                      rows={2}
                      name="items_list"
                      value={form.items_list}
                      onChange={update}
                      placeholder={activeCategoryObj.itemsPlaceholder}
                      data-testid="lady-beautician-items-input"
                      className={inputClass}
                    />
                  </div>

                  <label className="block text-xs font-semibold text-slate-700">
                    4. కావాల్సిన సమయం / స్లాట్ (Preferred Time Slot) *
                    <select
                      name="time_slot"
                      value={form.time_slot}
                      onChange={update}
                      data-testid="lady-beautician-time-slot"
                      className={inputClass}
                    >
                      {SALON_TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block text-xs font-semibold text-slate-700">
                    5. ఇంటి అడ్రస్ / ఏరియా (Home Address / Area) *
                    <textarea
                      required
                      rows={2}
                      name="delivery_address"
                      value={form.delivery_address}
                      onChange={update}
                      placeholder="ఇంటి నంబర్, కాలనీ, ల్యాండ్‌మార్క్, వనస్థలిపురం"
                      data-testid="order-delivery-address"
                      className={inputClass}
                    />
                  </label>
                </>
              ) : isMedicalAppointmentService ? (
                <>
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-3 text-xs text-slate-800">
                    <p className="font-bold text-[#128c7e]">
                      🩺 మా వైద్య నిపుణులను సంప్రదించండి — డాక్టర్, నర్స్, డెంటిస్ట్ &amp; ల్యాబ్ టెస్ట్
                    </p>
                  </div>

                  <div className="space-y-2">
                    <span className="block text-xs font-semibold text-slate-700">
                      3. కావాల్సిన మెడికల్ సేవ ఎంచుకోండి (Select Specialist / Lab Service) *
                    </span>
                    <div className="grid grid-cols-2 gap-1.5">
                      {MEDICAL_SERVICE_OPTIONS.map((opt) => {
                        const label = `${opt.emoji} ${opt.title} (${opt.subtitle})`;
                        const active = form.items_list
                          .split(',')
                          .map((s) => s.trim())
                          .includes(label);
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => toggleModatiMuddaItem(label)}
                            className={`rounded-lg px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#128c7e] text-white'
                                : 'border border-emerald-200 bg-white text-slate-700 hover:bg-emerald-50'
                            }`}
                          >
                            {active ? `✔ ${opt.title}` : `${opt.emoji} ${opt.title}`}
                          </button>
                        );
                      })}
                    </div>
                    <textarea
                      required
                      rows={2}
                      name="items_list"
                      value={form.items_list}
                      onChange={update}
                      placeholder={activeCategoryObj.itemsPlaceholder}
                      data-testid="medical-appointment-items-input"
                      className={inputClass}
                    />
                  </div>

                  <label className="block text-xs font-semibold text-slate-700">
                    4. కావాల్సిన సమయం / స్లాట్ (Preferred Time Slot) *
                    <select
                      name="time_slot"
                      value={form.time_slot}
                      onChange={update}
                      data-testid="medical-appointment-time-slot"
                      className={inputClass}
                    >
                      {SALON_TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block text-xs font-semibold text-slate-700">
                    5. ఇంటి అడ్రస్ / ఏరియా (Home Address / Area) *
                    <textarea
                      required
                      rows={2}
                      name="delivery_address"
                      value={form.delivery_address}
                      onChange={update}
                      placeholder="ఇంటి నంబర్, కాలనీ, ల్యాండ్‌మార్క్, వనస్థలిపురం"
                      data-testid="order-delivery-address"
                      className={inputClass}
                    />
                  </label>
                </>
              ) : isWeldingTechnicianService ? (
                <>
                  <div className="rounded-xl border border-[#ffedd5] bg-[#fff7ed] p-3 text-xs text-[#9a3412]">
                    <p className="font-bold text-[#7c2d12]">
                      🔥 నిపుణులైన వెల్డింగ్ సర్వీస్ — గేట్లు, గ్రిల్స్, మెటల్ ఫ్యాబ్రికేషన్ &amp; ట్యాంక్ స్టాండ్స్
                    </p>
                  </div>

                  <div className="space-y-2">
                    <span className="block text-xs font-semibold text-slate-700">
                      3. కావాల్సిన వెల్డింగ్ పని ఎంచుకోండి (Select Welding Service) *
                    </span>
                    <div className="flex flex-col gap-1.5">
                      {WELDING_TECHNICIAN_SERVICES.map((item) => {
                        const active = form.items_list
                          .split(',')
                          .map((s) => s.trim())
                          .includes(item);
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => toggleModatiMuddaItem(item)}
                            className={`rounded-lg px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#c2410c] text-white'
                                : 'border border-[#fed7aa] bg-white text-[#9a3412] hover:bg-[#fff7ed]'
                            }`}
                          >
                            {active ? `✔ ${item}` : item}
                          </button>
                        );
                      })}
                    </div>
                    <textarea
                      required
                      rows={2}
                      name="items_list"
                      value={form.items_list}
                      onChange={update}
                      placeholder={activeCategoryObj.itemsPlaceholder}
                      data-testid="welding-technician-items-input"
                      className={inputClass}
                    />
                  </div>

                  <label className="block text-xs font-semibold text-slate-700">
                    4. కావాల్సిన సమయం / స్లాట్ (Preferred Time Slot) *
                    <select
                      name="time_slot"
                      value={form.time_slot}
                      onChange={update}
                      data-testid="welding-technician-time-slot"
                      className={inputClass}
                    >
                      {SALON_TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block text-xs font-semibold text-slate-700">
                    5. ఇంటి అడ్రస్ / ఏరియా (Home Address / Area) *
                    <textarea
                      required
                      rows={2}
                      name="delivery_address"
                      value={form.delivery_address}
                      onChange={update}
                      placeholder="ఇంటి నంబర్, కాలనీ, ల్యాండ్‌మార్క్, వనస్థలిపురం"
                      data-testid="order-delivery-address"
                      className={inputClass}
                    />
                  </label>
                </>
              ) : isPlumberService ? (
                <>
                  <div className="rounded-xl border border-[#99f6e4] bg-[#f0fdfa] p-3 text-xs text-[#134e4a]">
                    <p className="font-bold text-[#115e59]">
                      🔧 తక్షణ ప్లంబింగ్ &amp; పైప్ రిపేర్ సర్వీస్ — ట్యాప్స్, పైప్ లీకేజీలు &amp; మోటార్ పనులు
                    </p>
                  </div>

                  <div className="space-y-2">
                    <span className="block text-xs font-semibold text-slate-700">
                      3. కావాల్సిన ప్లంబింగ్ పని ఎంచుకోండి (Select Plumbing Service) *
                    </span>
                    <div className="flex flex-col gap-1.5">
                      {PLUMBER_SERVICES.map((item) => {
                        const active = form.items_list
                          .split(',')
                          .map((s) => s.trim())
                          .includes(item);
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => toggleModatiMuddaItem(item)}
                            className={`rounded-lg px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#0f766e] text-white'
                                : 'border border-[#99f6e4] bg-white text-[#134e4a] hover:bg-[#f0fdfa]'
                            }`}
                          >
                            {active ? `✔ ${item}` : item}
                          </button>
                        );
                      })}
                    </div>
                    <textarea
                      required
                      rows={2}
                      name="items_list"
                      value={form.items_list}
                      onChange={update}
                      placeholder={activeCategoryObj.itemsPlaceholder}
                      data-testid="plumber-service-items-input"
                      className={inputClass}
                    />
                  </div>

                  <label className="block text-xs font-semibold text-slate-700">
                    4. కావాల్సిన సమయం / స్లాట్ (Preferred Time Slot) *
                    <select
                      name="time_slot"
                      value={form.time_slot}
                      onChange={update}
                      data-testid="plumber-service-time-slot"
                      className={inputClass}
                    >
                      {SALON_TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block text-xs font-semibold text-slate-700">
                    5. ఇంటి అడ్రస్ / ఏరియా (Home Address / Area) *
                    <textarea
                      required
                      rows={2}
                      name="delivery_address"
                      value={form.delivery_address}
                      onChange={update}
                      placeholder="ఇంటి నంబర్, కాలనీ, ల్యాండ్‌మార్క్, వనస్థలిపురం"
                      data-testid="order-delivery-address"
                      className={inputClass}
                    />
                  </label>
                </>
              ) : isElectricianService ? (
                <>
                  <div className="rounded-xl border border-[#fef08a] bg-[#fefce8] p-3 text-xs text-[#713f12]">
                    <p className="font-bold text-[#1e3a8a]">
                      ⚡ తక్షణ హౌస్ వైరింగ్ &amp; ఎలక్ట్రికల్ సర్వీస్ — వైరింగ్, ఫ్యాన్లు, ఇన్వర్టర్ &amp; MCB రిపేర్లు
                    </p>
                  </div>

                  <div className="space-y-2">
                    <span className="block text-xs font-semibold text-slate-700">
                      3. కావాల్సిన ఎలక్ట్రికల్ పని ఎంచుకోండి (Select Electrical Service) *
                    </span>
                    <div className="flex flex-col gap-1.5">
                      {ELECTRICIAN_SERVICES.map((item) => {
                        const active = form.items_list
                          .split(',')
                          .map((s) => s.trim())
                          .includes(item);
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => toggleModatiMuddaItem(item)}
                            className={`rounded-lg px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#1e3a8a] text-white'
                                : 'border border-[#fef08a] bg-white text-[#713f12] hover:bg-[#fefce8]'
                            }`}
                          >
                            {active ? `✔ ${item}` : item}
                          </button>
                        );
                      })}
                    </div>
                    <textarea
                      required
                      rows={2}
                      name="items_list"
                      value={form.items_list}
                      onChange={update}
                      placeholder={activeCategoryObj.itemsPlaceholder}
                      data-testid="electrician-service-items-input"
                      className={inputClass}
                    />
                  </div>

                  <label className="block text-xs font-semibold text-slate-700">
                    4. కావాల్సిన సమయం / స్లాట్ (Preferred Time Slot) *
                    <select
                      name="time_slot"
                      value={form.time_slot}
                      onChange={update}
                      data-testid="electrician-service-time-slot"
                      className={inputClass}
                    >
                      {SALON_TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block text-xs font-semibold text-slate-700">
                    5. ఇంటి అడ్రస్ / ఏరియా (Home Address / Area) *
                    <textarea
                      required
                      rows={2}
                      name="delivery_address"
                      value={form.delivery_address}
                      onChange={update}
                      placeholder="ఇంటి నంబర్, కాలనీ, ల్యాండ్‌మార్క్, వనస్థలిపురం"
                      data-testid="order-delivery-address"
                      className={inputClass}
                    />
                  </label>
                </>
              ) : isCarpenterService ? (
                <>
                  <div className="rounded-xl border border-stone-200 bg-stone-50 p-3 text-xs text-stone-800">
                    <p className="font-bold text-stone-900">
                      🪚 కార్పెంటర్ సర్వీసెస్ — వుడ్ వర్క్, ఫర్నిచర్ తయారీ &amp; రిపేర్ సేవలు
                    </p>
                  </div>

                  <div className="space-y-2">
                    <span className="block text-xs font-semibold text-slate-700">
                      3. కావాల్సిన కార్పెంటర్ పని ఎంచుకోండి (Select Woodwork Service) *
                    </span>
                    <div className="flex flex-col gap-1.5">
                      {CARPENTER_SERVICES.map((item) => {
                        const active = form.items_list
                          .split(',')
                          .map((s) => s.trim())
                          .includes(item);
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => toggleModatiMuddaItem(item)}
                            className={`rounded-lg px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                              active
                                ? 'bg-amber-800 text-white'
                                : 'border border-stone-200 bg-white text-stone-800 hover:bg-stone-50'
                            }`}
                          >
                            {active ? `✔ ${item}` : item}
                          </button>
                        );
                      })}
                    </div>
                    <textarea
                      required
                      rows={2}
                      name="items_list"
                      value={form.items_list}
                      onChange={update}
                      placeholder={activeCategoryObj.itemsPlaceholder}
                      data-testid="carpenter-service-items-input"
                      className={inputClass}
                    />
                  </div>

                  <label className="block text-xs font-semibold text-slate-700">
                    4. కావాల్సిన సమయం / స్లాట్ (Preferred Time Slot) *
                    <select
                      name="time_slot"
                      value={form.time_slot}
                      onChange={update}
                      data-testid="carpenter-service-time-slot"
                      className={inputClass}
                    >
                      {SALON_TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block text-xs font-semibold text-slate-700">
                    5. ఇంటి అడ్రస్ / ఏరియా (Home Address / Area) *
                    <textarea
                      required
                      rows={2}
                      name="delivery_address"
                      value={form.delivery_address}
                      onChange={update}
                      placeholder="ఇంటి నంబర్, కాలనీ, ల్యాండ్‌మార్క్, వనస్థలిపురం"
                      data-testid="order-delivery-address"
                      className={inputClass}
                    />
                  </label>
                </>
              ) : isSofaRepairService ? (
                <>
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-800">
                    <p className="font-bold text-slate-900">
                      🛋️ సోఫా రిపేర్ &amp; కుషన్ సర్వీసెస్ — అన్ని రకాల సోఫాలు &amp; కుషన్ వర్క్
                    </p>
                  </div>

                  <div className="space-y-2">
                    <span className="block text-xs font-semibold text-slate-700">
                      3. కావాల్సిన సోఫా రిపేర్ పని ఎంచుకోండి (Select Sofa Service) *
                    </span>
                    <div className="flex flex-col gap-1.5">
                      {SOFA_REPAIR_SERVICES.map((item) => {
                        const active = form.items_list
                          .split(',')
                          .map((s) => s.trim())
                          .includes(item);
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => toggleModatiMuddaItem(item)}
                            className={`rounded-lg px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                              active
                                ? 'bg-indigo-700 text-white'
                                : 'border border-slate-200 bg-white text-slate-800 hover:bg-slate-50'
                            }`}
                          >
                            {active ? `✔ ${item}` : item}
                          </button>
                        );
                      })}
                    </div>
                    <textarea
                      required
                      rows={2}
                      name="items_list"
                      value={form.items_list}
                      onChange={update}
                      placeholder={activeCategoryObj.itemsPlaceholder}
                      data-testid="sofa-repair-items-input"
                      className={inputClass}
                    />
                  </div>

                  <label className="block text-xs font-semibold text-slate-700">
                    4. కావాల్సిన సమయం / స్లాట్ (Preferred Time Slot) *
                    <select
                      name="time_slot"
                      value={form.time_slot}
                      onChange={update}
                      data-testid="sofa-repair-time-slot"
                      className={inputClass}
                    >
                      {SALON_TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block text-xs font-semibold text-slate-700">
                    5. ఇంటి అడ్రస్ / ఏరియా (Home Address / Area) *
                    <textarea
                      required
                      rows={2}
                      name="delivery_address"
                      value={form.delivery_address}
                      onChange={update}
                      placeholder="ఇంటి నంబర్, కాలనీ, ల్యాండ్‌మార్క్, వనస్థలిపురం"
                      data-testid="order-delivery-address"
                      className={inputClass}
                    />
                  </label>
                </>
              ) : isCarMechanicService ? (
                <>
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-800">
                    <p className="font-bold text-slate-900">
                      🚗 కార్ మెకానిక్ సర్వీసెస్ — అన్ని రకాల కార్ రిపేర్లు &amp; ఇంజిన్ చెకింగ్
                    </p>
                  </div>

                  <div className="space-y-2">
                    <span className="block text-xs font-semibold text-slate-700">
                      3. కావాల్సిన కార్ మెకానిక్ పని ఎంచుకోండి (Select Car Service) *
                    </span>
                    <div className="flex flex-col gap-1.5">
                      {CAR_MECHANIC_SERVICES.map((item) => {
                        const active = form.items_list
                          .split(',')
                          .map((s) => s.trim())
                          .includes(item);
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => toggleModatiMuddaItem(item)}
                            className={`rounded-lg px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                              active
                                ? 'bg-blue-700 text-white'
                                : 'border border-slate-200 bg-white text-slate-800 hover:bg-slate-50'
                            }`}
                          >
                            {active ? `✔ ${item}` : item}
                          </button>
                        );
                      })}
                    </div>
                    <textarea
                      required
                      rows={2}
                      name="items_list"
                      value={form.items_list}
                      onChange={update}
                      placeholder={activeCategoryObj.itemsPlaceholder}
                      data-testid="car-mechanic-items-input"
                      className={inputClass}
                    />
                  </div>

                  <label className="block text-xs font-semibold text-slate-700">
                    4. కావాల్సిన సమయం / స్లాట్ (Preferred Time Slot) *
                    <select
                      name="time_slot"
                      value={form.time_slot}
                      onChange={update}
                      data-testid="car-mechanic-time-slot"
                      className={inputClass}
                    >
                      {SALON_TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block text-xs font-semibold text-slate-700">
                    5. ఇంటి అడ్రస్ / కారు ఉన్న ప్రదేశం (Address / Location) *
                    <textarea
                      required
                      rows={2}
                      name="delivery_address"
                      value={form.delivery_address}
                      onChange={update}
                      placeholder="ఇంటి నంబర్, కాలనీ, ల్యాండ్‌మార్క్, వనస్థలిపురం"
                      data-testid="order-delivery-address"
                      className={inputClass}
                    />
                  </label>
                </>
              ) : isBikeRepairService ? (
                <>
                  <div className="rounded-xl border border-orange-200 bg-orange-50/70 p-3 text-xs text-slate-800">
                    <p className="font-bold text-slate-900">
                      🏍️ బైక్ రిపేర్ సర్వీసెస్ — అన్ని రకాల బైక్ ఇంజిన్ వర్క్, సర్వీసింగ్ &amp; బ్రేక్ డౌన్
                    </p>
                  </div>

                  <div className="space-y-2">
                    <span className="block text-xs font-semibold text-slate-700">
                      3. కావాల్సిన బైక్ రిపేర్ పని ఎంచుకోండి (Select Bike Service) *
                    </span>
                    <div className="flex flex-col gap-1.5">
                      {BIKE_REPAIR_SERVICES.map((item) => {
                        const active = form.items_list
                          .split(',')
                          .map((s) => s.trim())
                          .includes(item);
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => toggleModatiMuddaItem(item)}
                            className={`rounded-lg px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#ea580c] text-white'
                                : 'border border-slate-200 bg-white text-slate-800 hover:bg-orange-50'
                            }`}
                          >
                            {active ? `✔ ${item}` : item}
                          </button>
                        );
                      })}
                    </div>
                    <textarea
                      required
                      rows={2}
                      name="items_list"
                      value={form.items_list}
                      onChange={update}
                      placeholder={activeCategoryObj.itemsPlaceholder}
                      data-testid="bike-repair-items-input"
                      className={inputClass}
                    />
                  </div>

                  <label className="block text-xs font-semibold text-slate-700">
                    4. కావాల్సిన సమయం / స్లాట్ (Preferred Time Slot) *
                    <select
                      name="time_slot"
                      value={form.time_slot}
                      onChange={update}
                      data-testid="bike-repair-time-slot"
                      className={inputClass}
                    >
                      {SALON_TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block text-xs font-semibold text-slate-700">
                    5. ఇంటి అడ్రస్ / బైక్ ఉన్న ప్రదేశం (Address / Location) *
                    <textarea
                      required
                      rows={2}
                      name="delivery_address"
                      value={form.delivery_address}
                      onChange={update}
                      placeholder="ఇంటి నంబర్, కాలనీ, ల్యాండ్‌మార్క్, వనస్థలిపురం"
                      data-testid="order-delivery-address"
                      className={inputClass}
                    />
                  </label>
                </>
              ) : isCarePetClinicService ? (
                <>
                  <div className="rounded-xl border border-[#b2ebf2] bg-[#e0f7fa]/60 p-3 text-xs text-[#00695c]">
                    <p className="font-bold text-[#00838f]">
                      🐾 Care Pet Clinic — టీకాలు · డీవార్మింగ్ · సర్జరీ · గ్రూమింగ్
                    </p>
                  </div>

                  <label className="block text-xs font-semibold text-slate-700">
                    3. పెంపుడు జంతువు రకం &amp; పేరు (Pet Type &amp; Name) *
                    <input
                      required
                      name="pet_details"
                      value={form.pet_details}
                      onChange={update}
                      placeholder="ఉదా: కుక్క (డాగీ) / పిల్లి"
                      data-testid="pet-clinic-details-input"
                      className={inputClass}
                    />
                  </label>

                  <label className="block text-xs font-semibold text-slate-700">
                    4. సమస్య / చికిత్స (Problem / Service Type) *
                    <select
                      required
                      name="items_list"
                      value={
                        CARE_PET_CLINIC_SERVICES.includes(
                          form.items_list as (typeof CARE_PET_CLINIC_SERVICES)[number]
                        )
                          ? form.items_list
                          : CARE_PET_CLINIC_SERVICES[0]
                      }
                      onChange={update}
                      data-testid="pet-clinic-service-select"
                      className={inputClass}
                    >
                      {CARE_PET_CLINIC_SERVICES.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block text-xs font-semibold text-slate-700">
                    5. ప్రిఫర్డ్ టైమ్ (Preferred Time) *
                    <input
                      required
                      name="pet_time"
                      value={form.pet_time}
                      onChange={update}
                      placeholder="ఉదా: రేపు సాయంత్రం 5 గంటలకు"
                      data-testid="pet-clinic-time-input"
                      className={inputClass}
                    />
                  </label>

                  <label className="block text-xs font-semibold text-slate-700">
                    6. అడ్రస్ / విజిట్ వివరాలు (Clinic Visit / Home Address) *
                    <input
                      required
                      name="delivery_address"
                      value={form.delivery_address}
                      onChange={update}
                      placeholder="ఉదా: క్లినిక్ విజిట్ లేదా ఇంటి అడ్రస్ (వనస్థలిపురం)"
                      data-testid="order-delivery-address"
                      className={inputClass}
                    />
                  </label>
                </>
              ) : isPackersMoversService ? (
                <>
                  <div className="rounded-xl border border-[#ffe0b2] bg-[#fff3e0]/70 p-3 text-xs text-[#bf360c]">
                    <p className="font-bold text-[#e65100]">
                      🚚 S Spot Packers &amp; Movers — హౌస్ షిఫ్టింగ్ · ఫర్నిచర్ మూవింగ్ · సురక్షిత ప్యాకింగ్
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <span className="block text-xs font-semibold text-slate-700">
                      షిఫ్టింగ్ రకం (Quick Select Shifting Package):
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {PACKERS_MOVERS_TYPES.map((item) => {
                        const active = form.items_list
                          .split(',')
                          .map((s) => s.trim())
                          .includes(item);
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => toggleModatiMuddaItem(item)}
                            className={`rounded-lg px-2.5 py-1.5 text-left text-xs font-semibold transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#e65100] text-white'
                                : 'border border-[#ffe0b2] bg-white text-slate-800 hover:bg-[#fff3e0]'
                            }`}
                          >
                            {active ? `✔ ${item}` : item}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <label className="block text-xs font-semibold text-slate-700">
                      3. ఎక్కడి నుండి (Pickup Location) *
                      <input
                        required
                        name="shop_name"
                        value={form.shop_name}
                        onChange={update}
                        placeholder="ఉదా: దిల్‌సుఖ్‌నగర్, హైదరాబాద్"
                        data-testid="packers-pickup-location"
                        className={inputClass}
                      />
                    </label>
                    <label className="block text-xs font-semibold text-slate-700">
                      4. ఎక్కడికి (Drop Location) *
                      <input
                        required
                        name="delivery_address"
                        value={form.delivery_address}
                        onChange={update}
                        placeholder="ఉదా: గచ్చిబౌలి, హైదరాబాద్"
                        data-testid="order-delivery-address"
                        className={inputClass}
                      />
                    </label>
                  </div>

                  <label className="block text-xs font-semibold text-slate-700">
                    5. షిఫ్ట్ చేయాల్సిన సామాగ్రి వివరాలు (Items / BHK Details) *
                    <textarea
                      required
                      rows={2}
                      name="items_list"
                      value={form.items_list}
                      onChange={update}
                      placeholder={activeCategoryObj.itemsPlaceholder}
                      data-testid="packers-items-input"
                      className={inputClass}
                    />
                  </label>

                  <label className="block text-xs font-semibold text-slate-700">
                    6. కావాల్సిన తేదీ &amp; సమయం (Preferred Date &amp; Time) *
                    <input
                      required
                      name="shift_date"
                      value={form.shift_date}
                      onChange={update}
                      placeholder="ఉదా: ఈ నెల 28 న ఉదయం"
                      data-testid="packers-shift-date"
                      className={inputClass}
                    />
                  </label>
                </>
              ) : isInsuranceService ? (
                <>
                  <div className="rounded-xl border border-blue-200 bg-blue-50/70 p-3 text-xs text-slate-800">
                    <p className="font-bold text-[#0056b3]">
                      🛡️ అన్ని రకాల ఇన్సూరెన్స్ సేవలు — బైక్, కారు, కమర్షియల్ వాహనాలు &amp; హెల్త్
                    </p>
                  </div>

                  <div className="space-y-2">
                    <span className="block text-xs font-semibold text-slate-700">
                      3. కావాల్సిన ఇన్సూరెన్స్ రకం ఎంచుకోండి (Select Insurance Type) *
                    </span>
                    <div className="flex flex-col gap-1.5">
                      {INSURANCE_SERVICE_TYPES.map((item) => {
                        const active = form.items_list
                          .split(',')
                          .map((s) => s.trim())
                          .includes(item);
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => toggleModatiMuddaItem(item)}
                            className={`rounded-lg px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#0056b3] text-white'
                                : 'border border-blue-200 bg-white text-slate-800 hover:bg-blue-50'
                            }`}
                          >
                            {active ? `✔ ${item}` : item}
                          </button>
                        );
                      })}
                    </div>
                    <textarea
                      required
                      rows={2}
                      name="items_list"
                      value={form.items_list}
                      onChange={update}
                      placeholder={activeCategoryObj.itemsPlaceholder}
                      data-testid="insurance-items-input"
                      className={inputClass}
                    />
                  </div>

                  <label className="block text-xs font-semibold text-slate-700">
                    4. అడ్రస్ / ఏరియా (Address / Area) *
                    <input
                      required
                      name="delivery_address"
                      value={form.delivery_address}
                      onChange={update}
                      placeholder="ఇంటి నంబర్, కాలనీ, వనస్థలిపురం / హైదరాబాద్"
                      data-testid="order-delivery-address"
                      className={inputClass}
                    />
                  </label>
                </>
              ) : isAutoBrandingService ? (
                <>
                  <div className="rounded-xl border border-[#ffe082] bg-[#fff8e1] p-3 text-xs text-[#9a3412]">
                    <p className="font-bold text-[#d35400]">
                      🛺 ఆటో యాడ్స్ &amp; టెంటు బ్రాండింగ్ — హై మొబైల్ పబ్లిసిటీ · లోకల్ ఏరియా రీచ్
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <span className="block text-xs font-semibold text-slate-700">
                      క్యాంపెయిన్ ప్యాకేజీ (Quick Select Campaign):
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {AUTO_BRANDING_PACKAGES.map((item) => {
                        const active = form.items_list
                          .split(',')
                          .map((s) => s.trim())
                          .includes(item);
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => toggleModatiMuddaItem(item)}
                            className={`rounded-lg px-2.5 py-1.5 text-left text-xs font-semibold transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#d35400] text-white'
                                : 'border border-[#ffe082] bg-white text-slate-800 hover:bg-[#fff8e1]'
                            }`}
                          >
                            {active ? `✔ ${item}` : item}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <label className="block text-xs font-semibold text-slate-700">
                      3. కావాల్సిన ఆటోల సంఖ్య (Count) *
                      <input
                        required
                        name="auto_count"
                        value={form.auto_count}
                        onChange={update}
                        placeholder="ఉదా: 10 ఆటోలు (1 Month)"
                        data-testid="auto-branding-count-input"
                        className={inputClass}
                      />
                    </label>
                    <label className="block text-xs font-semibold text-slate-700">
                      4. ప్రాంతం / ఏరియా (Location) *
                      <input
                        required
                        name="delivery_address"
                        value={form.delivery_address}
                        onChange={update}
                        placeholder="ఉదా: ఎల్బీనగర్, Dilsukhnagar"
                        data-testid="order-delivery-address"
                        className={inputClass}
                      />
                    </label>
                  </div>

                  <label className="block text-xs font-semibold text-slate-700">
                    5. ప్రకటన వివరాలు / ప్రత్యేక సూచనలు (Ad Design Details) *
                    <textarea
                      required
                      rows={2}
                      name="items_list"
                      value={form.items_list}
                      onChange={update}
                      placeholder={activeCategoryObj.itemsPlaceholder}
                      data-testid="auto-branding-items-input"
                      className={inputClass}
                    />
                  </label>
                </>
              ) : isCctvCameraService ? (
                <>
                  <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-3 text-xs text-slate-800">
                    <p className="font-bold text-[#141e26]">
                      📷 సీసీ కెమెరా సర్వీస్ బుకింగ్ — ఇన్స్టాలేషన్, కేబుల్ రిపేర్ &amp; DVR/NVR మొబైల్ వ్యూ
                    </p>
                  </div>

                  <div className="space-y-2">
                    <span className="block text-xs font-semibold text-slate-700">
                      3. కావాల్సిన సీసీ కెమెరా సర్వీస్ ఎంచుకోండి (Select CCTV Service) *
                    </span>
                    <div className="flex flex-col gap-1.5">
                      {CCTV_SERVICE_TYPES.map((item) => {
                        const active = form.items_list
                          .split(',')
                          .map((s) => s.trim())
                          .includes(item);
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => toggleModatiMuddaItem(item)}
                            className={`rounded-lg px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#141e26] text-white'
                                : 'border border-slate-200 bg-white text-slate-800 hover:bg-slate-100'
                            }`}
                          >
                            {active ? `✔ ${item}` : item}
                          </button>
                        );
                      })}
                    </div>
                    <textarea
                      required
                      rows={2}
                      name="items_list"
                      value={form.items_list}
                      onChange={update}
                      placeholder={activeCategoryObj.itemsPlaceholder}
                      data-testid="cctv-items-input"
                      className={inputClass}
                    />
                  </div>

                  <label className="block text-xs font-semibold text-slate-700">
                    4. టెక్నీషియన్ రావాల్సిన సమయం (Preferred Visit Time) *
                    <select
                      name="time_slot"
                      value={form.time_slot}
                      onChange={update}
                      data-testid="cctv-time-slot"
                      className={inputClass}
                    >
                      {SALON_TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block text-xs font-semibold text-slate-700">
                    5. పూర్తి అడ్రస్ (Site / Home Address) *
                    <textarea
                      required
                      rows={2}
                      name="delivery_address"
                      value={form.delivery_address}
                      onChange={update}
                      placeholder="ఇంటి నంబర్, కాలనీ, ల్యాండ్‌మార్క్, వనస్థలిపురం"
                      data-testid="order-delivery-address"
                      className={inputClass}
                    />
                  </label>
                </>
              ) : isTempCarDriverService ? (
                <>
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 text-xs text-emerald-950">
                    <p className="font-bold text-emerald-800">
                      🚘 టెంపరరీ కార్ డ్రైవర్ సర్వీస్ — లోకల్ మరియు అవుట్‌స్టేషన్ ప్రయాణాలకు అనుభవజ్ఞులైన డ్రైవర్లు (గంటలవారీ / రోజువారీ)
                    </p>
                  </div>

                  <div className="space-y-2">
                    <span className="block text-xs font-semibold text-slate-700">
                      3. కావాల్సిన డ్రైవర్ ట్రిప్ రకం ఎంచుకోండి (Tap to Select or Edit Below) *
                    </span>
                    <div className="grid gap-1.5">
                      {TEMP_CAR_DRIVER_SERVICES.map((item) => {
                        const active = form.items_list
                          .split(',')
                          .map((s) => s.trim())
                          .includes(item);
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => toggleModatiMuddaItem(item)}
                            className={`rounded-lg px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                              active
                                ? 'bg-emerald-700 text-white'
                                : 'border border-slate-200 bg-white text-slate-800 hover:bg-slate-100'
                            }`}
                          >
                            {active ? `✔ ${item}` : item}
                          </button>
                        );
                      })}
                    </div>
                    <textarea
                      required
                      rows={2}
                      name="items_list"
                      value={form.items_list}
                      onChange={update}
                      placeholder={activeCategoryObj.itemsPlaceholder}
                      data-testid="temp-driver-items-input"
                      className={inputClass}
                    />
                  </div>

                  <label className="block text-xs font-semibold text-slate-700">
                    4. డ్రైవర్ రావాల్సిన సమయం (Preferred Pickup Time) *
                    <select
                      name="time_slot"
                      value={form.time_slot}
                      onChange={update}
                      data-testid="temp-driver-time-slot"
                      className={inputClass}
                    >
                      {SALON_TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block text-xs font-semibold text-slate-700">
                    5. పూర్తి పికప్ అడ్రస్ (Pickup Address) *
                    <textarea
                      required
                      rows={2}
                      name="delivery_address"
                      value={form.delivery_address}
                      onChange={update}
                      placeholder="ఇంటి నంబర్, కాలనీ, ల్యాండ్‌మార్క్, వనస్థలిపురం"
                      data-testid="order-delivery-address"
                      className={inputClass}
                    />
                  </label>
                </>
              ) : isCabAttachmentService ? (
                <>
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 text-xs text-emerald-950">
                    <p className="font-bold text-emerald-800">
                      🚕 ఐటీ కంపెనీ క్యాబ్ అటాచ్మెంట్ — మీ క్యాబ్, SUV, లేదా సెడాన్ను అటాచ్ చేసుకొని స్థిరమైన నెలవారీ ఆదాయం పొందండి.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <span className="block text-xs font-semibold text-slate-700">
                      3. మీ వాహన రకం ఎంచుకోండి &amp; మోడల్ వివరాలు రాయండి *
                    </span>
                    <div className="grid gap-1.5">
                      {CAB_ATTACHMENT_VEHICLES.map((item) => {
                        const active = form.items_list
                          .split(',')
                          .map((s) => s.trim())
                          .includes(item);
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => toggleModatiMuddaItem(item)}
                            className={`rounded-lg px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                              active
                                ? 'bg-emerald-700 text-white'
                                : 'border border-slate-200 bg-white text-slate-800 hover:bg-slate-100'
                            }`}
                          >
                            {active ? `✔ ${item}` : item}
                          </button>
                        );
                      })}
                    </div>
                    <textarea
                      required
                      rows={2}
                      name="items_list"
                      value={form.items_list}
                      onChange={update}
                      placeholder={activeCategoryObj.itemsPlaceholder}
                      data-testid="cab-attachment-items-input"
                      className={inputClass}
                    />
                  </div>

                  <label className="block text-xs font-semibold text-slate-700">
                    4. మాట్లాడేందుకు అనుకూల సమయం (Preferred Callback Time) *
                    <select
                      name="time_slot"
                      value={form.time_slot}
                      onChange={update}
                      data-testid="cab-attachment-time-slot"
                      className={inputClass}
                    >
                      {SALON_TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block text-xs font-semibold text-slate-700">
                    5. మీ లొకేషన్ / ఏరియా (Location / Area) *
                    <textarea
                      required
                      rows={2}
                      name="delivery_address"
                      value={form.delivery_address}
                      onChange={update}
                      placeholder="ఉదా: వనస్థలిపురం / ఎల్.బి. నగర్ / గచ్చిబౌలి / హైదరాబాద్"
                      data-testid="order-delivery-address"
                      className={inputClass}
                    />
                  </label>
                </>
              ) : isOwnerToOwnerCarService ? (
                <>
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 text-xs text-emerald-950">
                    <p className="font-bold text-emerald-800">
                      🤝 ఓనర్ టు ఓనర్ కార్ సర్వీస్ — 100% పారదర్శకమైన డీల్స్, నేరుగా యజమానితోనే ఒప్పందం (మధ్యవర్తులు లేరు).
                    </p>
                  </div>

                  <div className="space-y-2">
                    <span className="block text-xs font-semibold text-slate-700">
                      3. మీకు కావాల్సిన కార్ డీల్ రకం ఎంచుకోండి &amp; కారు వివరాలు రాయండి *
                    </span>
                    <div className="grid gap-1.5">
                      {OWNER_TO_OWNER_CAR_DEALS.map((item) => {
                        const active = form.items_list
                          .split(',')
                          .map((s) => s.trim())
                          .includes(item);
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => toggleModatiMuddaItem(item)}
                            className={`rounded-lg px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                              active
                                ? 'bg-emerald-700 text-white'
                                : 'border border-slate-200 bg-white text-slate-800 hover:bg-slate-100'
                            }`}
                          >
                            {active ? `✔ ${item}` : item}
                          </button>
                        );
                      })}
                    </div>
                    <textarea
                      required
                      rows={2}
                      name="items_list"
                      value={form.items_list}
                      onChange={update}
                      placeholder={activeCategoryObj.itemsPlaceholder}
                      data-testid="o2o-car-items-input"
                      className={inputClass}
                    />
                  </div>

                  <label className="block text-xs font-semibold text-slate-700">
                    4. మాట్లాడేందుకు అనుకూల సమయం (Preferred Callback Time) *
                    <select
                      name="time_slot"
                      value={form.time_slot}
                      onChange={update}
                      data-testid="o2o-car-time-slot"
                      className={inputClass}
                    >
                      {SALON_TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block text-xs font-semibold text-slate-700">
                    5. మీ లొకేషన్ / ఏరియా (Location / Area) *
                    <textarea
                      required
                      rows={2}
                      name="delivery_address"
                      value={form.delivery_address}
                      onChange={update}
                      placeholder="ఉదా: వనస్థలిపురం / ఎల్.బి. నగర్ / హైదరాబాద్"
                      data-testid="order-delivery-address"
                      className={inputClass}
                    />
                  </label>
                </>
              ) : isWeddingMandapService ? (
                <>
                  <div className="rounded-xl border border-amber-200 bg-[#fff3cd]/70 p-3 text-xs text-[#78350f]">
                    <p className="font-bold text-[#856404]">
                      గ్రాండ్ వెడ్డింగ్ &amp; ఈవెంట్ సెట్టింగ్స్ — మండప అలంకరణ, రిసెప్షన్ స్టేజ్ డిజైన్స్ &amp; పూర్తి ఈవెంట్ మేనేజ్మెంట్.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <span className="block text-xs font-semibold text-slate-700">
                      3. కావాల్సిన ఈవెంట్ సర్వీస్ ఎంచుకోండి (Tap to Select or Edit Below) *
                    </span>
                    <div className="grid gap-1.5">
                      {WEDDING_MANDAP_SERVICES.map((item) => {
                        const active = form.items_list
                          .split(',')
                          .map((s) => s.trim())
                          .includes(item.title);
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => toggleModatiMuddaItem(item.title)}
                            className={`rounded-lg px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#b8860b] text-white'
                                : 'border border-amber-200 bg-white text-slate-800 hover:bg-amber-50'
                            }`}
                          >
                            {active ? `✔ ${item.title}` : item.title}
                          </button>
                        );
                      })}
                    </div>
                    <textarea
                      required
                      rows={2}
                      name="items_list"
                      value={form.items_list}
                      onChange={update}
                      placeholder={activeCategoryObj.itemsPlaceholder}
                      data-testid="wedding-mandap-items-input"
                      className={inputClass}
                    />
                  </div>

                  <label className="block text-xs font-semibold text-slate-700">
                    4. వేడుక తేదీ (Event Date) *
                    <input
                      required
                      type="date"
                      name="pickup_date"
                      value={form.pickup_date}
                      onChange={update}
                      data-testid="wedding-mandap-date-input"
                      className={inputClass}
                    />
                  </label>

                  <label className="block text-xs font-semibold text-slate-700">
                    5. ఫంక్షన్ హాల్ / వేదిక చిరునామా (Venue / Function Hall Address) *
                    <textarea
                      required
                      rows={2}
                      name="delivery_address"
                      value={form.delivery_address}
                      onChange={update}
                      placeholder="ఉదా: ఫంక్షన్ హాల్ పేరు, వనస్థలిపురం / ఎల్.బి. నగర్, హైదరాబాద్"
                      data-testid="order-delivery-address"
                      className={inputClass}
                    />
                  </label>
                </>
              ) : isMosquitoCurtainsService ? (
                <>
                  <div className="rounded-xl border border-[#81c784] bg-[#e8f5e9]/70 p-3 text-xs text-[#1b5e20]">
                    <p className="font-bold">
                      ఇంటి తలుపులకు మాగ్నెటిక్ మస్కిటో డోర్ కర్టెన్స్ — ఇంటి వద్దకే వచ్చి కొలతలు తీసుకుని ఫిట్టింగ్ చేసే టెక్నీషియన్ సౌకర్యం.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <span className="block text-xs font-semibold text-slate-700">
                      3. కావాల్సిన ప్రత్యేకతలు ఎంచుకోండి &amp; తలుపుల సంఖ్య రాయండి *
                    </span>
                    <div className="grid gap-1.5">
                      {MOSQUITO_CURTAINS_FEATURES.map((item) => {
                        const active = form.items_list
                          .split(',')
                          .map((s) => s.trim())
                          .includes(item);
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => toggleModatiMuddaItem(item)}
                            className={`rounded-lg px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#1b5e20] text-white'
                                : 'border border-emerald-200 bg-white text-slate-800 hover:bg-emerald-50'
                            }`}
                          >
                            {active ? `✔ ${item}` : item}
                          </button>
                        );
                      })}
                    </div>
                    <textarea
                      required
                      rows={2}
                      name="items_list"
                      value={form.items_list}
                      onChange={update}
                      placeholder={activeCategoryObj.itemsPlaceholder}
                      data-testid="mosquito-curtains-items-input"
                      className={inputClass}
                    />
                  </div>

                  <label className="block text-xs font-semibold text-slate-700">
                    4. టెక్నీషియన్ రావాల్సిన సమయం (Preferred Visit Time) *
                    <select
                      name="time_slot"
                      value={form.time_slot}
                      onChange={update}
                      data-testid="mosquito-curtains-time-slot"
                      className={inputClass}
                    >
                      {SALON_TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block text-xs font-semibold text-slate-700">
                    5. పూర్తి ఇంటి అడ్రస్ (Home Address / Landmark) *
                    <textarea
                      required
                      rows={2}
                      name="delivery_address"
                      value={form.delivery_address}
                      onChange={update}
                      placeholder="ఇంటి నంబర్, కాలనీ, ల్యాండ్‌మార్క్, వనస్థలిపురం"
                      data-testid="order-delivery-address"
                      className={inputClass}
                    />
                  </label>
                </>
              ) : isSpecialFoodMenuService ? (
                <>
                  <div className="rounded-xl border border-orange-200 bg-orange-50/70 p-3 text-xs text-orange-950">
                    <p className="font-bold text-[#c2410c]">
                      🍔 మా ప్రత్యేక రుచులు — వేడి వేడి Tasty Burger, Delicious Pizza &amp; Grilled Sandwich తక్షణ డెలివరీ
                    </p>
                  </div>

                  <div className="space-y-2">
                    <span className="block text-xs font-semibold text-slate-700">
                      3. కావాల్సిన ఫుడ్ ఐటమ్స్ ఎంచుకోండి (Tap to Select or Edit Below) *
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {SPECIAL_FOOD_MENU_ITEMS.map((item) => {
                        const active = form.items_list
                          .split(',')
                          .map((s) => s.trim())
                          .includes(item.name);
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => toggleModatiMuddaItem(item.name)}
                            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#25D366] text-white'
                                : 'border border-orange-200 bg-white text-slate-800 hover:bg-orange-50'
                            }`}
                          >
                            {active ? `✔ ${item.name}` : item.name}
                          </button>
                        );
                      })}
                    </div>
                    <textarea
                      required
                      rows={2}
                      name="items_list"
                      value={form.items_list}
                      onChange={update}
                      placeholder={activeCategoryObj.itemsPlaceholder}
                      data-testid="special-food-items-input"
                      className={inputClass}
                    />
                  </div>

                  <label className="block text-xs font-semibold text-slate-700">
                    4. నచ్చిన కేఫ్ / బేకరీ పేరు (Preferred Café/Bakery — Optional)
                    <input
                      name="shop_name"
                      value={form.shop_name}
                      onChange={update}
                      placeholder={activeCategoryObj.shopPlaceholder}
                      data-testid="order-shop-name"
                      className={inputClass}
                    />
                  </label>

                  <label className="block text-xs font-semibold text-slate-700">
                    5. డెలివరీ అడ్రస్ (Delivery Address / Landmark) *
                    <textarea
                      required
                      rows={2}
                      name="delivery_address"
                      value={form.delivery_address}
                      onChange={update}
                      placeholder="ఇంటి నంబర్, కాలనీ, ల్యాండ్‌మార్క్, వనస్థలిపురం"
                      data-testid="order-delivery-address"
                      className={inputClass}
                    />
                  </label>
                </>
              ) : isDryFruitService ? (
                <>
                  <div className="space-y-2">
                    <span className="block text-xs font-semibold text-slate-700">
                      3. ఎంత పరిమాణం కావాలి? (Quantity: 250g / 500g / 1kg / Custom) *
                    </span>
                    <div className="grid grid-cols-4 gap-2">
                      {DRY_FRUIT_QUANTITIES.map((qty) => {
                        const active = form.dry_fruit_quantity === qty;
                        return (
                          <button
                            key={qty}
                            type="button"
                            onClick={() =>
                              setForm((prev) => ({...prev, dry_fruit_quantity: qty}))
                            }
                            data-testid={`dry-fruit-qty-${qty.toLowerCase()}`}
                            className={`rounded-lg py-2 font-mono text-xs font-bold transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#FF6B00] text-white'
                                : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                            }`}
                          >
                            {qty}
                          </button>
                        );
                      })}
                    </div>
                    {form.dry_fruit_quantity === 'Custom' && (
                      <input
                        required
                        name="dry_fruit_custom_quantity"
                        value={form.dry_fruit_custom_quantity}
                        onChange={update}
                        placeholder="ఉదా: 2kg / 1.5kg / Gift Pack"
                        data-testid="dry-fruit-custom-qty-input"
                        className={inputClass}
                      />
                    )}
                  </div>

                  <label className="block text-xs font-semibold text-slate-700">
                    4. డెలివరీ అడ్రస్ (Delivery Address / Landmark) *
                    <input
                      required
                      name="delivery_address"
                      value={form.delivery_address}
                      onChange={update}
                      placeholder="ఇంటి నంబర్, కాలనీ, ల్యాండ్‌మార్క్, వనస్థలిపురం"
                      data-testid="order-delivery-address"
                      className={inputClass}
                    />
                  </label>
                </>
              ) : isNonVegService ? (
                <>
                  <label className="block text-xs font-semibold text-slate-700">
                    3. ఏ షాప్ / సెంటర్ నుండి తేవాలి? (Preferred Chicken/Fish/Mutton Shop Name &amp; Area) *
                    <input
                      required
                      name="shop_name"
                      value={form.shop_name}
                      onChange={update}
                      placeholder={activeCategoryObj.shopPlaceholder}
                      data-testid="order-shop-name"
                      className={inputClass}
                    />
                  </label>

                  <div className="space-y-2">
                    <span className="block text-xs font-semibold text-slate-700">
                      4. ఎంత పరిమాణం కావాలి? (Quantity / Kgs: e.g., 500g, 1kg) *
                    </span>
                    <div className="grid grid-cols-4 gap-2">
                      {NONVEG_QUICK_QUANTITIES.map((qty) => {
                        const active = form.nonveg_quantity.trim() === qty;
                        return (
                          <button
                            key={qty}
                            type="button"
                            onClick={() =>
                              setForm((prev) => ({...prev, nonveg_quantity: qty}))
                            }
                            data-testid={`nonveg-qty-${qty}`}
                            className={`rounded-lg py-2 font-mono text-xs font-bold transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#FF6B00] text-white'
                                : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                            }`}
                          >
                            {qty}
                          </button>
                        );
                      })}
                    </div>
                    <input
                      required
                      name="nonveg_quantity"
                      value={form.nonveg_quantity}
                      onChange={update}
                      placeholder={activeCategoryObj.itemsPlaceholder}
                      data-testid="nonveg-quantity-input"
                      className={inputClass}
                    />
                  </div>

                  <label className="block text-xs font-semibold text-slate-700">
                    5. డెలివరీ అడ్రస్ (Delivery Address / Landmark) *
                    <input
                      required
                      name="delivery_address"
                      value={form.delivery_address}
                      onChange={update}
                      placeholder="ఇంటి నంబర్, కాలనీ, ల్యాండ్‌మార్క్, వనస్థలిపురం"
                      data-testid="order-delivery-address"
                      className={inputClass}
                    />
                  </label>
                </>
              ) : (
                <>
                  <label className="block text-xs font-semibold text-slate-700">
                    3. ఏ షాప్ నుండి తేవాలి? (Preferred Shop Name &amp; Area) *
                    <input
                      required
                      name="shop_name"
                      value={form.shop_name}
                      onChange={update}
                      placeholder={activeCategoryObj.shopPlaceholder}
                      data-testid="order-shop-name"
                      className={inputClass}
                    />
                  </label>

                  <label className="block text-xs font-semibold text-slate-700">
                    4. ఏమేమి ఐటమ్స్ / స్పేర్ పార్ట్స్ కావాలి? (List of items needed) *
                    <textarea
                      required
                      rows={3}
                      name="items_list"
                      value={form.items_list}
                      onChange={update}
                      placeholder={activeCategoryObj.itemsPlaceholder}
                      data-testid="order-items-list"
                      className={inputClass}
                    />
                  </label>

                  <label className="block text-xs font-semibold text-slate-700">
                    5. డెలివరీ అడ్రస్ (Delivery Address / Landmark) *
                    <textarea
                      required
                      rows={2}
                      name="delivery_address"
                      value={form.delivery_address}
                      onChange={update}
                      placeholder="ఇంటి నంబర్, కాలనీ, ల్యాండ్‌మార్క్, వనస్థలిపురం"
                      data-testid="order-delivery-address"
                      className={inputClass}
                    />
                  </label>
                </>
              )}

              {isHomeServiceGroup && (
                <div className="rounded-[14px] border-[1.5px] border-[#f26522] bg-white p-3.5">
                  <label className="flex cursor-pointer items-start gap-2.5 text-left text-xs leading-relaxed text-[#1e293b]">
                    <input
                      type="checkbox"
                      checked={techTermsAccepted}
                      onChange={(e) => {
                        setTechTermsAccepted(e.target.checked);
                        if (e.target.checked) setError('');
                      }}
                      data-testid="modal-technician-terms-checkbox"
                      className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer rounded accent-[#f26522]"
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
                          setShowTechTermsModal(true);
                        }}
                        data-testid="modal-open-customer-terms"
                        className="mt-0.5 inline-block font-bold text-[#f26522] underline hover:text-[#d95314] cursor-pointer"
                      >
                        👉 పూర్తి నిబంధనలు ఇక్కడ చదవండి
                      </button>
                    </span>
                  </label>
                </div>
              )}

              {error && (
                <p className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                data-testid="order-whatsapp-submit"
                className={`mt-2 flex w-full items-center justify-center gap-2 rounded-full px-5 py-3.5 text-sm font-bold transition-transform duration-150 disabled:opacity-60 ${
                  isHomeServiceGroup && !techTermsAccepted
                    ? 'bg-slate-300 text-slate-600 cursor-not-allowed'
                    : 'bg-gradient-to-br from-[#25d366] to-[#128c7e] text-white shadow-lg shadow-emerald-500/30 hover:-translate-y-0.5 cursor-pointer'
                }`}
              >
                <MessageCircle size={18} className="shrink-0" />
                <span>
                  {submitting
                    ? 'సిద్ధం చేస్తున్నాము…'
                    : isPhysioService ||
                      isTuitionService ||
                      isCarWashService ||
                      isAcService ||
                      isJcbService
                    ? '📲 Book Now (వాట్సాప్లో బుక్ చేయండి)'
                    : isIceCreamService
                    ? '🍨 వాట్సాప్లో ఆర్డర్ చేయండి (Order Ice Cream)'
                    : isModatiMuddaService
                    ? '📲 WhatsApp లో పార్సల్ బుక్ చేయండి'
                    : isTelanganaSnacksService
                    ? '📲 WhatsApp లో పిండి వంటలు ఆర్డర్ చేయండి'
                    : isApplianceRepairService
                    ? '📲 WhatsApp లో టెక్నీషియన్ని బుక్ చేయండి'
                    : isLadyBeauticianService
                    ? '📲 Book Now via WhatsApp'
                    : isMedicalAppointmentService
                    ? '🩺 బుక్ నౌ (Book Medical Appointment)'
                    : isWeldingTechnicianService
                    ? '📲 WhatsApp లో బుక్ చేయండి'
                    : isPlumberService
                    ? '📲 WhatsApp లో బుక్ చేయండి'
                    : isElectricianService
                    ? '📲 WhatsApp లో బుక్ చేయండి'
                    : isCarpenterService
                    ? '📱 WhatsApp లో బుక్ చేసుకోండి'
                    : isSofaRepairService
                    ? '📱 WhatsApp లో బుక్ చేసుకోండి'
                    : isCarMechanicService
                    ? '📱 WhatsApp లో బుక్ చేసుకోండి'
                    : isBikeRepairService
                    ? '📱 WhatsApp లో బుక్ చేసుకోండి'
                    : isCarePetClinicService
                    ? '📲 Book Now (వాట్సాప్లో అపాయింట్మెంట్)'
                    : isPackersMoversService
                    ? '📲 Book Now (వాట్సాప్లో బుక్ చేయండి)'
                    : isInsuranceService
                    ? 'వాట్సాప్‌లో మెసేజ్ చేయండి'
                    : isAutoBrandingService
                    ? '📲 Book Now (వాట్సాప్లో బుక్ చేయండి)'
                    : isCctvCameraService
                    ? '✅ సీసీ కెమెరా టెక్నీషియన్ను బుక్ చేయండి (WhatsApp)'
                    : isTempCarDriverService
                    ? '🚘 WhatsApp లో డ్రైవర్‌ను బుక్ చేయండి'
                    : isCabAttachmentService
                    ? '🚕 WhatsApp లో క్యాబ్ అటాచ్ చేయండి'
                    : isOwnerToOwnerCarService
                    ? '🤝 WhatsApp లో కార్ డీల్ సంప్రదించండి'
                    : isWeddingMandapService
                    ? 'WhatsApp లో ఈవెంట్ బుక్ చేయండి'
                    : isMosquitoCurtainsService
                    ? 'WhatsApp లో కర్టెన్ & టెక్నీషియన్ బుక్ చేయండి'
                    : isSpecialFoodMenuService
                    ? '🍔 WhatsApp లో ఆర్డర్ చేయండి'
                    : isSalonService
                    ? 'WhatsApp ద్వారా బుక్ చేయండి (Book via WhatsApp)'
                    : 'WhatsApp ద్వారా ఆర్డర్ పంపండి (Order via WhatsApp)'}
                </span>
              </button>
            </form>
          )}
        </div>
      </div>

      {isCctvCameraService ? (
        <CctvTermsPopupModal
          open={showTechTermsModal}
          onClose={() => setShowTechTermsModal(false)}
          onAgree={() => {
            setTechTermsAccepted(true);
            setError('');
            setShowTechTermsModal(false);
          }}
        />
      ) : (
        <CustomerTermsPopupModal
          open={showTechTermsModal}
          onClose={() => setShowTechTermsModal(false)}
          onAgree={() => {
            setTechTermsAccepted(true);
            setError('');
            setShowTechTermsModal(false);
          }}
        />
      )}
    </div>
  );
}
