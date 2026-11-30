import {useCallback, useEffect, useState} from 'react';
import type {ChangeEvent, FormEvent} from 'react';
import {Link} from 'react-router-dom';
import {
  Bike,
  CheckCircle2,
  ClipboardCheck,
  Image as ImageIcon,
  KeyRound,
  Lock,
  LogOut,
  Mail,
  MapPin,
  Navigation,
  PackagePlus,
  RefreshCw,
  ShieldCheck,
  UserPlus,
  X,
} from 'lucide-react';
import {Footer, Nav} from '@/src/components/Chrome';
import {SmartLangInput} from '@/src/components/SmartLangInput';
import {useAuth} from '@/src/context/AuthContext';
import {useLanguage} from '@/src/context/LanguageContext';
import type {AppLanguage} from '@/src/context/LanguageContext';
import {API, BUSINESS_INFO, STATUS_LABELS, playOrderRingTone} from '@/src/site';
import {compressImageFileToDataUrl, getSafeImageDataUrl} from '@/src/utils/imageUpload';

type TabKey = 'riderReg' | 'riderLogin' | 'custBook' | 'adminPanel';

interface RiderOrder {
  id: string;
  tracking_id: string;
  sender_name: string;
  phone: string;
  pickup_location: string;
  drop_location: string;
  item_category: string;
  parcel_details: string;
  fare: number | null;
  status: string;
  created_at: string;
}

interface AdminRiderItem {
  id: string;
  application_id: string;
  full_name: string;
  phone: string;
  area: string;
  vehicle_type: string;
  license_number: string;
  availability: string;
  aadhaar_photo?: string;
  vehicle_photo?: string;
  status: 'pending' | 'approved' | 'rejected';
  created_at: string;
}

const ZONE_OPTIONS = Array.from(new Set([...BUSINESS_INFO.areas, 'Dilshuknagar', 'Uppal']));

const ZONE_LABELS: Record<string, Record<AppLanguage, string>> = {
  Vanasthalipuram: {te: 'వనస్థలిపురం (Vanasthalipuram)', en: 'Vanasthalipuram'},
  'LB Nagar': {te: 'ఎల్బీ నగర్ (LB Nagar)', en: 'LB Nagar'},
  Nagole: {te: 'నాగోల్ (Nagole)', en: 'Nagole'},
  Hayathnagar: {te: 'హయత్‌నగర్ (Hayathnagar)', en: 'Hayathnagar'},
  'BN Reddy Nagar': {te: 'బి.ఎన్. రెడ్డి నగర్ (BN Reddy Nagar)', en: 'BN Reddy Nagar'},
  Turkayamjal: {te: 'తుర్కయాంజాల్ (Turkayamjal)', en: 'Turkayamjal'},
  Dilshuknagar: {te: 'దిల్సుఖ్నగర్ (Dilshuknagar)', en: 'Dilshuknagar'},
  Uppal: {te: 'ఉప్పల్ (Uppal)', en: 'Uppal'},
};

const VEHICLE_OPTIONS: Array<{value: string; te: string; en: string}> = [
  {value: 'Two-Wheeler (Petrol)', te: 'టూ-వీలర్ (పెట్రోల్)', en: 'Two-Wheeler (Petrol)'},
  {value: 'Two-Wheeler (EV)', te: 'టూ-వీలర్ (ఎలక్ట్రిక్ EV)', en: 'Two-Wheeler (EV)'},
  {value: 'Delivery Boy Cycle', te: 'డెలివరీ సైకిల్', en: 'Delivery Cycle'},
];

const SHIFT_OPTIONS: Array<{value: string; te: string; en: string}> = [
  {value: 'Full day (6 AM – 10 PM)', te: 'ఫుల్ డే (ఉదయం 6 – రాత్రి 10)', en: 'Full day (6 AM – 10 PM)'},
  {value: 'Morning Shift', te: 'ఉదయం షిఫ్ట్', en: 'Morning Shift'},
  {value: 'Evening Shift', te: 'సాయంత్రం షిఫ్ట్', en: 'Evening Shift'},
];

const LANG_DATA: Record<
  AppLanguage,
  {
    typingHint: string;
    tab1: string;
    tab2: string;
    tab4: string;
    tab3: string;
    regTitle: string;
    lblFullName: string;
    phFullName: string;
    lblMobile: string;
    phMobile: string;
    lblPass: string;
    phPass: string;
    lblZone: string;
    lblVehicle: string;
    lblLic: string;
    lblAadhaar: string;
    lblVehImg: string;
    lblShift: string;
    btnSubmit: string;
    btnSubmitting: string;
    regSuccessTitle: string;
    regSuccessNote: string;
    loginTitle: string;
    lblLogPhone: string;
    phLogPhone: string;
    lblLogPass: string;
    phLogPass: string;
    btnLogin: string;
    btnLoggingIn: string;
    welcomePrefix: string;
    riderIdLabel: string;
    statusLabel: string;
    refreshOrders: string;
    openFullBoard: string;
    logout: string;
    ordersTitle: string;
    noOrders: string;
    acceptOrder: string;
    myOrdersTitle: string;
    custTitle: string;
    lblCName: string;
    phCName: string;
    lblCPhone: string;
    phCPhone: string;
    lblPickup: string;
    phPickup: string;
    lblDrop: string;
    phDrop: string;
    lblCDetails: string;
    phCDetails: string;
    termsConfirm: string;
    btnBook: string;
    btnBooking: string;
    bookSuccessTitle: string;
    adminTitle: string;
    adminLogTitle: string;
    adminSetupTitle: string;
    adminLogDesc: string;
    adminSetupDesc: string;
    btnAdminLog: string;
    btnAdminSetup: string;
    adminVerifyHint: string;
    noApps: string;
    th1: string;
    th2: string;
    th3: string;
    th4: string;
    th5: string;
    th6: string;
    approveBtn: string;
    rejectBtn: string;
  }
> = {
  te: {
    typingHint:
      '⌨️ తెలుగు టైపింగ్ ఆన్లో ఉంది: బాక్స్లో ఇంగ్లీష్ అక్షరాలతో టైప్ చేసి Space నొక్కితే తెలుగులోకి మారుతుంది.',
    tab1: '📝 రైడర్ రిజిస్ట్రేషన్',
    tab2: '🔑 రైడర్ లాగిన్',
    tab4: '📦 పార్సెల్ బుకింగ్',
    tab3: '🛡️ అడ్మిన్ పోర్టల్',
    regTitle: 'SSPART COURIER - రైడర్ అప్లికేషన్',
    lblFullName: 'పూర్తి పేరు *',
    phFullName: 'మీ పూర్తి పేరు రాయండి (ఉదా: ramesh అని టైప్ చేసి స్పేస్ నొక్కండి)',
    lblMobile: 'మొబైల్ నెంబర్ *',
    phMobile: '10 అంకెల మొబైల్ నెంబర్',
    lblPass: 'పాస్వర్డ్ సృష్టించండి *',
    phPass: 'లాగిన్ పాస్వర్డ్ ఇవ్వండి (min 6)',
    lblZone: 'డెలివరీ జోన్ *',
    lblVehicle: 'బండి రకం *',
    lblLic: 'డ్రైవింగ్ లైసెన్స్ నెంబర్ *',
    lblAadhaar: 'ఆధార్ కార్డ్ ఫోటో అప్లోడ్ చేయండి *',
    lblVehImg: 'బండి ఫోటో అప్లోడ్ చేయండి *',
    lblShift: 'షిఫ్ట్ సమయం',
    btnSubmit: 'రైడర్ అప్లికేషన్ సమర్పించండి ↗',
    btnSubmitting: 'సబ్మిట్ అవుతోంది…',
    regSuccessTitle: 'రిజిస్ట్రేషన్ విజయవంతమైంది!',
    regSuccessNote:
      'అడ్మిన్ మీ ఆధార్ & బండి ఫోటోను పరిశీలించి అప్రూవల్ ఇచ్చిన తర్వాత మీరు మీ ఫోన్ నెంబర్ మరియు పాస్వర్డ్‌తో లాగిన్ కావచ్చు.',
    loginTitle: '🔑 రైడర్ లాగిన్ (మొబైల్ నెంబర్ & పాస్వర్డ్)',
    lblLogPhone: 'మొబైల్ నెంబర్ *',
    phLogPhone: 'మీ మొబైల్ నెంబర్ ఎంటర్ చేయండి',
    lblLogPass: 'పాస్వర్డ్ *',
    phLogPass: 'మీ పాస్వర్డ్ ఎంటర్ చేయండి',
    btnLogin: 'లాగిన్ అవ్వండి',
    btnLoggingIn: 'లాగిన్ అవుతోంది…',
    welcomePrefix: 'స్వాగతం,',
    riderIdLabel: 'డ్రైవర్ ID:',
    statusLabel: '● ఆన్లైన్ - డెలివరీల కోసం సిద్ధంగా ఉన్నారు',
    refreshOrders: 'ఆర్డర్లు రిఫ్రెష్',
    openFullBoard: 'పూర్తి రైడర్ బోర్డు ఓపెన్',
    logout: 'లాగ్ అవుట్',
    ordersTitle: '📥 డెలివరీ ఆర్డర్లు',
    noOrders: 'ప్రస్తుతం కొత్త ఆర్డర్లు ఏవీ లేవు.',
    acceptOrder: 'ఆర్డర్ తీసుకోండి (Accept)',
    myOrdersTitle: '✅ నా డెలివరీలు',
    custTitle: '📦 కస్టమర్ పార్సెల్ బుకింగ్',
    lblCName: 'కస్టమర్ పేరు *',
    phCName: 'మీ పేరు రాయండి (ఉదా: ramesh + Space)',
    lblCPhone: 'మొబైల్ నెంబర్ *',
    phCPhone: '10-అంకెల నెంబర్',
    lblPickup: 'పికప్ అడ్రస్ *',
    phPickup: 'పార్సెల్ ఎక్కడ నుండి తీసుకోవాలి?',
    lblDrop: 'డ్రాప్ అడ్రస్ *',
    phDrop: 'పార్సెల్ ఎక్కడికి చేర్చాలి?',
    lblCDetails: 'పార్సెల్ వివరాలు',
    phCDetails: 'ఉదా: డాక్యుమెంట్స్ / ఫుడ్ బాక్స్ / 2kg బ్యాగ్',
    termsConfirm: 'ఈ పార్సెల్‌లో నిషేధిత వస్తువులు లేవని ధృవీకరిస్తున్నాను.',
    btnBook: '🚀 పార్సెల్ బుక్ చేయండి',
    btnBooking: 'బుకింగ్ అవుతోంది…',
    bookSuccessTitle: '🎉 పార్సెల్ బుక్ చేయబడింది!',
    adminTitle: '🛡️ అడ్మిన్ డాష్బోర్డ్ - రైడర్ వెరిఫికేషన్',
    adminLogTitle: '🔒 ఓనర్ అడ్మిన్ లాగిన్',
    adminSetupTitle: '🔒 ఓనర్ అడ్మిన్ మొదటిసారి సెటప్',
    adminLogDesc:
      'ఈ ప్యానెల్ కేవలం మీకు (ఓనర్) మాత్రమే చెందుతుంది. మీ అడ్మిన్ ఇమెయిల్ & పాస్వర్డ్ ఎంటర్ చేయండి.',
    adminSetupDesc:
      'ఈ ప్యానెల్ కేవలం మీకు (ఓనర్) మాత్రమే చెందుతుంది. మీ ఇమెయిల్ మరియు పాస్వర్డ్‌ను సెట్ చేయండి.',
    btnAdminLog: 'అడ్మిన్ లాగిన్',
    btnAdminSetup: 'అడ్మిన్ ఖాతా సెట్ చేసి లాగిన్ అవ్వండి',
    adminVerifyHint: 'డ్రైవర్లు అప్లోడ్ చేసిన ఆధార్ మరియు బండి ఫోటోలను పరిశీలించి అప్రూవల్ ఇవ్వండి.',
    noApps: 'రైడర్ అప్లికేషన్స్ ఏవీ లేవు.',
    th1: 'రైడర్ వివరాలు',
    th2: 'లైసెన్స్ / జోన్',
    th3: 'ఆధార్',
    th4: 'బండి',
    th5: 'స్టేటస్',
    th6: 'చర్య',
    approveBtn: 'అప్రూవ్ చేయి',
    rejectBtn: 'తిరస్కరించు',
  },
  en: {
    typingHint: '⌨️ English Typing Mode is ON: Type directly in English.',
    tab1: '📝 Rider Registration',
    tab2: '🔑 Rider Login',
    tab4: '📦 Book Parcel',
    tab3: '🛡️ Admin Portal',
    regTitle: 'SSPART COURIER - Rider Application',
    lblFullName: 'Full Name *',
    phFullName: 'Enter your full name in English',
    lblMobile: 'Mobile Number *',
    phMobile: '10-digit mobile',
    lblPass: 'Create Password *',
    phPass: 'Create login password (min 6)',
    lblZone: 'Preferred Delivery Zone *',
    lblVehicle: 'Vehicle Type *',
    lblLic: 'Driving Licence Number *',
    lblAadhaar: 'Upload Aadhaar Card Photo *',
    lblVehImg: 'Upload Vehicle Photo *',
    lblShift: 'Shift Availability',
    btnSubmit: 'Submit Rider Application ↗',
    btnSubmitting: 'Submitting…',
    regSuccessTitle: 'Registration Successful!',
    regSuccessNote:
      'Once the owner reviews your Aadhaar and vehicle photo and approves your account, you can sign in using your mobile number and password.',
    loginTitle: '🔑 Rider Login (Mobile Number & Password)',
    lblLogPhone: 'Mobile Number *',
    phLogPhone: 'Enter your mobile number',
    lblLogPass: 'Password *',
    phLogPass: 'Enter your password',
    btnLogin: 'Login',
    btnLoggingIn: 'Signing in…',
    welcomePrefix: 'Welcome,',
    riderIdLabel: 'Driver ID:',
    statusLabel: '● Online - Ready for Deliveries',
    refreshOrders: 'Refresh Orders',
    openFullBoard: 'Open Full Rider Board',
    logout: 'Sign out',
    ordersTitle: '📥 Delivery Orders',
    noOrders: 'No new delivery orders right now.',
    acceptOrder: 'Accept Order',
    myOrdersTitle: '✅ My Deliveries',
    custTitle: '📦 Customer Parcel Booking',
    lblCName: 'Customer Name *',
    phCName: 'Enter your name in English',
    lblCPhone: 'Mobile Number *',
    phCPhone: '10-digit mobile number',
    lblPickup: 'Pickup Address *',
    phPickup: 'Where to pick up the parcel?',
    lblDrop: 'Drop Address *',
    phDrop: 'Where to deliver the parcel?',
    lblCDetails: 'Parcel Details',
    phCDetails: 'e.g. Documents / Food box / 2 kg bag',
    termsConfirm: 'I confirm this parcel contains no restricted or hazardous items.',
    btnBook: '🚀 Book Parcel Now',
    btnBooking: 'Booking parcel…',
    bookSuccessTitle: '🎉 Parcel Booked Successfully!',
    adminTitle: '🛡️ Admin Dashboard - Rider Verification',
    adminLogTitle: '🔒 Owner Admin Login',
    adminSetupTitle: '🔒 First-Time Owner Admin Setup',
    adminLogDesc: 'This panel is restricted to the owner. Sign in with your staff email and password.',
    adminSetupDesc: 'Set up your owner email and password to manage rider verification.',
    btnAdminLog: 'Admin Login',
    btnAdminSetup: 'Create Owner Admin & Sign In',
    adminVerifyHint: 'Review uploaded Aadhaar and vehicle photos before approving riders.',
    noApps: 'No applications found.',
    th1: 'Rider Details',
    th2: 'License / Zone',
    th3: 'Aadhaar',
    th4: 'Vehicle',
    th5: 'Status',
    th6: 'Action',
    approveBtn: 'Approve',
    rejectBtn: 'Reject',
  },
};

export default function OwnerDriverPortal() {
  const {
    token: adminToken,
    email: adminEmail,
    setSession,
    logout: logoutAdmin,
    riderToken,
    riderProfile,
    setRiderSession,
    logoutRider,
  } = useAuth();

  const {lang} = useLanguage();
  const t = LANG_DATA[lang];
  const [activeTab, setActiveTab] = useState<TabKey>('riderReg');

  // 1. Registration form state
  const [rName, setRName] = useState('');
  const [rPhone, setRPhone] = useState('');
  const [rPassword, setRPassword] = useState('');
  const [rZone, setRZone] = useState('Vanasthalipuram');
  const [rVehicleType, setRVehicleType] = useState('Two-Wheeler (Petrol)');
  const [rLicense, setRLicense] = useState('');
  const [rShift, setRShift] = useState('Full day (6 AM – 10 PM)');
  const [aadhaarDataUrl, setAadhaarDataUrl] = useState('');
  const [vehicleDataUrl, setVehicleDataUrl] = useState('');
  const [regBusy, setRegBusy] = useState(false);
  const [regError, setRegError] = useState('');
  const [regSuccess, setRegSuccess] = useState<{application_id: string; name: string} | null>(null);

  // 2. Rider Login & Orders state
  const [loginPhone, setLoginPhone] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginBusy, setLoginBusy] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [availableOrders, setAvailableOrders] = useState<RiderOrder[]>([]);
  const [myOrders, setMyOrders] = useState<RiderOrder[]>([]);
  const [ordersBusy, setOrdersBusy] = useState(false);
  const [ordersNotice, setOrdersNotice] = useState('');
  const [ordersError, setOrdersError] = useState('');

  // 3. Owner Admin state
  const [adminNeedsSetup, setAdminNeedsSetup] = useState<boolean | null>(null);
  const [staffEmail, setStaffEmail] = useState('');
  const [staffPassword, setStaffPassword] = useState('');
  const [staffConfirm, setStaffConfirm] = useState('');
  const [staffError, setStaffError] = useState('');
  const [staffBusy, setStaffBusy] = useState(false);
  const [adminRiders, setAdminRiders] = useState<AdminRiderItem[]>([]);
  const [adminLoading, setAdminLoading] = useState(false);
  const [adminNotice, setAdminNotice] = useState('');
  const [adminError, setAdminError] = useState('');
  const [zoomPhoto, setZoomPhoto] = useState<{title: string; src: string} | null>(null);

  // 4. Customer Parcel Booking state
  const [cName, setCName] = useState('');
  const [cPhone, setCPhone] = useState('');
  const [cPickup, setCPickup] = useState('');
  const [cDrop, setCDrop] = useState('');
  const [cDetails, setCDetails] = useState('');
  const [cTerms, setCTerms] = useState(true);
  const [bookBusy, setBookBusy] = useState(false);
  const [bookError, setBookError] = useState('');
  const [bookSuccess, setBookSuccess] = useState<{tracking_id: string; fare: number | null} | null>(null);

  const handleBookParcel = async (e: FormEvent) => {
    e.preventDefault();
    setBookError('');
    setBookSuccess(null);
    if (!cTerms) {
      setBookError(
        lang === 'te'
          ? 'నిషేధిత వస్తువులు లేవని దయచేసి టిక్ చేయండి.'
          : 'Please confirm there are no restricted items.'
      );
      return;
    }

    setBookBusy(true);
    try {
      const res = await fetch(`${API}/pickup-requests`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          sender_name: cName.trim(),
          phone: cPhone.trim(),
          pickup_location: cPickup.trim(),
          drop_location: cDrop.trim(),
          receiver_name: cName.trim(),
          receiver_phone: cPhone.trim(),
          item_category: 'Parcel Courier',
          parcel_weight: 'Up to 5 kg',
          delivery_option: 'standard',
          parcel_details: cDetails.trim() || 'Standard parcel delivery',
          terms_accepted: true,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setBookError(data.detail || 'Could not submit parcel booking.');
        return;
      }
      playOrderRingTone();
      setBookSuccess({
        tracking_id: data.tracking_id,
        fare: typeof data.fare === 'number' ? data.fare : null,
      });
      setCName('');
      setCPhone('');
      setCPickup('');
      setCDrop('');
      setCDetails('');
    } catch {
      setBookError('Could not connect to booking server. Please try again.');
    } finally {
      setBookBusy(false);
    }
  };

  const handlePhotoSelect = async (
    e: ChangeEvent<HTMLInputElement>,
    setter: (dataUrl: string) => void
  ) => {
    const file = e.target.files?.[0];
    if (!file) {
      setter('');
      return;
    }
    setRegError('');
    try {
      const dataUrl = await compressImageFileToDataUrl(file);
      setter(dataUrl);
    } catch (err) {
      setter('');
      setRegError(err instanceof Error ? err.message : 'Photo upload error.');
    }
  };

  const handleRegisterRider = async (e: FormEvent) => {
    e.preventDefault();
    setRegError('');
    setRegSuccess(null);

    if (!aadhaarDataUrl || !vehicleDataUrl) {
      setRegError('దయచేసి ఆధార్ కార్డ్ ఫోటో మరియు బండి ఫోటో రెండూ అప్లోడ్ చేయండి.');
      return;
    }

    setRegBusy(true);
    try {
      const res = await fetch(`${API}/riders`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          full_name: rName,
          phone: rPhone,
          password: rPassword,
          area: rZone,
          vehicle_type: rVehicleType,
          license_number: rLicense,
          availability: rShift,
          aadhaar_photo: aadhaarDataUrl,
          vehicle_photo: vehicleDataUrl,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setRegError(data.detail || 'Registration failed.');
        return;
      }
      setRegSuccess({application_id: data.application_id, name: rName});
      setRName('');
      setRPhone('');
      setRPassword('');
      setRLicense('');
      setAadhaarDataUrl('');
      setVehicleDataUrl('');
    } catch {
      setRegError('Could not connect to server. Please try again.');
    } finally {
      setRegBusy(false);
    }
  };

  const loadRiderOrders = useCallback(async () => {
    if (!riderToken) return;
    setOrdersBusy(true);
    try {
      const res = await fetch(`${API}/rider/orders`, {
        headers: {Authorization: `Bearer ${riderToken}`},
      });
      if (res.status === 401 || res.status === 403) {
        logoutRider();
        return;
      }
      const data = await res.json();
      if (!res.ok) {
        setOrdersError(data.detail || 'Could not load orders.');
        return;
      }
      setAvailableOrders(Array.isArray(data.available) ? data.available : []);
      setMyOrders(Array.isArray(data.myOrders) ? data.myOrders : []);
      setOrdersError('');
    } catch {
      setOrdersError('Network error while loading orders.');
    } finally {
      setOrdersBusy(false);
    }
  }, [logoutRider, riderToken]);

  useEffect(() => {
    if (!riderToken || activeTab !== 'riderLogin') return;
    loadRiderOrders();
    const timer = window.setInterval(loadRiderOrders, 8000);
    return () => window.clearInterval(timer);
  }, [activeTab, loadRiderOrders, riderToken]);

  const handleRiderLogin = async (e: FormEvent) => {
    e.preventDefault();
    setLoginError('');
    setOrdersNotice('');
    setLoginBusy(true);
    try {
      const res = await fetch(`${API}/rider/login`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          phone: loginPhone.trim(),
          password: loginPassword,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setLoginError(data.detail || 'Invalid Login Details or Not Approved Yet!');
        return;
      }
      setRiderSession(data.token, data.rider);
      setLoginPassword('');
    } catch {
      setLoginError('Network error. Please try again.');
    } finally {
      setLoginBusy(false);
    }
  };

  const acceptOrder = async (orderId: string) => {
    if (!riderToken) return;
    setOrdersError('');
    setOrdersNotice('');
    try {
      const res = await fetch(`${API}/rider/orders/${encodeURIComponent(orderId)}/accept`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${riderToken}`,
        },
      });
      const data = await res.json();
      if (!res.ok) {
        setOrdersError(data.detail || 'Could not accept order.');
        return;
      }
      setOrdersNotice(`Order (${data.tracking_id}) confirmed!`);
      await loadRiderOrders();
    } catch {
      setOrdersError('Network error.');
    }
  };

  const loadAdminRiders = useCallback(async () => {
    if (!adminToken) return;
    setAdminLoading(true);
    try {
      const res = await fetch(`${API}/admin/riders`, {
        headers: {Authorization: `Bearer ${adminToken}`},
      });
      if (res.status === 401) {
        logoutAdmin();
        return;
      }
      const data = await res.json();
      if (!res.ok) {
        setAdminError(data.detail || 'Could not load riders.');
        return;
      }
      setAdminRiders(Array.isArray(data) ? data : []);
      setAdminError('');
    } catch {
      setAdminError('Could not connect to admin server.');
    } finally {
      setAdminLoading(false);
    }
  }, [adminToken, logoutAdmin]);

  useEffect(() => {
    if (activeTab !== 'adminPanel') return;
    if (adminToken) {
      loadAdminRiders();
      return;
    }
    let cancelled = false;
    fetch(`${API}/auth/status`)
      .then((r) => r.json())
      .then((data) => {
        if (!cancelled) setAdminNeedsSetup(Boolean(data.needsSetup));
      })
      .catch(() => {
        if (!cancelled) setAdminNeedsSetup(false);
      });
    return () => {
      cancelled = true;
    };
  }, [activeTab, adminToken, loadAdminRiders]);

  const handleStaffLogin = async (e: FormEvent) => {
    e.preventDefault();
    setStaffError('');
    if (adminNeedsSetup && staffPassword !== staffConfirm) {
      setStaffError('Passwords do not match.');
      return;
    }
    setStaffBusy(true);
    try {
      const endpoint = adminNeedsSetup ? `${API}/auth/setup` : `${API}/auth/login`;
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({email: staffEmail, password: staffPassword}),
      });
      const data = await res.json();
      if (!res.ok) {
        setStaffError(data.detail || 'Authentication failed.');
        return;
      }
      setSession(data.token, data.email);
      setStaffPassword('');
      setStaffConfirm('');
    } catch {
      setStaffError('Could not connect to server.');
    } finally {
      setStaffBusy(false);
    }
  };

  const approveOrRejectRider = async (riderId: string, status: 'approved' | 'rejected') => {
    if (!adminToken) return;
    setAdminError('');
    setAdminNotice('');
    try {
      const res = await fetch(`${API}/admin/riders/${encodeURIComponent(riderId)}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({status}),
      });
      if (res.status === 401) {
        logoutAdmin();
        return;
      }
      const data = await res.json();
      if (!res.ok) {
        setAdminError(data.detail || 'Status update failed.');
        return;
      }
      setAdminNotice(
        status === 'approved'
          ? `Approved! ${data.full_name} — ID: ${data.application_id}`
          : `Rejected: ${data.full_name}`
      );
      await loadAdminRiders();
    } catch {
      setAdminError('Network error.');
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] text-[#202124] flex flex-col">
      <Nav />

      {/* Portal Navigation Tabs directly below Main Header (Logo + Install App + Language Toggle) */}
      <div
        data-testid="sspart-owner-driver-tabs"
        className="sticky top-16 z-30 border-b border-slate-800 bg-[#202124] px-3 py-2.5 shadow-md"
      >
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('riderReg')}
            data-testid="sspart-tab-register"
            className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
              activeTab === 'riderReg'
                ? 'bg-[#f26822] text-white shadow'
                : 'bg-[#444] text-white hover:bg-[#5a5a5a]'
            }`}
          >
            <UserPlus size={15} />
            {t.tab1}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('riderLogin')}
            data-testid="sspart-tab-login"
            className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
              activeTab === 'riderLogin'
                ? 'bg-[#f26822] text-white shadow'
                : 'bg-[#444] text-white hover:bg-[#5a5a5a]'
            }`}
          >
            <KeyRound size={15} />
            {t.tab2}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('custBook')}
            data-testid="sspart-tab-book"
            className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
              activeTab === 'custBook'
                ? 'bg-[#f26822] text-white shadow'
                : 'bg-[#444] text-white hover:bg-[#5a5a5a]'
            }`}
          >
            <PackagePlus size={15} />
            {t.tab4}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('adminPanel')}
            data-testid="sspart-tab-admin"
            className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
              activeTab === 'adminPanel'
                ? 'bg-[#f26822] text-white shadow'
                : 'bg-[#444] text-white hover:bg-[#5a5a5a]'
            }`}
          >
            <ShieldCheck size={15} />
            {t.tab3}
          </button>
        </div>
      </div>

      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-8 sm:px-6">
        {/* Typing Mode Hint Banner */}
        <div
          id="typingModeBanner"
          data-testid="typing-mode-banner"
          className={`mb-5 rounded-lg border-l-4 px-3.5 py-2.5 text-xs sm:text-sm font-semibold shadow-xs transition-colors ${
            lang === 'te'
              ? 'border-[#2e7d32] bg-[#e8f5e9] text-[#2e7d32]'
              : 'border-[#1565c0] bg-[#e3f2fd] text-[#1565c0]'
          }`}
        >
          {t.typingHint}
        </div>

        {/* 1. RIDER REGISTRATION */}
        {activeTab === 'riderReg' && (
          <section
            data-testid="sspart-rider-reg-section"
            className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm"
          >
            <h1
              data-testid="sspart-reg-heading"
              className="border-b-2 border-slate-100 pb-3 font-display text-xl sm:text-2xl font-bold text-[#f26822]"
            >
              {t.regTitle}
            </h1>

            {regSuccess && (
              <div
                data-testid="sspart-rider-reg-success"
                className="mt-5 rounded-xl border border-emerald-300 bg-emerald-50 p-4 text-sm text-emerald-900"
              >
                <div className="flex items-center gap-2 font-bold">
                  <CheckCircle2 size={18} className="text-emerald-600 shrink-0" />
                  <span>{t.regSuccessTitle}</span>
                </div>
                <p className="mt-1.5 text-xs sm:text-sm">
                  <strong>{regSuccess.name}</strong> · Reference ID:{' '}
                  <strong className="font-mono">{regSuccess.application_id}</strong>
                </p>
                <p className="mt-1 text-xs text-emerald-800">{t.regSuccessNote}</p>
              </div>
            )}

            {regError && (
              <p
                data-testid="sspart-rider-reg-error"
                className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs sm:text-sm font-semibold text-red-700"
              >
                {regError}
              </p>
            )}

            <form onSubmit={handleRegisterRider} className="mt-6 space-y-4">
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-slate-800">
                  {t.lblFullName}
                </label>
                <SmartLangInput
                  type="text"
                  required
                  value={rName}
                  onValueChange={setRName}
                  placeholder={t.phFullName}
                  data-testid="sspart-reg-name"
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#f26822] focus:outline-none"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-slate-800">
                    {t.lblMobile}
                  </label>
                  <input
                    type="tel"
                    required
                    value={rPhone}
                    onChange={(e) => setRPhone(e.target.value)}
                    placeholder={t.phMobile}
                    data-testid="sspart-reg-phone"
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm font-mono focus:border-[#f26822] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-slate-800">
                    {t.lblPass}
                  </label>
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={rPassword}
                    onChange={(e) => setRPassword(e.target.value)}
                    placeholder={t.phPass}
                    data-testid="sspart-reg-password"
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#f26822] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-slate-800">
                    {t.lblZone}
                  </label>
                  <select
                    value={rZone}
                    onChange={(e) => setRZone(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#f26822] focus:outline-none"
                  >
                    {ZONE_OPTIONS.map((z) => (
                      <option key={z} value={z}>
                        {ZONE_LABELS[z]?.[lang] || z}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-slate-800">
                    {t.lblVehicle}
                  </label>
                  <select
                    value={rVehicleType}
                    onChange={(e) => setRVehicleType(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#f26822] focus:outline-none"
                  >
                    {VEHICLE_OPTIONS.map((v) => (
                      <option key={v.value} value={v.value}>
                        {lang === 'te' ? v.te : v.en}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-slate-800">
                    {t.lblLic}
                  </label>
                  <input
                    type="text"
                    required
                    value={rLicense}
                    onChange={(e) => setRLicense(e.target.value)}
                    placeholder="e.g. TS07-2021-001234"
                    data-testid="sspart-reg-license"
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm font-mono uppercase focus:border-[#f26822] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-slate-800">
                    {t.lblShift}
                  </label>
                  <select
                    value={rShift}
                    onChange={(e) => setRShift(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#f26822] focus:outline-none"
                  >
                    {SHIFT_OPTIONS.map((s) => (
                      <option key={s.value} value={s.value}>
                        {lang === 'te' ? s.te : s.en}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                  <label className="mb-1.5 block text-sm font-semibold text-slate-800">
                    {t.lblAadhaar}
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    required
                    onChange={(e) => handlePhotoSelect(e, setAadhaarDataUrl)}
                    data-testid="sspart-reg-aadhaar-file"
                    className="w-full text-xs text-slate-600 file:mr-3 file:rounded-md file:border-0 file:bg-[#f26822] file:px-3 file:py-1.5 file:text-xs file:font-bold file:text-white hover:file:bg-[#d95719]"
                  />
                  {getSafeImageDataUrl(aadhaarDataUrl) && (
                    <img
                      src={getSafeImageDataUrl(aadhaarDataUrl)!}
                      alt="Aadhaar preview"
                      className="mt-2.5 h-20 w-full rounded-lg border border-slate-200 object-cover"
                    />
                  )}
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                  <label className="mb-1.5 block text-sm font-semibold text-slate-800">
                    {t.lblVehImg}
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    required
                    onChange={(e) => handlePhotoSelect(e, setVehicleDataUrl)}
                    data-testid="sspart-reg-vehicle-file"
                    className="w-full text-xs text-slate-600 file:mr-3 file:rounded-md file:border-0 file:bg-[#f26822] file:px-3 file:py-1.5 file:text-xs file:font-bold file:text-white hover:file:bg-[#d95719]"
                  />
                  {getSafeImageDataUrl(vehicleDataUrl) && (
                    <img
                      src={getSafeImageDataUrl(vehicleDataUrl)!}
                      alt="Vehicle preview"
                      className="mt-2.5 h-20 w-full rounded-lg border border-slate-200 object-cover"
                    />
                  )}
                </div>
              </div>

              <button
                type="submit"
                disabled={regBusy}
                data-testid="sspart-reg-submit"
                className="w-full rounded-lg bg-[#f26822] py-3.5 text-sm sm:text-base font-bold text-white shadow-md shadow-[#f26822]/25 transition-colors hover:bg-[#d95719] disabled:opacity-60 cursor-pointer"
              >
                {regBusy ? t.btnSubmitting : t.btnSubmit}
              </button>
            </form>
          </section>
        )}

        {/* 2. RIDER PASSWORD LOGIN & DASHBOARD */}
        {activeTab === 'riderLogin' && (
          <section
            data-testid="sspart-rider-login-section"
            className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm"
          >
            {!riderToken || !riderProfile ? (
              <div>
                <h2 className="border-b-2 border-slate-100 pb-3 font-display text-xl sm:text-2xl font-bold text-[#f26822]">
                  {t.loginTitle}
                </h2>

                {loginError && (
                  <p
                    data-testid="sspart-rider-login-error"
                    className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs sm:text-sm font-semibold text-red-700"
                  >
                    {loginError}
                  </p>
                )}

                <form onSubmit={handleRiderLogin} className="mt-5 space-y-4">
                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-slate-800">
                      {t.lblLogPhone}
                    </label>
                    <input
                      type="tel"
                      required
                      value={loginPhone}
                      onChange={(e) => setLoginPhone(e.target.value)}
                      placeholder={t.phLogPhone}
                      data-testid="sspart-login-phone"
                      className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm font-mono focus:border-[#f26822] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-slate-800">
                      {t.lblLogPass}
                    </label>
                    <input
                      type="password"
                      required
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      placeholder={t.phLogPass}
                      data-testid="sspart-login-password"
                      className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#f26822] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loginBusy}
                    data-testid="sspart-login-submit"
                    className="w-full rounded-lg bg-[#f26822] py-3.5 text-sm sm:text-base font-bold text-white shadow-md shadow-[#f26822]/25 transition-colors hover:bg-[#d95719] disabled:opacity-60 cursor-pointer"
                  >
                    {loginBusy ? t.btnLoggingIn : t.btnLogin}
                  </button>
                </form>
              </div>
            ) : (
              <div data-testid="sspart-rider-dashboard">
                <div className="rounded-xl bg-[#e8f0fe] p-5 text-center">
                  <h2 className="font-display text-xl font-bold text-[#f26822]">
                    {t.welcomePrefix} {riderProfile.full_name}
                  </h2>
                  <p className="mt-1 text-sm">
                    <strong>{t.riderIdLabel}</strong>{' '}
                    <span className="font-mono font-bold text-[#28a745]">
                      {riderProfile.application_id}
                    </span>
                  </p>
                  <p className="mt-1.5 text-sm font-bold text-emerald-700">
                    {t.statusLabel}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                    <button
                      type="button"
                      onClick={loadRiderOrders}
                      disabled={ordersBusy}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
                    >
                      <RefreshCw size={13} className={ordersBusy ? 'animate-spin' : ''} />
                      {t.refreshOrders}
                    </button>
                    <Link
                      to="/rider"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#f26822] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#d95719]"
                    >
                      <Bike size={13} />
                      {t.openFullBoard}
                    </Link>
                    <button
                      type="button"
                      onClick={logoutRider}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-bold text-white hover:bg-slate-800 cursor-pointer"
                    >
                      <LogOut size={13} />
                      {t.logout}
                    </button>
                  </div>
                </div>

                {ordersNotice && (
                  <p className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs sm:text-sm font-semibold text-emerald-800">
                    {ordersNotice}
                  </p>
                )}

                {ordersError && (
                  <p className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs sm:text-sm font-semibold text-red-700">
                    {ordersError}
                  </p>
                )}

                <h3 className="mt-6 text-base font-bold text-slate-900">
                  {t.ordersTitle} ({availableOrders.length})
                </h3>
                <div className="mt-3 space-y-3">
                  {availableOrders.length === 0 ? (
                    <p className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center text-sm text-slate-500">
                      {t.noOrders}
                    </p>
                  ) : (
                    availableOrders.map((order) => (
                      <div
                        key={order.id}
                        className="rounded-xl border border-slate-200 border-l-4 border-l-[#f26822] bg-slate-50 p-4"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-xs font-bold text-[#f26822]">
                            {order.tracking_id}
                          </span>
                          <span className="font-mono text-sm font-extrabold text-emerald-700">
                            {order.fare !== null ? `₹${order.fare}` : '₹30+'}
                          </span>
                        </div>
                        <p className="mt-1 text-sm font-bold text-slate-900">
                          {order.sender_name} ({order.phone})
                        </p>
                        <div className="mt-2 space-y-1 text-xs text-slate-700">
                          <p className="flex items-start gap-1.5">
                            <MapPin size={13} className="mt-0.5 text-[#f26822] shrink-0" />
                            <span>{order.pickup_location}</span>
                          </p>
                          <p className="flex items-start gap-1.5">
                            <Navigation size={13} className="mt-0.5 text-emerald-600 shrink-0" />
                            <span>{order.drop_location}</span>
                          </p>
                          <p>{order.parcel_details}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => acceptOrder(order.id)}
                          className="mt-3 rounded-lg bg-[#28a745] px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700 cursor-pointer"
                        >
                          {t.acceptOrder}
                        </button>
                      </div>
                    ))
                  )}
                </div>

                {myOrders.length > 0 && (
                  <div className="mt-6 border-t border-slate-200 pt-5">
                    <h4 className="text-sm font-bold text-slate-900">
                      {t.myOrdersTitle} ({myOrders.length})
                    </h4>
                    <div className="mt-2.5 space-y-2.5">
                      {myOrders.map((o) => (
                        <div
                          key={o.id}
                          className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-3.5 text-xs"
                        >
                          <div className="flex items-center justify-between font-bold">
                            <span className="font-mono text-emerald-900">{o.tracking_id}</span>
                            <span className="text-[#f26822]">
                              {STATUS_LABELS[o.status] || o.status}
                            </span>
                          </div>
                          <p className="mt-1 text-slate-700">
                            {o.pickup_location} → {o.drop_location}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </section>
        )}

        {/* 3. CUSTOMER PARCEL BOOKING */}
        {activeTab === 'custBook' && (
          <section
            data-testid="sspart-cust-book-section"
            className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm"
          >
            <h2 className="border-b-2 border-slate-100 pb-3 font-display text-xl sm:text-2xl font-bold text-[#f26822]">
              {t.custTitle}
            </h2>

            {bookSuccess && (
              <div
                data-testid="sspart-cust-book-success"
                className="mt-5 rounded-xl border border-emerald-300 bg-emerald-50 p-4 text-sm text-emerald-900"
              >
                <div className="flex items-center gap-2 font-bold">
                  <CheckCircle2 size={18} className="text-emerald-600 shrink-0" />
                  <span>{t.bookSuccessTitle}</span>
                </div>
                <p className="mt-1.5 text-xs sm:text-sm">
                  Tracking ID:{' '}
                  <strong className="font-mono text-emerald-950">{bookSuccess.tracking_id}</strong>
                  {bookSuccess.fare !== null && (
                    <span className="ml-2 font-mono font-bold text-[#f26822]">
                      · ₹{bookSuccess.fare}
                    </span>
                  )}
                </p>
                <Link
                  to={`/track?id=${bookSuccess.tracking_id}`}
                  className="mt-2 inline-block text-xs font-bold text-[#f26822] hover:underline"
                >
                  {lang === 'te' ? 'పార్సెల్ ట్రాక్ చేయండి →' : 'Track Parcel →'}
                </Link>
              </div>
            )}

            {bookError && (
              <p
                data-testid="sspart-cust-book-error"
                className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs sm:text-sm font-semibold text-red-700"
              >
                {bookError}
              </p>
            )}

            <form onSubmit={handleBookParcel} className="mt-5 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-slate-800">
                    {t.lblCName}
                  </label>
                  <SmartLangInput
                    type="text"
                    required
                    value={cName}
                    onValueChange={setCName}
                    placeholder={t.phCName}
                    data-testid="sspart-book-name"
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#28a745] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-slate-800">
                    {t.lblCPhone}
                  </label>
                  <input
                    type="tel"
                    required
                    value={cPhone}
                    onChange={(e) => setCPhone(e.target.value)}
                    placeholder={t.phCPhone}
                    data-testid="sspart-book-phone"
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm font-mono focus:border-[#28a745] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-semibold text-slate-800">
                  {t.lblPickup}
                </label>
                <SmartLangInput
                  type="text"
                  required
                  value={cPickup}
                  onValueChange={setCPickup}
                  placeholder={t.phPickup}
                  data-testid="sspart-book-pickup"
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#28a745] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-semibold text-slate-800">
                  {t.lblDrop}
                </label>
                <SmartLangInput
                  type="text"
                  required
                  value={cDrop}
                  onValueChange={setCDrop}
                  placeholder={t.phDrop}
                  data-testid="sspart-book-drop"
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#28a745] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-semibold text-slate-800">
                  {t.lblCDetails}
                </label>
                <SmartLangInput
                  type="text"
                  value={cDetails}
                  onValueChange={setCDetails}
                  placeholder={t.phCDetails}
                  data-testid="sspart-book-details"
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#28a745] focus:outline-none"
                />
              </div>

              <label className="flex items-start gap-2.5 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-medium text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={cTerms}
                  onChange={(e) => setCTerms(e.target.checked)}
                  className="mt-0.5 accent-[#28a745]"
                />
                <span>{t.termsConfirm}</span>
              </label>

              <button
                type="submit"
                disabled={bookBusy}
                data-testid="sspart-book-submit"
                className="w-full rounded-lg bg-[#28a745] py-3.5 text-sm sm:text-base font-bold text-white shadow-md shadow-[#28a745]/25 transition-colors hover:bg-emerald-700 disabled:opacity-60 cursor-pointer"
              >
                {bookBusy ? t.btnBooking : t.btnBook}
              </button>
            </form>
          </section>
        )}

        {/* 4. OWNER ADMIN PORTAL */}
        {activeTab === 'adminPanel' && (
          <section
            data-testid="sspart-admin-panel-section"
            className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-slate-100 pb-3">
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#f26822]">
                {t.adminTitle}
              </h2>
              {adminToken && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={loadAdminRiders}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    <RefreshCw size={13} className={adminLoading ? 'animate-spin' : ''} />
                    Refresh
                  </button>
                  <button
                    type="button"
                    onClick={logoutAdmin}
                    data-testid="sspart-admin-logout-btn"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-bold text-white hover:bg-slate-800 cursor-pointer"
                  >
                    <LogOut size={13} />
                    {t.logout}
                  </button>
                </div>
              )}
            </div>

            {!adminToken ? (
              <div className="mt-5 rounded-xl border border-amber-200 bg-[#fff3cd] p-5 text-center">
                <div className="inline-flex items-center gap-1.5 text-base font-bold text-[#856404]">
                  <Lock size={17} />
                  <span>{adminNeedsSetup ? t.adminSetupTitle : t.adminLogTitle}</span>
                </div>
                <p className="mt-1.5 text-xs sm:text-sm text-slate-700">
                  {adminNeedsSetup ? t.adminSetupDesc : t.adminLogDesc}
                </p>

                {staffError && (
                  <p className="mx-auto mt-3 max-w-sm rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-red-700">
                    {staffError}
                  </p>
                )}

                <form
                  onSubmit={handleStaffLogin}
                  className="mx-auto mt-4 max-w-sm space-y-3 text-left"
                >
                  <div className="relative">
                    <Mail
                      size={14}
                      className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                    <input
                      type="email"
                      required
                      value={staffEmail}
                      onChange={(e) => setStaffEmail(e.target.value)}
                      placeholder="admin@sspotcourier.in"
                      data-testid="sspart-admin-email"
                      className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-9 pr-3 text-sm focus:border-[#856404] focus:outline-none"
                    />
                  </div>

                  <input
                    type="password"
                    required
                    minLength={adminNeedsSetup ? 8 : 1}
                    value={staffPassword}
                    onChange={(e) => setStaffPassword(e.target.value)}
                    placeholder={adminNeedsSetup ? 'Password (min 8 chars)' : 'Password'}
                    data-testid="sspart-admin-password"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#856404] focus:outline-none"
                  />

                  {adminNeedsSetup && (
                    <input
                      type="password"
                      required
                      minLength={8}
                      value={staffConfirm}
                      onChange={(e) => setStaffConfirm(e.target.value)}
                      placeholder="Confirm password"
                      className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#856404] focus:outline-none"
                    />
                  )}

                  <button
                    type="submit"
                    disabled={staffBusy}
                    data-testid="sspart-admin-login-btn"
                    className="w-full rounded-lg bg-[#856404] py-3 text-sm font-bold text-white hover:bg-[#6d5203] disabled:opacity-60 cursor-pointer"
                  >
                    {staffBusy
                      ? t.btnLoggingIn
                      : adminNeedsSetup
                      ? t.btnAdminSetup
                      : t.btnAdminLog}
                  </button>
                </form>
              </div>
            ) : (
              <div className="mt-5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
                  <span>{t.adminVerifyHint}</span>
                  <span className="font-mono text-slate-500">{adminEmail}</span>
                </div>

                {adminNotice && (
                  <p className="mt-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs sm:text-sm font-semibold text-emerald-800">
                    {adminNotice}
                  </p>
                )}

                {adminError && (
                  <p className="mt-3 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs sm:text-sm font-semibold text-red-700">
                    {adminError}
                  </p>
                )}

                <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
                  <table className="w-full border-collapse text-center text-xs">
                    <thead>
                      <tr className="bg-slate-100 text-slate-700">
                        <th className="border-b border-slate-200 px-3 py-2.5">{t.th1}</th>
                        <th className="border-b border-slate-200 px-3 py-2.5">{t.th2}</th>
                        <th className="border-b border-slate-200 px-3 py-2.5">{t.th3}</th>
                        <th className="border-b border-slate-200 px-3 py-2.5">{t.th4}</th>
                        <th className="border-b border-slate-200 px-3 py-2.5">{t.th5}</th>
                        <th className="border-b border-slate-200 px-3 py-2.5">{t.th6}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {adminRiders.length === 0 ? (
                        <tr>
                          <td colSpan={6} className="px-4 py-8 text-slate-500">
                            {t.noApps}
                          </td>
                        </tr>
                      ) : (
                        adminRiders.map((r) => {
                          const safeAadhaar = getSafeImageDataUrl(r.aadhaar_photo);
                          const safeVehicle = getSafeImageDataUrl(r.vehicle_photo);
                          return (
                            <tr key={r.id} className="border-b border-slate-200 hover:bg-slate-50">
                              <td className="px-3 py-2.5 text-left">
                                <strong className="block text-slate-900">{r.full_name}</strong>
                                <span className="font-mono text-slate-600">{r.phone}</span>
                              </td>
                              <td className="px-3 py-2.5 text-left">
                                <span className="block font-mono text-slate-800">
                                  {r.license_number || '—'}
                                </span>
                                <span className="text-slate-500">
                                  {r.area} · {r.vehicle_type}
                                </span>
                              </td>
                              <td className="px-3 py-2.5">
                                {safeAadhaar ? (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setZoomPhoto({
                                        title: `${r.full_name} — ${t.th3}`,
                                        src: safeAadhaar,
                                      })
                                    }
                                    title="Zoom Aadhaar"
                                    className="inline-block rounded border border-slate-300 p-0.5 hover:border-[#f26822] cursor-pointer"
                                  >
                                    <img
                                      src={safeAadhaar}
                                      alt="Aadhaar thumbnail"
                                      className="h-12 w-12 rounded object-cover"
                                    />
                                  </button>
                                ) : (
                                  <span className="inline-flex items-center gap-1 text-slate-400">
                                    <ImageIcon size={13} /> None
                                  </span>
                                )}
                              </td>
                              <td className="px-3 py-2.5">
                                {safeVehicle ? (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setZoomPhoto({
                                        title: `${r.full_name} — ${t.th4}`,
                                        src: safeVehicle,
                                      })
                                    }
                                    title="Zoom Vehicle"
                                    className="inline-block rounded border border-slate-300 p-0.5 hover:border-[#f26822] cursor-pointer"
                                  >
                                    <img
                                      src={safeVehicle}
                                      alt="Vehicle thumbnail"
                                      className="h-12 w-12 rounded object-cover"
                                    />
                                  </button>
                                ) : (
                                  <span className="inline-flex items-center gap-1 text-slate-400">
                                    <ImageIcon size={13} /> None
                                  </span>
                                )}
                              </td>
                              <td className="px-3 py-2.5">
                                <span
                                  className={`inline-block rounded px-2 py-1 text-[11px] font-bold ${
                                    r.status === 'approved'
                                      ? 'bg-[#28a745] text-white'
                                      : r.status === 'rejected'
                                      ? 'bg-red-100 text-red-700'
                                      : 'bg-[#ffc107] text-black'
                                  }`}
                                >
                                  {r.status === 'approved'
                                    ? lang === 'te'
                                      ? 'అప్రూవ్ అయింది'
                                      : 'Approved'
                                    : r.status === 'rejected'
                                    ? lang === 'te'
                                      ? 'తిరస్కరించబడింది'
                                      : 'Rejected'
                                    : lang === 'te'
                                    ? 'పెండింగ్'
                                    : 'Pending'}
                                </span>
                              </td>
                              <td className="px-3 py-2.5 whitespace-nowrap">
                                {r.status === 'pending' ? (
                                  <div className="flex items-center justify-center gap-1.5">
                                    <button
                                      type="button"
                                      onClick={() => approveOrRejectRider(r.id, 'approved')}
                                      data-testid={`sspart-approve-${r.phone}`}
                                      className="inline-flex items-center gap-1 rounded bg-[#28a745] px-2.5 py-1.5 text-[11px] font-bold text-white hover:bg-emerald-700 cursor-pointer"
                                    >
                                      <ClipboardCheck size={12} />
                                      {t.approveBtn}
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => approveOrRejectRider(r.id, 'rejected')}
                                      className="rounded border border-slate-300 bg-white px-2 py-1.5 text-[11px] font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
                                    >
                                      {t.rejectBtn}
                                    </button>
                                  </div>
                                ) : (
                                  <span className="font-mono font-bold text-[#28a745]">
                                    {r.application_id}
                                  </span>
                                )}
                              </td>
                            </tr>
                          );
                        })
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </section>
        )}
      </main>

      {/* Safe In-App Photo Zoom Lightbox Modal */}
      {zoomPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-xs"
          onClick={() => setZoomPhoto(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl bg-white p-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-2 border-b border-slate-200 pb-2.5">
              <strong className="text-sm font-bold text-slate-900">{zoomPhoto.title}</strong>
              <button
                type="button"
                onClick={() => setZoomPhoto(null)}
                aria-label="Close preview"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>
            <img
              src={zoomPhoto.src}
              alt={zoomPhoto.title}
              className="mt-3 max-h-[75vh] w-full rounded-xl object-contain bg-slate-100"
            />
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
