export const API = '/api';
export const PHONE = '9491954341';
export const WA = `https://wa.me/91${PHONE}`;
export const WHATSAPP_GROUP_URL = 'https://chat.whatsapp.com/FdZcL2doqShKTep8vTeZwj?s=cl&p=a&iam=2';
export const INSTAGRAM_URL = 'https://www.instagram.com/s_spart_courier?mdxt=aWh0bm5yZDR4Zmhp';
export const FACEBOOK_URL = 'https://www.instagram.com/s_spart_courier?mdxt=aWh0bm5yZDR4Zmhp';
export const RIDEGO_URL = 'https://play.google.com/store/apps/details?id=com.ridego.passenger';
export const RIDEGO_LOGO = '/assets/aistudio/Screenshot_20261107_142118_Google_Play_Store_d6393c44.jpg';
export const EV_SCOOTY_IMAGE = '/assets/aistudio/5_9b0b7484-52f1-4405-9f81-a17c8ca02857_3c50f1ff.png';
export const JONNA_ROTTE_IMAGE = '/assets/aistudio/images__12__f82a427a.jpeg';
export const MODATI_MUDDA_IMAGE = '/src/assets/images/modati_mudda_millet_meals_1795440612549.jpg';
export const APPLIANCE_REPAIR_IMAGE = '/src/assets/images/service_appliance_technician_1795441397740.jpg';
export const TELANGANA_SNACKS_IMAGE =
  '/src/assets/images/telangana_pindi_vantalu_snacks_1795443150445.jpg';
export const LADY_BEAUTICIAN_IMAGE =
  '/src/assets/images/service_lady_beautician_1795444044639.jpg';
export const MEDICAL_TEAM_IMAGE =
  '/src/assets/images/medical_professionals_team_1795453718881.jpg';

export const MEDICAL_SERVICE_OPTIONS = [
  {
    id: 'general-doctor',
    emoji: '👨‍⚕️',
    title: 'జనరల్ డాక్టర్',
    subtitle: 'ఆరోగ్య సమస్యల కోసం',
    waMessage: 'హలో, నేను డాక్టర్తో అపాయింట్మెంట్ బుక్ చేసుకోవాలనుకుంటున్నాను.',
  },
  {
    id: 'home-nurse',
    emoji: '👩‍⚕️',
    title: 'హోమ్ కేర్ నర్స్',
    subtitle: 'ఇంటి వద్ద చికిత్స/సహాయం',
    waMessage: 'హలో, నేను నర్స్ సేవ కోసం అడగాలనుకుంటున్నాను.',
  },
  {
    id: 'dentist',
    emoji: '🦷',
    title: 'డెంటిస్ట్',
    subtitle: 'దంత సమస్యల కోసం',
    waMessage: 'హలో, నేను డెంటిస్ట్ అపాయింట్మెంట్ కావాలి.',
  },
  {
    id: 'lab-test',
    emoji: '🔬',
    title: 'ల్యాబ్ టెస్ట్',
    subtitle: 'బ్లడ్ టెస్ట్ & రిపోర్ట్స్',
    waMessage: 'హలో, నేను ల్యాబ్ టెస్ట్ బుక్ చేసుకోవాలనుకుంటున్నాను.',
  },
] as const;

export const LADY_BEAUTICIAN_SERVICES = [
  '✨ ఫేషియల్ & క్లీన్-అప్ (Facial & Cleanup)',
  '🧵 త్రెడ్డింగ్ & వ్యాక్సింగ్ (Threading & Waxing)',
  '👰 బ్రైడల్ & పార్టీ మేకప్ (Bridal & Party Makeup)',
  '💇 హెయిర్ స్టైలింగ్ & కేర్ (Hair Styling & Care)',
] as const;

export const TELANGANA_SNACKS_ITEMS = [
  'సకినాలు (Sakinalu)',
  'సర్వపిండి (Sarvapindi)',
  'చెక్కలు / గారెలు (Chekkalu / Garelu)',
  'మురుకులు / జంతికలు (Murukulu)',
  'అరిసెలు (Ariselu)',
  'నువ్వుల లడ్డు / సున్నుండలు',
  'గవ్వలు / కారం బూందీ',
  'కారం పొడులు & పచ్చళ్లు',
] as const;

export const APPLIANCE_REPAIR_SERVICES = [
  '❄️ ఫ్రిడ్జ్ (Refrigerator) రిపేర్ & గ్యాస్ ఫిల్లింగ్',
  '🧺 వాషింగ్ మెషిన్ (Washing Machine) సర్వీసింగ్',
  '💧 వాటర్ ప్యూరిఫైయర్ (RO Water Purifier) రిపేర్ & ఫిల్టర్ మార్పు',
] as const;

export const MODATI_MUDDA_MENU = [
  'వేడిగా జొన్న రొట్టెలు',
  'రాగి ఇడ్లీ, జావ',
  'మిల్లెట్ దోశెలు',
  'అమృతాహారం',
  'ఒమేగా 369, కాల్షియం లడ్డు',
  'చిరుధాన్యాలతో చిరుతిళ్లు',
  'స్వచ్ఛమైన గోవు ఉత్పత్తులు',
  'గ్రీన్ టీ & లెమన్ టీ',
] as const;

export const BUSINESS_INFO = {
  brandTe: 'Sspart - మీ ఇంటి వద్దకే తక్షణ డెలివరీ',
  brandEn: 'Sspart Courier & Express Delivery',
  taglineTe: 'మీకు నచ్చిన షాప్ లేదా హోటల్ నుండి ఏదైనా వస్తువు నిమిషాల్లో మీ ఇంటి వద్దకే!',
  address: 'Sri Shirdi Sai Nilayam, Vaidehi Nagar, Vanasthalipuram, Hyderabad, Telangana 500070',
  hours: '06:00 AM – 10:00 PM (Daily)',
  areas: [
    'Vanasthalipuram',
    'LB Nagar',
    'Nagole',
    'Hayathnagar',
    'BN Reddy Nagar',
    'Turkayamjal',
  ],
};

export type ServiceGroupId =
  | 'daily-food'
  | 'dry-fruits'
  | 'non-veg'
  | 'shopping-parts'
  | 'courier-parcel'
  | 'home-services';

export interface ExpressServiceCategory {
  id: string;
  group: ServiceGroupId;
  no: string;
  titleTe: string;
  titleEn: string;
  modalLabel?: string;
  packInfo?: string;
  description: string;
  image: string;
  shopPlaceholder: string;
  itemsPlaceholder: string;
}

export interface ServiceGroupMeta {
  id: ServiceGroupId;
  kicker: string;
  titleTe: string;
  titleEn: string;
  subtitle: string;
}

export const HERO_IMAGE = '/src/assets/images/hero_courier_dispatch_1795241437905.jpg';

export const serviceGroups: ServiceGroupMeta[] = [
  {
    id: 'daily-food',
    kicker: 'Section 01 · Daily Needs & Food',
    titleTe: 'రోజువారీ అవసరాలు & ఫుడ్ డెలివరీ',
    titleEn: 'Groceries, Food & Daily Needs',
    subtitle:
      'సూపర్ బజార్ సరుకులు, కొబ్బరి నీళ్లు, కోడిగుడ్లు, టిఫిన్, భోజనం, జొన్న రొట్టెలు, మొదటి ముద్ద పలహారాలు, తెలంగాణ పిండి వంటలు మరియు ఐస్ క్రీమ్ డెలివరీ.',
  },
  {
    id: 'dry-fruits',
    kicker: 'Section 02 · Premium Dry Fruits',
    titleTe: 'ప్రీమియం డ్రై ఫ్రూట్స్ డెలివరీ',
    titleEn: 'Premium Dry Fruits Delivery',
    subtitle: 'నాణ్యమైన బాదం, జీడిపప్పు, పిస్తా, ఎండు ద్రాక్ష, ఖర్జూరం మరియు అంజీర్ ఇంటి వద్దకే (250g / 500g / 1kg ప్యాక్స్).',
  },
  {
    id: 'non-veg',
    kicker: 'Section 03 · Fresh Chicken, Fish & Mutton',
    titleTe: 'నాన్వెజ్ పార్సెల్ డెలివరీ',
    titleEn: 'Fresh Chicken, Fish & Mutton',
    subtitle: 'మీకు నచ్చిన చికెన్, ఫిష్, మటన్ షాప్ నుండి తాజా మాంసం మీ ఇంటి వద్దకే.',
  },
  {
    id: 'shopping-parts',
    kicker: 'Section 04 · Shopping & Spare Parts',
    titleTe: 'షాపింగ్ & స్పేర్ పార్ట్స్ డెలివరీ',
    titleEn: 'Shopping & Spare Parts Delivery',
    subtitle: 'మీకు నచ్చిన షాప్ నుండి నేరుగా డెలివరీ ఇవ్వబడును.',
  },
  {
    id: 'courier-parcel',
    kicker: 'Section 05 · Courier & Parcel',
    titleTe: 'కొరియర్ & పార్సెల్ సర్వీసులు',
    titleEn: 'Courier & Parcel Services',
    subtitle: 'డాక్యుమెంట్లు, కీస్, ఆఫీసు ఫైల్స్ మరియు కస్టమ్ పికప్ & డ్రాప్ సర్వీస్.',
  },
  {
    id: 'home-services',
    kicker: 'Section 06 · Home Services',
    titleTe: 'హోమ్ సర్వీసులు',
    titleEn: 'Home Grooming & Services',
    subtitle:
      'మీ ఇంటి వద్దకే అనుభవజ్ఞులైన డాక్టర్, హోమ్ కేర్ నర్స్, డెంటిస్ట్ & ల్యాబ్ టెస్ట్, ఫిజియోథెరపీ, హోమ్ ట్యూషన్ టీచర్, లేడీ బ్యూటిషన్, ఫ్రిడ్జ్/వాషింగ్ మెషిన్/RO రిపేర్, కార్ వాషింగ్, ఏసీ సర్వీస్ & రిపేర్, JCB, హెయిర్ సెలూన్, డ్రై క్లీనింగ్ సేవలు.',
  },
];

export const expressServices: ExpressServiceCategory[] = [
  // Section 1: Groceries, Food & Daily Needs
  {
    id: 'groceries',
    group: 'daily-food',
    no: '01',
    titleTe: 'సూపర్ బజార్ సరుకులు',
    titleEn: 'Supermarket Groceries',
    description: 'సూపర్ బజార్ నుండి మీకు కావాల్సిన అన్ని రకాల కిరాణా సరుకులు.',
    image: '/src/assets/images/service_groceries_basket_1795242505236.jpg',
    shopPlaceholder: 'ఉదా: Vijetha / Ratnadeep / DMart / స్థానిక కిరాణా షాప్',
    itemsPlaceholder: 'ఉదా: 5kg బియ్యం, 1L వంట నూనె, ఉల్లిపాయలు 2kg, టమాటా 1kg...',
  },
  {
    id: 'coconut-water',
    group: 'daily-food',
    no: '02',
    titleTe: 'తాజా కొబ్బరి నీళ్లు',
    titleEn: 'Fresh Coconut Water',
    description: 'తాజా లేత కొబ్బరి బొండాలు మరియు కొబ్బరి నీళ్లు నేరుగా ఇంటికి.',
    image: '/src/assets/images/service_coconut_water_1795242504148.jpg',
    shopPlaceholder: 'ఉదా: వనస్థలిపురం మెయిన్ రోడ్ కొబ్బరి బొండాల సెంటర్',
    itemsPlaceholder: 'ఉదా: 4 లేత కొబ్బరి బొండాలు (నీళ్లు ఎక్కువగా ఉండేవి)',
  },
  {
    id: 'farm-eggs',
    group: 'daily-food',
    no: '03',
    titleTe: 'తాజా కోడిగుడ్లు',
    titleEn: 'Fresh Farm Eggs',
    description: 'నాణ్యమైన నాటు మరియు ఫారం కోడిగుడ్లు జాగ్రత్తగా మీ ఇంటి వద్దకే.',
    image: '/src/assets/images/service_farm_eggs_1795242505181.jpg',
    shopPlaceholder: 'ఉదా: మీకు నచ్చిన ఎగ్ సెంటర్ / పౌల్ట్రీ షాప్ పేరు',
    itemsPlaceholder: 'ఉదా: 1 ట్రే (30 గుడ్లు) ఫారం గుడ్లు లేదా 12 నాటు కోడిగుడ్లు',
  },
  {
    id: 'morning-tiffin',
    group: 'daily-food',
    no: '04',
    titleTe: 'ఉదయం టిఫిన్',
    titleEn: 'Morning Tiffin',
    description: 'మీకు నచ్చిన టిఫిన్ సెంటర్ నుండి వేడి వేడి ఇడ్లీ, దోశ, పూరీ, వడ పార్సెల్.',
    image: '/src/assets/images/service_morning_tiffin_1795242504857.jpg',
    shopPlaceholder: 'ఉదా: రాఘవేంద్ర టిఫిన్స్ / ఉడిపి హోటల్ / మీ స్థానిక సెంటర్',
    itemsPlaceholder: 'ఉదా: 2 ప్లేట్ ఇడ్లీ, 2 మసాలా దోశ, 1 ప్లేట్ పూరీ (అల్లం చట్నీతో)',
  },
  {
    id: 'lunch-dinner',
    group: 'daily-food',
    no: '05',
    titleTe: 'మధ్యాహ్నం & రాత్రి భోజనం',
    titleEn: 'Lunch & Dinner',
    description: 'మీకు నచ్చిన హోటల్ నుండి రుచికరమైన భోజనం మరియు బిర్యానీ పార్సెల్.',
    image: '/src/assets/images/service_lunch_dinner_1795242504950.jpg',
    shopPlaceholder: 'ఉదా: మెహఫిల్ / బావర్చి / కృతుంగా / మీకు నచ్చిన హోటల్',
    itemsPlaceholder: 'ఉదా: 1 చికెన్ దమ్ బిర్యానీ, 2 వెజ్ మీల్స్ పార్సెల్',
  },
  {
    id: 'evening-snacks',
    group: 'daily-food',
    no: '06',
    titleTe: 'సాయంత్రం స్నాక్స్',
    titleEn: 'Evening Snacks',
    description: 'మీకు నచ్చిన సెంటర్ నుండి సమోసా, బజ్జీ, పానీపూరి, బేకరీ ఐటమ్స్.',
    image: '/src/assets/images/service_evening_snacks_1795242504740.jpg',
    shopPlaceholder: 'ఉదా: ఆలూ సమోసా బండి / బేకరీ / చాట్ సెంటర్ పేరు',
    itemsPlaceholder: 'ఉదా: 4 మిర్చి బజ్జీ, 4 సమోసా, 2 పానీపూరి ప్యాకెట్స్',
  },
  {
    id: 'jonna-rottelu',
    group: 'daily-food',
    no: '24',
    titleTe: 'జొన్న రొట్టెలు డెలివరీ',
    titleEn: 'Fresh Jonna Rotte (Jowar Roti)',
    modalLabel: 'జొన్న రొట్టెలు డెలివరీ (Fresh Jonna Rotte)',
    packInfo: 'తాజాగా ఇంట్లో చేసినవి · 5 / 10 / 20 ప్యాక్స్',
    description:
      'ఆరోగ్యకరమైన, తాజాగా చేసిన జొన్న రొట్టెలు నేరుగా మీ ఇంటి వద్దకే తక్షణ డెలివరీ. నువ్వుల పొడి లేదా కూరతో ఆర్డర్ చేయండి.',
    image: JONNA_ROTTE_IMAGE,
    shopPlaceholder: 'తాజా జొన్న రొట్టెలు హోమ్ కిచెన్ / మీకు నచ్చిన సెంటర్',
    itemsPlaceholder: 'ఉదా: 10 జొన్న రొట్టెలు + ఎండు కారం / నువ్వుల పొడి / కూర',
  },
  {
    id: 'ice-cream',
    group: 'daily-food',
    no: '27',
    titleTe: 'ఐస్ క్రీమ్ డెలివరీ',
    titleEn: 'Ice Cream Delivery',
    modalLabel: '🍨 ఐస్ క్రీమ్ డెలివరీ (Ice Cream Delivery)',
    packInfo: 'ఫ్యామిలీ ప్యాక్స్ · కోన్స్ · కప్స్ · కరిగిపోకముందే తక్షణ డెలివరీ',
    description:
      'వేడిని మర్చిపోండి, చల్లని ఐస్ క్రీమ్తో చిల్ అవ్వండి! మీకు నచ్చిన ఐస్ క్రీమ్ పార్లర్ లేదా బ్రాండ్ నుండి ఫ్యామిలీ ప్యాక్స్, కోన్స్ మరియు కప్స్ వేగంగా మీ ఇంటి వద్దకే.',
    image: '/src/assets/images/service_ice_cream_1795357344216.jpg',
    shopPlaceholder: 'ఉదా: Cream Stone / Scoops / Amul Parlour / మీ స్థానిక పార్లర్',
    itemsPlaceholder: 'ఉదా: Belgian Chocolate 500ml Tub, 2 Mango Cones',
  },
  {
    id: 'modati-mudda',
    group: 'daily-food',
    no: '31',
    titleTe: 'మొదటి ముద్ద నుండి పార్సల్',
    titleEn: 'Modati Mudda · Millet Tiffins',
    modalLabel: '🍲 మొదటి ముద్ద - చిరుధాన్యాల పలహారశాల (Modati Mudda)',
    packInfo: 'జొన్న రొట్టెలు · రాగి ఇడ్లీ, జావ · మిల్లెట్ దోశెలు · ఒమేగా 369 లడ్డు',
    description:
      'చిరుధాన్యాలతో సంప్రదాయ పలహారశాల నుండి వేడిగా జొన్న రొట్టెలు, రాగి ఇడ్లీ, మిల్లెట్ దోశెలు, అమృతాహారం, చిరుతిళ్లు, గోవు ఉత్పత్తులు మరియు గ్రీన్/లెమన్ టీ మీ ఇంటి వద్దకే.',
    image: MODATI_MUDDA_IMAGE,
    shopPlaceholder: 'మొదటి ముద్ద - చిరుధాన్యాల పలహారశాల',
    itemsPlaceholder: 'ఉదా: 4 వేడి జొన్న రొట్టెలు, రాగి ఇడ్లీ, మిల్లెట్ దోశె, గ్రీన్ టీ',
  },
  {
    id: 'telangana-snacks',
    group: 'daily-food',
    no: '33',
    titleTe: 'తెలంగాణ పిండి వంటలు & స్నాక్స్',
    titleEn: 'Telangana Traditional Snacks',
    modalLabel: '🥨 తెలంగాణ పిండి వంటలు & స్నాక్స్ (Telangana Pindi Vantalu)',
    packInfo: 'సకినాలు · సర్వపిండి · చెక్కలు · అరిసెలు · మురుకులు (250g / 500g / 1kg)',
    description:
      'ఇంట్లో తయారుచేసిన రుచికరమైన, స్వచ్ఛమైన తెలంగాణ సంప్రదాయ పిండి వంటలు (సకినాలు, సర్వపిండి, చెక్కలు, అరిసెలు, నువ్వుల లడ్డు) నేరుగా మీ ఇంటి వద్దకే డెలివరీ.',
    image: TELANGANA_SNACKS_IMAGE,
    shopPlaceholder: 'ఇంట్లో తయారుచేసిన పిండి వంటలు / స్థానిక స్వీట్ & హాట్ షాప్',
    itemsPlaceholder: 'ఉదా: 500g సకినాలు, 500g చెక్కలు, 250g అరిసెలు',
  },

  // Section 2: Shopping & Spare Parts Delivery (5 new cards)
  {
    id: 'clothes-fashion',
    group: 'shopping-parts',
    no: '07',
    titleTe: 'బట్టల షాప్ నుండి బట్టలు',
    titleEn: 'Clothes & Fashion Delivery',
    description:
      'మీకు నచ్చిన బట్టల షాప్ నుండి బట్టలు మరియు ఫ్యాషన్ ఐటమ్స్ ఇంటి వద్దకే డెలివరీ ఇవ్వబడును.',
    image: '/src/assets/images/service_fashion_garments_1795241437496.jpg',
    shopPlaceholder: 'ఉదా: KLM Fashion Mall / RS Brothers / స్థానిక టైలర్ లేదా బొటిక్ & ఏరియా',
    itemsPlaceholder: 'ఉదా: ప్యాక్ చేసిన చీరలు / డ్రెస్సులు / టైలర్ దగ్గర ఉన్న బ్లౌజ్ & బిల్ నంబర్',
  },
  {
    id: 'mobile-accessories',
    group: 'shopping-parts',
    no: '08',
    titleTe: 'మొబైల్ & యాక్సెసరీస్',
    titleEn: 'Mobile Spare Parts & Accessories',
    description:
      'మొబైల్ షాప్ నుండి ఛార్జర్లు, హెడ్ఫోన్స్, మొబైల్ స్పేర్ పార్ట్స్ మీకు నచ్చిన షాప్ నుండి తెచ్చి ఇవ్వబడును.',
    image: '/src/assets/images/service_mobile_accessories_1795243816465.jpg',
    shopPlaceholder: 'ఉదా: శ్రీనివాస మొబైల్స్ / వనస్థలిపురం మొబైల్ మార్కెట్ షాప్ పేరు',
    itemsPlaceholder: 'ఉదా: Type-C ఫాస్ట్ ఛార్జర్, టెంపర్డ్ గ్లాస్, ఇయర్‌బడ్స్ లేదా మొబైల్ డిస్‌ప్లే పార్ట్',
  },
  {
    id: 'medical-pharmacy',
    group: 'shopping-parts',
    no: '09',
    titleTe: 'మెడికల్ షాప్ ఐటమ్స్',
    titleEn: 'Medical & Pharmacy Delivery',
    description:
      'మీకు నచ్చిన మెడికల్ షాప్ నుండి మందులు (Medicines) మరియు మెడికల్ ఐటమ్స్ తక్షణమే తెచ్చి ఇవ్వబడును.',
    image: '/src/assets/images/service_medical_supplies_1795241437299.jpg',
    shopPlaceholder: 'ఉదా: Apollo Pharmacy / MedPlus / మీకు నచ్చిన మెడికల్ షాప్ పేరు',
    itemsPlaceholder: 'ఉదా: ప్రిస్క్రిప్షన్ మందుల పేర్లు, థర్మామీటర్ లేదా మెడికల్ కిట్',
  },
  {
    id: 'auto-spare-parts',
    group: 'shopping-parts',
    no: '10',
    titleTe: 'ఆటోమొబైల్ స్పేర్ పార్ట్స్',
    titleEn: 'Car & Bike Spare Parts',
    description:
      'ఆటోమొబైల్ షాప్ నుండి కార్ స్పేర్ పార్ట్స్ మరియు బైక్ స్పేర్ పార్ట్స్ మీకు నచ్చిన షాప్ నుండి డెలివరీ ఇవ్వబడును.',
    image: '/src/assets/images/service_auto_spare_parts_1795243817635.jpg',
    shopPlaceholder: 'ఉదా: సాయి ఆటోమొబైల్స్ / ఆటో నగర్ లేదా వనస్థలిపురం స్పేర్ పార్ట్స్ షాప్',
    itemsPlaceholder: 'ఉదా: బైక్ బ్రేక్ ప్యాడ్స్, ఇంజిన్ ఆయిల్ 1L, ఆయిల్ ఫిల్టర్, స్పార్క్ ప్లగ్',
  },
  {
    id: 'gifts-flowers',
    group: 'shopping-parts',
    no: '11',
    titleTe: 'గిఫ్ట్ షాప్ నుండి గిఫ్ట్స్',
    titleEn: 'Gifts & Flowers Delivery',
    description:
      'మీకు నచ్చిన గిఫ్ట్ షాప్ నుండి బర్త్డే గిఫ్ట్స్, బొకేలు మరియు సర్ప్రైజ్ గిఫ్ట్స్ డెలివరీ ఇవ్వబడును.',
    image: '/src/assets/images/service_gifts_jewellery_1795241437308.jpg',
    shopPlaceholder: 'ఉదా: Archies / Ferns N Petals / స్థానిక గిఫ్ట్ & ఫ్లవర్ షాప్',
    itemsPlaceholder: 'ఉదా: రోజ్ ఫ్లవర్ బొకే, బర్త్‌డే గిఫ్ట్ బాక్స్ & గ్రీటింగ్ కార్డ్',
  },

  // Section 3: Courier & Parcel Services
  {
    id: 'hyperlocal-parcel',
    group: 'courier-parcel',
    no: '12',
    titleTe: 'సేమ్-డే హైపర్ లోకల్ పార్సెల్',
    titleEn: 'Same-Day Hyperlocal Parcel',
    description: '4 కి.మీ నుండి 30 కి.మీ పరిధిలో వేగవంతమైన సేమ్-డే పార్సెల్ డెలివరీ.',
    image: '/src/assets/images/hero_courier_dispatch_1795241437905.jpg',
    shopPlaceholder: 'ఉదా: పికప్ చేయాల్సిన ఇల్లు / షాప్ చిరునామా & ఏరియా',
    itemsPlaceholder: 'ఉదా: 2 kg కార్టన్ బాక్స్ / బేకరీ కేక్ (జాగ్రత్తగా తీసుకెళ్లాలి)',
  },
  {
    id: 'custom-parcel',
    group: 'courier-parcel',
    no: '13',
    titleTe: 'పికప్ & డ్రాప్ సర్వీస్',
    titleEn: 'Pickup & Drop Anything',
    description: 'ఏదైనా వస్తువు లేదా పార్సెల్ ఒక చోట నుండి మరొక చోటికి సురక్షితంగా పంపడానికి.',
    image: '/src/assets/images/service_custom_parcel_1795242505213.jpg',
    shopPlaceholder: 'ఉదా: పికప్ లొకేషన్ పేరు & ఫోన్ నంబర్',
    itemsPlaceholder: 'ఉదా: పార్సెల్ వివరాలు మరియు సుమారు బరువు (1–10 kg)',
  },
  {
    id: 'documents-keys',
    group: 'courier-parcel',
    no: '14',
    titleTe: 'డాక్యుమెంట్స్ & కీస్ డెలివరీ',
    titleEn: 'Documents, Keys & Small Items',
    description: 'ముఖ్యమైన పేపర్లు, ఇంటి తాళాలు, ఆఫీసు ఫైల్స్ మరియు లంచ్ బాక్స్ డెలివరీ.',
    image: '/src/assets/images/service_documents_office_1795241436480.jpg',
    shopPlaceholder: 'ఉదా: ఇల్లు / ఆఫీసు / లాయర్ లేదా CA ఆఫీసు చిరునామా',
    itemsPlaceholder: 'ఉదా: సీల్డ్ డాక్యుమెంట్ ఎన్వలప్ / ఇంటి తాళాల సెట్ / లంచ్ క్యారియర్',
  },

  // Section 4: Home Services
  {
    id: 'hair-salon',
    group: 'home-services',
    no: '15',
    titleTe: 'హెయిర్ సెలూన్ బాయ్',
    titleEn: 'Home Haircut & Grooming',
    modalLabel: 'హెయిర్ సెలూన్ బాయ్ (Hair Salon at Home)',
    description:
      'మీ ఇంటి వద్దకే ప్రొఫెషనల్ హెయిర్ సెలూన్ బాయ్ సేవలు (హెయిర్ కట్, షేవింగ్, ట్రిమ్మింగ్) బుక్ చేసుకోండి.',
    image: '/src/assets/images/service_hair_salon_1795244505643.jpg',
    shopPlaceholder: 'ఉదా: ఉదయం 10:00 AM / సాయంత్రం 5:00 PM',
    itemsPlaceholder: 'ఉదా: Haircut, Shaving, Beard Trim, Facial, Kids Haircut',
  },
  {
    id: 'dry-cleaning',
    group: 'home-services',
    no: '23',
    titleTe: 'డ్రై క్లీనింగ్ & లాండ్రీ',
    titleEn: 'Dry Cleaning & Laundry',
    modalLabel: 'డ్రై క్లీనింగ్ & లాండ్రీ సర్వీస్',
    description:
      'మీ ఇళ్ల వద్దకే వచ్చి బట్టలు పికప్ చేసుకుని, క్లీనింగ్ మరియు ఐరన్ చేసి మళ్లీ డెలివరీ చేసే సేవలు బుక్ చేసుకోండి.',
    image: '/src/assets/images/service_dry_cleaning_1795268750374.jpg',
    shopPlaceholder: 'ఉదా: రేపు ఉదయం 10:00 AM / ఈరోజు సాయంత్రం 5:00 PM',
    itemsPlaceholder: 'ఉదా: 2 Suits, 3 Silk Sarees, Regular Clothes, 1 Blanket',
  },
  {
    id: 'physiotherapy-home-care',
    group: 'home-services',
    no: '25',
    titleTe: 'ఫిజియోథెరపీ హోమ్ కేర్',
    titleEn: 'Physiotherapy Home Care',
    modalLabel: '🩺 ఫిజియోథెరపీ హోమ్ కేర్ (Physiotherapy Home Care)',
    packInfo: 'వెన్ను నొప్పి · మోకాళ్ల నొప్పులు · మెడ నొప్పి · పక్షవాతం',
    description:
      'అనుభవజ్ఞులైన డాక్టర్లచే ఇంటి వద్దకే ఫిజియోథెరపీ సేవలు (వెన్ను నొప్పి, మోకాళ్ల నొప్పులు, మెడ & భుజం నొప్పి, పక్షవాతం, ఆపరేషన్ తర్వాత రిహాబ్).',
    image: '/src/assets/images/service_physiotherapy_care_1795354973220.jpg',
    shopPlaceholder: 'ఉదా: రేపు ఉదయం 10 గంటలకు',
    itemsPlaceholder: 'ఉదా: వెన్ను నొప్పి (Back Pain), మోకాళ్ల నొప్పి, పక్షవాతం',
  },
  {
    id: 'home-tuition',
    group: 'home-services',
    no: '26',
    titleTe: 'హోమ్ ట్యూషన్ సేవలు',
    titleEn: 'Home Tuition Services',
    modalLabel: '📚 హోమ్ ట్యూషన్ సేవలు (Home Tuition Services)',
    packInfo: 'మ్యాథ్స్ · సైన్స్ · ఇంగ్లీష్ · 1st to 10th అన్ని సబ్జెక్టులు',
    description:
      'అనుభవజ్ఞులైన టీచర్ల ద్వారా ఇంటి వద్దకే నాణ్యమైన ట్యూషన్ (మ్యాథ్స్, సైన్స్, ఇంగ్లీష్ మరియు 1st నుండి 10th తరగతి వరకు అన్ని సబ్జెక్టులు).',
    image: '/src/assets/images/service_home_tuition_1795355310539.jpg',
    shopPlaceholder: 'ఉదా: సాయంత్రం 5 నుండి 7 గంటల వరకు',
    itemsPlaceholder: 'ఉదా: రాహుల్ - 8వ తరగతి · అన్ని సబ్జెక్టులు',
  },
  {
    id: 'car-washing',
    group: 'home-services',
    no: '28',
    titleTe: 'ప్రొఫెషనల్ కార్ వాషింగ్ సర్వీస్',
    titleEn: 'Car Washing Service',
    modalLabel: '🚗 ప్రొఫెషనల్ కార్ వాషింగ్ సర్వీస్ (Car Washing Service)',
    packInfo: 'మీ కారును కొత్తదానిలా మెరిపించండి · Foam & Interior Wash',
    description:
      'మీ కారును కొత్తదానిలా మెరిపించండి! ప్రొఫెషనల్ ఫోమ్ వాష్, ఇంటీరియర్ వాక్యూమ్ క్లీనింగ్ మరియు డ్యాష్బోర్డ్ పాలిష్ సర్వీస్ ఇప్పుడే బుక్ చేసుకోండి.',
    image: '/src/assets/images/service_car_wash_1795357819085.jpg',
    shopPlaceholder: 'ఉదా: ఉదయం 8:00 AM / సాయంత్రం 4:00 PM',
    itemsPlaceholder: 'ఉదా: Sedan / SUV · Full Foam Wash + Interior Vacuum',
  },
  {
    id: 'ac-service-repair',
    group: 'home-services',
    no: '29',
    titleTe: 'ప్రొఫెషనల్ ఏసీ సర్వీస్ & రిపేర్',
    titleEn: 'AC Service & Repair',
    modalLabel: '❄️ ప్రొఫెషనల్ ఏసీ సర్వీస్ & రిపేర్ (AC Service & Repair)',
    packInfo: 'Split / Window AC · Foam Cleaning · Gas Refill · Repair & Installation',
    description:
      'మీ ఇంటి వద్దే అత్యుత్తమ ఏసీ టెక్నీషియన్ సేవలు (ఫోమ్ జెట్ సర్వీసింగ్, కూలింగ్ & గ్యాస్ చెకప్, రిపేర్ & ఇన్స్టాలేషన్). వెంటనే బుక్ చేసుకోండి!',
    image: '/src/assets/images/service_ac_repair_1795358239912.jpg',
    shopPlaceholder: 'ఉదా: ఉదయం 10:00 AM / సాయంత్రం 4:00 PM',
    itemsPlaceholder: 'ఉదా: Split AC Foam Cleaning / Not Cooling Check',
  },
  {
    id: 'jcb-earth-mover',
    group: 'home-services',
    no: '30',
    titleTe: 'ఎర్త్ మూవర్ JCB సర్వీస్',
    titleEn: 'Earth Mover JCB Service',
    modalLabel: '🚜 ఎర్త్ మూవర్ JCB సర్వీస్ (Earth Mover & JCB Rental)',
    packInfo: 'ప్లాట్ క్లీనింగ్ · గుంతలు తవ్వకం · లెవలింగ్ · గంట / రోజువారీ అద్దె',
    description:
      'ఇళ్ల స్థలాలు చదును చేయడం, ఫౌండేషన్ తవ్వకం, ప్లాట్ క్లీనింగ్ మరియు డెబ్రిస్ లోడింగ్ కోసం అనుభవజ్ఞులైన ఆపరేటర్తో JCB సర్వీస్ బుక్ చేసుకోండి.',
    image: '/src/assets/images/service_jcb_earthmover_1795358570753.jpg',
    shopPlaceholder: 'ఉదా: రేపు ఉదయం 8:00 AM / 4 గంటల పని',
    itemsPlaceholder: 'ఉదా: ప్లాట్ లెవలింగ్ & డెబ్రిస్ క్లీరింగ్ (వనస్థలిపురం)',
  },
  {
    id: 'appliance-repair',
    group: 'home-services',
    no: '32',
    titleTe: 'ఫ్రిడ్జ్, వాషింగ్ మెషిన్ & RO రిపేర్',
    titleEn: 'Appliance Repair Technician',
    modalLabel: '🛠️ హోమ్ అప్లయన్స్ రిపేర్ & టెక్నీషియన్ (Fridge / Washing Machine / RO)',
    packInfo: 'ఫ్రిడ్జ్ గ్యాస్ ఫిల్లింగ్ · వాషింగ్ మెషిన్ · RO ఫిల్టర్ మార్పు',
    description:
      'అనుభవజ్ఞులైన టెక్నీషియన్ల ద్వారా మీ ఇంటి వద్దే ఫ్రిడ్జ్, వాషింగ్ మెషిన్ మరియు RO వాటర్ ప్యూరిఫైయర్ నమ్మకమైన రిపేర్ & సర్వీసింగ్.',
    image: APPLIANCE_REPAIR_IMAGE,
    shopPlaceholder: 'ఉదా: ఈరోజు సాయంత్రం 4:00 PM / రేపు ఉదయం 10:00 AM',
    itemsPlaceholder: 'ఉదా: ఫ్రిడ్జ్ కూలింగ్ రావడం లేదు / RO ఫిల్టర్ మార్పు',
  },
  {
    id: 'lady-beautician',
    group: 'home-services',
    no: '34',
    titleTe: 'లేడీ బ్యూటిషన్ & హోమ్ సెలూన్',
    titleEn: 'Lady Beautician Services',
    modalLabel: '💄 లేడీ బ్యూటిషన్ సర్వీస్ బుకింగ్ (Lady Beautician at Home)',
    packInfo: 'ఫేషియల్ & క్లీన్-అప్ · త్రెడ్డింగ్ & వ్యాక్సింగ్ · బ్రైడల్ మేకప్ · హెయిర్ స్టైలింగ్',
    description:
      'అనుభవజ్ఞులైన లేడీ బ్యూటిషన్ ద్వారా మీ ఇంటి వద్దే నాణ్యమైన ఫేషియల్, వ్యాక్సింగ్, బ్రైడల్ & పార్టీ మేకప్ మరియు హెయిర్ స్టైలింగ్ సేవలు.',
    image: LADY_BEAUTICIAN_IMAGE,
    shopPlaceholder: 'ఉదా: ఈరోజు సాయంత్రం 4:00 PM / రేపు ఉదయం 11:00 AM',
    itemsPlaceholder: 'ఉదా: ఫేషియల్, త్రెడ్డింగ్ & వ్యాక్సింగ్ / బ్రైడల్ మేకప్',
  },
  {
    id: 'medical-appointments',
    group: 'home-services',
    no: '35',
    titleTe: 'మెడికల్ అపాయింట్మెంట్ బుకింగ్',
    titleEn: 'Doctor, Nurse, Dentist & Lab Test',
    modalLabel: '🩺 మెడికల్ అపాయింట్మెంట్ బుకింగ్ (Doctor / Nurse / Dentist / Lab)',
    packInfo: 'జనరల్ డాక్టర్ · హోమ్ కేర్ నర్స్ · డెంటిస్ట్ · బ్లడ్ టెస్ట్ & రిపోర్ట్స్',
    description:
      'మా వైద్య నిపుణులను సంప్రదించండి: జనరల్ డాక్టర్, హోమ్ కేర్ నర్స్, డెంటిస్ట్ మరియు ఇంటి వద్దకే ల్యాబ్ టెస్ట్ అపాయింట్మెంట్ బుక్ చేసుకోండి.',
    image: MEDICAL_TEAM_IMAGE,
    shopPlaceholder: 'ఉదా: ఈరోజు సాయంత్రం 5:00 PM / రేపు ఉదయం 10:00 AM',
    itemsPlaceholder: 'ఉదా: జనరల్ డాక్టర్ / హోమ్ కేర్ నర్స్ / బ్లడ్ టెస్ట్ వివరాలు',
  },

  // Section 5 / Dedicated Grid: Premium Dry Fruits Delivery (2x2 Grid)
  {
    id: 'dry-fruits-almonds',
    group: 'dry-fruits',
    no: '16',
    titleTe: 'బాదం పప్పు',
    titleEn: 'Premium Almonds / Badam',
    modalLabel: 'బాదం పప్పు (Premium Almonds / Badam)',
    packInfo: '250g / 500g / 1kg ప్యాక్స్',
    description: 'నాణ్యమైన కాలిఫోర్నియా బాదం పప్పు (250g / 500g / 1kg ప్యాక్స్).',
    image: '/src/assets/images/dry_fruits_almonds_1795260459439.jpg',
    shopPlaceholder: 'ప్రీమియం డ్రై ఫ్రూట్స్',
    itemsPlaceholder: '250g / 500g / 1kg బాదం పప్పు',
  },
  {
    id: 'dry-fruits-cashews',
    group: 'dry-fruits',
    no: '17',
    titleTe: 'జీడిపప్పు',
    titleEn: 'Cashew Nuts / Kaju',
    modalLabel: 'జీడిపప్పు (Cashew Nuts / Kaju)',
    packInfo: '250g / 500g / 1kg ప్యాక్స్',
    description: 'తాజా మరియు రుచికరమైన జీడిపప్పు (250g / 500g / 1kg ప్యాక్స్).',
    image: '/src/assets/images/dry_fruits_cashews_1795260458705.jpg',
    shopPlaceholder: 'ప్రీమియం డ్రై ఫ్రూట్స్',
    itemsPlaceholder: '250g / 500g / 1kg జీడిపప్పు',
  },
  {
    id: 'dry-fruits-pistachios',
    group: 'dry-fruits',
    no: '18',
    titleTe: 'పిస్తా పప్పు',
    titleEn: 'Pistachios / Pista',
    modalLabel: 'పిస్తా పప్పు (Pistachios / Pista)',
    packInfo: '250g / 500g / 1kg ప్యాక్స్',
    description: 'వేయించిన మరియు సాల్టెడ్ పిస్తా పప్పు (250g / 500g / 1kg ప్యాక్స్).',
    image: '/src/assets/images/dry_fruits_pistachios_1795260457774.jpg',
    shopPlaceholder: 'ప్రీమియం డ్రై ఫ్రూట్స్',
    itemsPlaceholder: '250g / 500g / 1kg పిస్తా పప్పు',
  },
  {
    id: 'dry-fruits-raisins-figs',
    group: 'dry-fruits',
    no: '19',
    titleTe: 'ఎండు ద్రాక్ష & అంజీర్',
    titleEn: 'Raisins & Figs / Kishmish & Anjeer',
    modalLabel: 'ఎండు ద్రాక్ష & అంజీర్ (Raisins & Figs / Kishmish & Anjeer)',
    packInfo: '250g / 500g / 1kg ప్యాక్స్',
    description: 'తాజా ఎండు ద్రాక్ష, ఖర్జూరం మరియు అంజీర్ డ్రై ఫ్రూట్స్.',
    image: '/src/assets/images/dry_fruits_raisins_figs_1795260459062.jpg',
    shopPlaceholder: 'ప్రీమియం డ్రై ఫ్రూట్స్',
    itemsPlaceholder: '250g / 500g / 1kg ఎండు ద్రాక్ష & అంజీర్',
  },

  // Section 03: Fresh Chicken, Fish & Mutton (Non-Veg Parcel Delivery)
  {
    id: 'nonveg-chicken',
    group: 'non-veg',
    no: '20',
    titleTe: 'చికెన్ పార్సెల్',
    titleEn: 'Fresh Chicken Delivery',
    modalLabel: 'చికెన్ పార్సెల్ (Fresh Chicken Delivery)',
    description:
      'మీకు నచ్చిన చికెన్ సెంటర్ నుండి తాజా బ్రాయిలర్ లేదా నాటు కోడి కూర/పచ్చి చికెన్ తెచ్చి ఇవ్వబడును.',
    image: '/src/assets/images/nonveg_chicken_parcel_1795268253954.jpg',
    shopPlaceholder: 'ఉదా: స్నేహ చికెన్ సెంటర్ / వనస్థలిపురం మెయిన్ రోడ్ చికెన్ షాప్',
    itemsPlaceholder: 'ఉదా: 500g / 1kg (Skinless / Curry Cut)',
  },
  {
    id: 'nonveg-fish',
    group: 'non-veg',
    no: '21',
    titleTe: 'ఫిష్ (చేపల) పార్సెల్',
    titleEn: 'Fresh Fish Delivery',
    modalLabel: 'ఫిష్ (చేపల) పార్సెల్ (Fresh Fish Delivery)',
    description:
      'మార్కెట్ లేదా ఫిష్ స్టాల్ నుండి తాజా చేపలు (Fish) మీకు నచ్చిన కటింగ్ తో తెచ్చి ఇవ్వబడును.',
    image: '/src/assets/images/nonveg_fish_parcel_1795268253703.jpg',
    shopPlaceholder: 'ఉదా: వనస్థలిపురం ఫిష్ మార్కెట్ / స్థానిక చేపల స్టాల్ & ఏరియా',
    itemsPlaceholder: 'ఉదా: 500g / 1kg (Curry Cut / Fry Pieces)',
  },
  {
    id: 'nonveg-mutton',
    group: 'non-veg',
    no: '22',
    titleTe: 'మటన్ పార్సెల్',
    titleEn: 'Fresh Mutton Delivery',
    modalLabel: 'మటన్ పార్సెల్ (Fresh Mutton Delivery)',
    description:
      'స్థానిక మటన్ షాప్ నుండి నాణ్యమైన తాజా మేక మాంసం (Mutton) పార్సెల్ తెచ్చి ఇవ్వబడును.',
    image: '/src/assets/images/nonveg_mutton_parcel_1795268253605.jpg',
    shopPlaceholder: 'ఉదా: స్థానిక హలాల్ మటన్ షాప్ పేరు & ఏరియా',
    itemsPlaceholder: 'ఉదా: 500g / 1kg (Curry Cut / Boneless)',
  },
];

export const pricingRows = [
  {
    label: 'మొదటి 3 కిలోమీటర్లకు (First 3 km)',
    value: '₹30',
    unit: '',
    te: 'మొదటి 3 కిలోమీటర్ల దూరం వరకు కేవలం ముప్పై రూపాయలు మాత్రమే.',
    tone: 'green' as const,
  },
  {
    label: 'అదనపు కిలోమీటర్కు (Every Additional km)',
    value: '+₹8',
    unit: '/ km',
    te: '3 కిలోమీటర్లు దాటిన తర్వాత ప్రతి అదనపు కిలోమీటర్కు ₹8 మాత్రమే పెరుగుతుంది.',
    tone: 'orange' as const,
  },
];

export const policyItems: [string, string][] = [
  [
    'Cash & valuables (నగదు & బంగారం)',
    'Currency notes, gold, silver, precious stones, and high-value bullion.',
  ],
  [
    'Alcohol & narcotics (మద్యం & నిషేధిత వస్తువులు)',
    'Liquor, beer, tobacco products, illegal drugs, and banned substances.',
  ],
  [
    'Hazardous materials (ప్రమాదకర వస్తువులు)',
    'Fireworks, flammable liquids, gas cylinders, acids, and weapons.',
  ],
  [
    'Illegal & bio-waste (చట్టవిరుద్ధ వస్తువులు)',
    'Any goods banned by Indian law, stolen property, or hazardous bio-waste.',
  ],
];

export const STATUS_LABELS: Record<string, string> = {
  new: 'Booking received',
  confirmed: 'Confirmed',
  picked_up: 'Picked up',
  in_transit: 'In transit',
  out_for_delivery: 'Out for delivery',
  delivered: 'Delivered',
  cancelled: 'Cancelled',
};

export const STATUS_ORDER = [
  'new',
  'confirmed',
  'picked_up',
  'in_transit',
  'out_for_delivery',
  'delivered',
];

export interface InvoiceInput {
  orderId: string;
  dateStr?: string;
  customerName: string;
  customerPhone: string;
  pickupLocation: string;
  dropLocation: string;
  items: string;
  amount: string;
}

export function formatAmountLabel(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '₹30+ (దూరం ప్రకారం)';
  return trimmed.startsWith('₹') ? trimmed : `₹${trimmed}`;
}

export function buildAdminInvoice(input: InvoiceInput): string {
  const dateStr = input.dateStr || new Date().toLocaleDateString('te-IN');
  const price = formatAmountLabel(input.amount);
  return [
    '🧾 *SSPART COURIER - OFFICE INVOICE*',
    '----------------------------------',
    `🆔 *ఆర్డర్ ఐడీ:* ${input.orderId}`,
    `📅 *తేదీ:* ${dateStr}`,
    '----------------------------------',
    `👤 *కస్టమర్:* ${input.customerName}`,
    `📞 *కస్టమర్ నంబర్:* ${input.customerPhone}`,
    `📍 *పిక్అప్:* ${input.pickupLocation}`,
    `🏁 *డ్రాప్:* ${input.dropLocation}`,
    `📦 *వివరాలు:* ${input.items}`,
    `💰 *మొత్తం:* ${price}`,
    '----------------------------------',
  ].join('\n');
}

export function buildRiderSafeInvoice(input: Omit<InvoiceInput, 'customerPhone'>): string {
  const price = formatAmountLabel(input.amount);
  return [
    '🛵 *SSPART COURIER - NEW ORDER*',
    '----------------------------------',
    `🆔 *ఆర్డర్ ఐడీ:* ${input.orderId}`,
    `👤 *కస్టమర్ పేరు:* ${input.customerName}`,
    `📍 *పిక్అప్:* ${input.pickupLocation}`,
    `🏁 *డ్రాప్:* ${input.dropLocation}`,
    `📦 *వివరాలు:* ${input.items}`,
    `💰 *కలెక్ట్ చేయాల్సిన మొత్తం:* ${price}`,
    '----------------------------------',
    `📞 *కస్టమర్ కాంటాక్ట్ (Office Bridge):* ${PHONE}`,
    '*(గమనిక: కస్టమర్తో మాట్లాడటానికి పైన ఉన్న ఆఫీస్ నంబర్కు కాల్ చేసి ఆర్డర్ ఐడీ చెప్పండి)*',
    '👉 *దయచేసి రైడర్ ఈ ఆర్డర్ను అక్సెప్ట్ చేయగలరు!*',
  ].join('\n');
}

