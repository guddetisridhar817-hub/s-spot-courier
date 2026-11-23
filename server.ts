import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import express from 'express';
import type { NextFunction, Request, Response } from 'express';

const PORT = Number(process.env.PORT) || 3000;
const ROOT_DIR = process.cwd();
const DATA_DIR = path.resolve(ROOT_DIR, 'data');
const STORE_PATH = path.resolve(DATA_DIR, 'store.json');
const SESSION_SECRET = process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex');
const TOKEN_TTL_MS = 1000 * 60 * 60 * 12; // 12 hours

const VALID_STATUSES = [
  'new',
  'confirmed',
  'picked_up',
  'in_transit',
  'out_for_delivery',
  'delivered',
  'cancelled',
] as const;

type BookingStatus = (typeof VALID_STATUSES)[number];
type RiderStatus = 'pending' | 'approved' | 'rejected';

interface StatusEvent {
  status: BookingStatus;
  at: string;
  note?: string;
}

interface AssignedRider {
  rider_id: string;
  application_id: string;
  name: string;
  phone: string;
  accepted_at: string;
}

interface BookingRecord {
  id: string;
  tracking_id: string;
  sender_name: string;
  phone: string;
  pickup_location: string;
  drop_location: string;
  receiver_name: string;
  receiver_phone: string;
  item_category: string;
  parcel_weight: string;
  parcel_dimensions: string;
  delivery_option: 'standard' | 'express';
  parcel_details: string;
  terms_accepted: boolean;
  status: BookingStatus;
  fare: number | null;
  assigned_rider?: AssignedRider | null;
  status_history: StatusEvent[];
  created_at: string;
  updated_at: string;
}

interface RiderApplication {
  id: string;
  application_id: string;
  full_name: string;
  phone: string;
  area: string;
  vehicle_type: string;
  license_number: string;
  availability: string;
  status: RiderStatus;
  created_at: string;
}

interface AdminCredential {
  email: string;
  salt: string;
  passwordHash: string;
  createdAt: string;
}

interface StoreData {
  admin: AdminCredential | null;
  bookings: BookingRecord[];
  riders: RiderApplication[];
}

interface RiderTokenClaims {
  role: 'rider';
  riderId: string;
  applicationId: string;
  name: string;
  phone: string;
  exp: number;
}

interface AuthenticatedRequest extends Request {
  adminEmail?: string;
  rider?: RiderTokenClaims;
}

function createInitialStore(): StoreData {
  const now = Date.now();
  const hoursAgo = (h: number) => new Date(now - h * 3600 * 1000).toISOString();

  return {
    admin: null,
    bookings: [
      {
        id: 'bk_seed_1',
        tracking_id: 'SSC-7K2P9X',
        sender_name: 'Sri Lakshmi Bakery',
        phone: '9848011223',
        pickup_location: 'Vaidehi Nagar Main Road, Vanasthalipuram',
        drop_location: 'BN Reddy Nagar, Phase 2',
        receiver_name: 'Ananya Reddy',
        receiver_phone: '9849055667',
        item_category: 'Food & Bakery Items',
        parcel_weight: '1.5 kg',
        parcel_dimensions: '25 x 25 x 18 cm',
        delivery_option: 'express',
        parcel_details: '1 kg Butterscotch celebration cake — handle upright',
        terms_accepted: true,
        status: 'out_for_delivery',
        fare: 31,
        status_history: [
          {status: 'new', at: hoursAgo(2.2), note: 'Booking received via web portal'},
          {status: 'confirmed', at: hoursAgo(1.9), note: 'Rider assigned from Vanasthalipuram hub'},
          {status: 'picked_up', at: hoursAgo(1.2), note: 'Collected safely from Sri Lakshmi Bakery'},
          {status: 'in_transit', at: hoursAgo(0.7), note: 'Crossing Sagar Ring Road'},
          {status: 'out_for_delivery', at: hoursAgo(0.25), note: 'Approaching BN Reddy Nagar Phase 2'},
        ],
        created_at: hoursAgo(2.2),
        updated_at: hoursAgo(0.25),
      },
      {
        id: 'bk_seed_2',
        tracking_id: 'SSC-4M8R1N',
        sender_name: 'Ramesh Kirana & General',
        phone: '9701234567',
        pickup_location: 'Ganesh Temple Road, Vanasthalipuram',
        drop_location: 'LB Nagar Cross Roads',
        receiver_name: 'Karthik Sharma',
        receiver_phone: '9989112233',
        item_category: 'Documents & Office',
        parcel_weight: '400 g',
        parcel_dimensions: '32 x 24 x 2 cm',
        delivery_option: 'standard',
        parcel_details: 'Sealed property registration folder',
        terms_accepted: true,
        status: 'delivered',
        fare: 30,
        status_history: [
          {status: 'new', at: hoursAgo(6), note: 'Booking received'},
          {status: 'confirmed', at: hoursAgo(5.6), note: 'Confirmed by dispatch desk'},
          {status: 'picked_up', at: hoursAgo(5), note: 'Picked up from sender'},
          {status: 'in_transit', at: hoursAgo(4.4), note: 'En route via NH65'},
          {status: 'out_for_delivery', at: hoursAgo(3.9), note: 'Near LB Nagar junction'},
          {status: 'delivered', at: hoursAgo(3.6), note: 'Handed over to Karthik Sharma'},
        ],
        created_at: hoursAgo(6),
        updated_at: hoursAgo(3.6),
      },
      {
        id: 'bk_seed_3',
        tracking_id: 'SSC-9W3T5Q',
        sender_name: 'Kaveri Silk Boutique',
        phone: '9440223344',
        pickup_location: 'NGOs Colony, Vanasthalipuram',
        drop_location: 'Nagole Bandlaguda Road',
        receiver_name: 'Deepthi Rao',
        receiver_phone: '9121334455',
        item_category: 'Fashion & Garments',
        parcel_weight: '2 kg',
        parcel_dimensions: '35 x 28 x 10 cm',
        delivery_option: 'standard',
        parcel_details: 'Two custom stitched pattu sarees in garment box',
        terms_accepted: true,
        status: 'new',
        fare: 32,
        status_history: [{status: 'new', at: hoursAgo(0.4), note: 'Awaiting dispatch confirmation'}],
        created_at: hoursAgo(0.4),
        updated_at: hoursAgo(0.4),
      },
    ],
    riders: [
      {
        id: 'rd_seed_1',
        application_id: 'RID-2048',
        full_name: 'Suresh Naik',
        phone: '9866445511',
        area: 'Vanasthalipuram & Hayathnagar',
        vehicle_type: 'Two-Wheeler (Petrol)',
        license_number: 'TS07-2019-004821',
        availability: 'Full day (6 AM – 10 PM)',
        status: 'approved',
        created_at: hoursAgo(36),
      },
    ],
  };
}

function readStore(): StoreData {
  fs.mkdirSync(DATA_DIR, {recursive: true});
  if (!fs.existsSync(STORE_PATH)) {
    const initial = createInitialStore();
    writeStore(initial);
    return initial;
  }
  try {
    const raw = fs.readFileSync(STORE_PATH, 'utf-8');
    const parsed = JSON.parse(raw) as Partial<StoreData>;
    return {
      admin: parsed.admin ?? null,
      bookings: Array.isArray(parsed.bookings) ? parsed.bookings : [],
      riders: Array.isArray(parsed.riders) ? parsed.riders : [],
    };
  } catch {
    const fallback = createInitialStore();
    writeStore(fallback);
    return fallback;
  }
}

function writeStore(data: StoreData): void {
  fs.mkdirSync(DATA_DIR, {recursive: true});
  const tmpPath = path.resolve(DATA_DIR, `store.${process.pid}.${Date.now()}.tmp.json`);
  fs.writeFileSync(tmpPath, JSON.stringify(data, null, 2), 'utf-8');
  fs.renameSync(tmpPath, STORE_PATH);
}

function sanitizeText(value: unknown, maxLen = 240): string {
  if (typeof value !== 'string') return '';
  return value.trim().replace(/\s+/g, ' ').slice(0, maxLen);
}

function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 13;
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function generateCode(prefix: string, length: number): string {
  const alphabet = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
  let out = '';
  const bytes = crypto.randomBytes(length);
  for (let i = 0; i < length; i++) {
    out += alphabet[bytes[i] % alphabet.length];
  }
  return `${prefix}-${out}`;
}

function hashPassword(password: string, salt: string): string {
  return crypto.scryptSync(password, salt, 64).toString('hex');
}

function safeEqualHex(a: string, b: string): boolean {
  const bufA = Buffer.from(a, 'hex');
  const bufB = Buffer.from(b, 'hex');
  if (bufA.length !== bufB.length || bufA.length === 0) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function safeEqualStrings(a: string, b: string): boolean {
  const hashA = crypto.createHash('sha256').update(a).digest();
  const hashB = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

function signToken(email: string): string {
  const payload = Buffer.from(
    JSON.stringify({
      email,
      exp: Date.now() + TOKEN_TTL_MS,
    })
  ).toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

function verifyToken(token: string): {email: string} | null {
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [payload, sig] = parts;
  const expectedSig = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('base64url');
  if (!safeEqualStrings(sig, expectedSig)) return null;
  try {
    const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString('utf-8')) as {
      email?: string;
      exp?: number;
    };
    if (!decoded.email || typeof decoded.exp !== 'number' || decoded.exp < Date.now()) {
      return null;
    }
    return {email: decoded.email};
  } catch {
    return null;
  }
}

function requireAdmin(req: AuthenticatedRequest, res: Response, next: NextFunction): void {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    res.status(401).json({detail: 'Authentication required'});
    return;
  }
  const token = header.slice('Bearer '.length).trim();
  const verified = verifyToken(token);
  if (!verified) {
    res.status(401).json({detail: 'Session expired or invalid. Please sign in again.'});
    return;
  }
  req.adminEmail = verified.email;
  next();
}

function signRiderToken(rider: RiderApplication): string {
  const payload = Buffer.from(
    JSON.stringify({
      role: 'rider',
      riderId: rider.id,
      applicationId: rider.application_id,
      name: rider.full_name,
      phone: rider.phone,
      exp: Date.now() + TOKEN_TTL_MS,
    })
  ).toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

function verifyRiderToken(token: string): RiderTokenClaims | null {
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [payload, sig] = parts;
  const expectedSig = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('base64url');
  if (!safeEqualStrings(sig, expectedSig)) return null;
  try {
    const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString('utf-8')) as Partial<RiderTokenClaims>;
    if (
      decoded.role !== 'rider' ||
      !decoded.riderId ||
      !decoded.applicationId ||
      !decoded.name ||
      !decoded.phone ||
      typeof decoded.exp !== 'number' ||
      decoded.exp < Date.now()
    ) {
      return null;
    }
    return decoded as RiderTokenClaims;
  } catch {
    return null;
  }
}

function requireRider(req: AuthenticatedRequest, res: Response, next: NextFunction): void {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    res.status(401).json({detail: 'Rider sign-in required'});
    return;
  }
  const token = header.slice('Bearer '.length).trim();
  const verified = verifyRiderToken(token);
  if (!verified) {
    res.status(401).json({detail: 'Rider session expired. Please sign in again.'});
    return;
  }
  const store = readStore();
  const rider = store.riders.find((r) => r.id === verified.riderId && r.status === 'approved');
  if (!rider) {
    res.status(403).json({detail: 'Rider account is not currently active.'});
    return;
  }
  req.rider = verified;
  next();
}

function normalizeLast10Digits(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  return digits.length >= 10 ? digits.slice(-10) : digits;
}

function estimateFare(weightStr: string, deliveryOption: 'standard' | 'express'): number | null {
  const match = weightStr.match(/(\d+(?:\.\d+)?)\s*(kg|g)?/i);
  if (!match) return deliveryOption === 'express' ? 50 : 30;
  let kg = Number.parseFloat(match[1]);
  const unit = (match[2] || 'kg').toLowerCase();
  if (unit === 'g') kg = kg / 1000;
  if (!Number.isFinite(kg) || kg <= 0) return deliveryOption === 'express' ? 50 : 30;
  const extraKg = Math.max(0, Math.ceil(kg - 5));
  const base = 30 + extraKg * 2;
  return deliveryOption === 'express' ? base + 20 : base;
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({limit: '1mb'}));

  // Health endpoint
  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ok: true});
  });

  // Download bundled single-file index.html
  app.get('/api/export-singlefile', (_req: Request, res: Response) => {
    const standalonePath = path.resolve(ROOT_DIR, 'standalone', 'index.html');
    if (!fs.existsSync(standalonePath)) {
      res.status(404).json({detail: 'Standalone index.html bundle has not been generated yet.'});
      return;
    }
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename="index.html"');
    res.sendFile(standalonePath);
  });

  // Public: Pickup Request Booking
  app.post('/api/pickup-requests', (req: Request, res: Response) => {
    const body = (req.body ?? {}) as Record<string, unknown>;
    const sender_name = sanitizeText(body.sender_name, 120);
    const phone = sanitizeText(body.phone, 24);
    const pickup_location = sanitizeText(body.pickup_location, 240);
    const drop_location = sanitizeText(body.drop_location, 240);
    const receiver_name = sanitizeText(body.receiver_name, 120);
    const receiver_phone = sanitizeText(body.receiver_phone, 24);
    const item_category = sanitizeText(body.item_category, 80) || 'Fashion & Garments';
    const parcel_weight = sanitizeText(body.parcel_weight, 40);
    const parcel_dimensions = sanitizeText(body.parcel_dimensions, 60);
    const delivery_option = body.delivery_option === 'express' ? 'express' : 'standard';
    const parcel_details = sanitizeText(body.parcel_details, 300);
    const terms_accepted = body.terms_accepted === true;

    if (!sender_name || !phone || !pickup_location || !drop_location || !parcel_details) {
      res.status(400).json({detail: 'Please complete all required booking fields.'});
      return;
    }
    if (!isValidPhone(phone)) {
      res.status(400).json({detail: 'Enter a valid 10-digit mobile number.'});
      return;
    }
    if (receiver_phone && !isValidPhone(receiver_phone)) {
      res.status(400).json({detail: 'Enter a valid 10-digit receiver mobile number.'});
      return;
    }
    if (!terms_accepted) {
      res.status(400).json({detail: 'Please confirm that your parcel contains no restricted items.'});
      return;
    }

    const store = readStore();
    let trackingId = generateCode('SSC', 6);
    while (store.bookings.some((b) => b.tracking_id === trackingId)) {
      trackingId = generateCode('SSC', 6);
    }

    const nowIso = new Date().toISOString();
    const record: BookingRecord = {
      id: `bk_${crypto.randomUUID().slice(0, 8)}`,
      tracking_id: trackingId,
      sender_name,
      phone,
      pickup_location,
      drop_location,
      receiver_name,
      receiver_phone,
      item_category,
      parcel_weight,
      parcel_dimensions,
      delivery_option,
      parcel_details,
      terms_accepted: true,
      status: 'new',
      fare: estimateFare(parcel_weight, delivery_option),
      status_history: [{status: 'new', at: nowIso, note: 'Pickup request submitted online'}],
      created_at: nowIso,
      updated_at: nowIso,
    };

    store.bookings.unshift(record);
    writeStore(store);

    res.status(201).json({
      id: record.id,
      tracking_id: record.tracking_id,
      status: record.status,
      fare: record.fare,
      created_at: record.created_at,
    });
  });

  // Public: Parcel Tracking Lookup
  app.get('/api/track/:id', (req: Request, res: Response) => {
    const rawId = sanitizeText(req.params.id, 32).toUpperCase();
    if (!rawId || !/^[A-Z0-9-]+$/.test(rawId)) {
      res.status(400).json({detail: 'Invalid tracking ID format.'});
      return;
    }

    const store = readStore();
    const found = store.bookings.find((b) => b.tracking_id.toUpperCase() === rawId);
    if (!found) {
      res.status(404).json({detail: 'No parcel found for this tracking ID.'});
      return;
    }

    res.json({
      tracking_id: found.tracking_id,
      status: found.status,
      pickup_location: found.pickup_location,
      drop_location: found.drop_location,
      item_category: found.item_category,
      parcel_weight: found.parcel_weight,
      delivery_option: found.delivery_option,
      fare: found.fare,
      assigned_rider: found.assigned_rider
        ? {
            name: found.assigned_rider.name,
            phone: found.assigned_rider.phone,
            accepted_at: found.assigned_rider.accepted_at,
          }
        : null,
      created_at: found.created_at,
      updated_at: found.updated_at,
      status_history: found.status_history,
    });
  });

  // Public: Join as Delivery Rider
  app.post('/api/riders', (req: Request, res: Response) => {
    const body = (req.body ?? {}) as Record<string, unknown>;
    const full_name = sanitizeText(body.full_name, 120);
    const phone = sanitizeText(body.phone, 24);
    const area = sanitizeText(body.area, 120);
    const vehicle_type = sanitizeText(body.vehicle_type, 80);
    const license_number = sanitizeText(body.license_number, 60);
    const availability = sanitizeText(body.availability, 80) || 'Full day (6 AM – 10 PM)';

    if (!full_name || !phone || !area || !vehicle_type) {
      res.status(400).json({detail: 'Please fill in your name, phone, preferred zone, and vehicle type.'});
      return;
    }
    if (!isValidPhone(phone)) {
      res.status(400).json({detail: 'Enter a valid 10-digit mobile number.'});
      return;
    }

    const store = readStore();
    const application: RiderApplication = {
      id: `rd_${crypto.randomUUID().slice(0, 8)}`,
      application_id: generateCode('RID', 4),
      full_name,
      phone,
      area,
      vehicle_type,
      license_number,
      availability,
      status: 'pending',
      created_at: new Date().toISOString(),
    };

    store.riders.unshift(application);
    writeStore(store);

    res.status(201).json({
      id: application.id,
      application_id: application.application_id,
      status: application.status,
      created_at: application.created_at,
    });
  });

  // Auth: Status check (determines whether first-run staff claim is needed)
  app.get('/api/auth/status', (_req: Request, res: Response) => {
    const envPass = sanitizeText(process.env.ADMIN_PASSWORD, 200);
    if (envPass) {
      res.json({needsSetup: false});
      return;
    }
    const store = readStore();
    res.json({needsSetup: !store.admin});
  });

  // Auth: First-run one-time admin account setup (locked once claimed or env configured)
  app.post('/api/auth/setup', (req: Request, res: Response) => {
    const envPass = sanitizeText(process.env.ADMIN_PASSWORD, 200);
    if (envPass) {
      res.status(403).json({detail: 'Admin credentials are already managed by environment configuration.'});
      return;
    }

    const store = readStore();
    if (store.admin) {
      res.status(403).json({detail: 'Staff admin account has already been claimed. Please sign in.'});
      return;
    }

    const body = (req.body ?? {}) as Record<string, unknown>;
    const email = sanitizeText(body.email, 160).toLowerCase();
    const password = typeof body.password === 'string' ? body.password : '';

    if (!isValidEmail(email)) {
      res.status(400).json({detail: 'Enter a valid staff email address.'});
      return;
    }
    if (password.length < 8) {
      res.status(400).json({detail: 'Choose a password of at least 8 characters.'});
      return;
    }

    const salt = crypto.randomBytes(16).toString('hex');
    const passwordHash = hashPassword(password, salt);

    store.admin = {
      email,
      salt,
      passwordHash,
      createdAt: new Date().toISOString(),
    };
    writeStore(store);

    const token = signToken(email);
    res.status(201).json({token, email});
  });

  // Auth: Staff login
  app.post('/api/auth/login', (req: Request, res: Response) => {
    const body = (req.body ?? {}) as Record<string, unknown>;
    const email = sanitizeText(body.email, 160).toLowerCase();
    const password = typeof body.password === 'string' ? body.password : '';

    if (!email || !password) {
      res.status(400).json({detail: 'Email and password are required.'});
      return;
    }

    const envPass = process.env.ADMIN_PASSWORD?.trim();
    const envEmail = (process.env.ADMIN_EMAIL?.trim() || 'admin@sspotcourier.in').toLowerCase();

    if (envPass) {
      if (!safeEqualStrings(email, envEmail) || !safeEqualStrings(password, envPass)) {
        res.status(401).json({detail: 'Invalid staff email or password.'});
        return;
      }
      res.json({token: signToken(envEmail), email: envEmail});
      return;
    }

    const store = readStore();
    if (!store.admin) {
      res.status(409).json({detail: 'Staff account has not been set up yet.'});
      return;
    }

    const candidateHash = hashPassword(password, store.admin.salt);
    if (!safeEqualStrings(email, store.admin.email) || !safeEqualHex(candidateHash, store.admin.passwordHash)) {
      res.status(401).json({detail: 'Invalid staff email or password.'});
      return;
    }

    res.json({token: signToken(store.admin.email), email: store.admin.email});
  });

  // Protected Admin: Metrics
  app.get('/api/admin/metrics', requireAdmin, (_req: AuthenticatedRequest, res: Response) => {
    const store = readStore();
    const total_bookings = store.bookings.length;
    const new_bookings = store.bookings.filter((b) => b.status === 'new').length;
    const active_deliveries = store.bookings.filter((b) =>
      ['confirmed', 'picked_up', 'in_transit', 'out_for_delivery'].includes(b.status)
    ).length;
    const deliveredBookings = store.bookings.filter((b) => b.status === 'delivered');
    const delivered = deliveredBookings.length;
    const revenue = deliveredBookings.reduce((sum, b) => sum + (typeof b.fare === 'number' ? b.fare : 0), 0);
    const total_riders = store.riders.length;
    const pending_riders = store.riders.filter((r) => r.status === 'pending').length;

    res.json({
      total_bookings,
      new_bookings,
      active_deliveries,
      delivered,
      revenue,
      total_riders,
      pending_riders,
    });
  });

  // Protected Admin: List Bookings
  app.get('/api/admin/bookings', requireAdmin, (req: AuthenticatedRequest, res: Response) => {
    const statusFilter = sanitizeText(req.query.status, 32);
    const store = readStore();
    let list = store.bookings;
    if (statusFilter && (VALID_STATUSES as readonly string[]).includes(statusFilter)) {
      list = list.filter((b) => b.status === statusFilter);
    }
    res.json(list);
  });

  // Protected Admin: Update Booking
  app.patch('/api/admin/bookings/:id', requireAdmin, (req: AuthenticatedRequest, res: Response) => {
    const bookingId = sanitizeText(req.params.id, 64);
    const body = (req.body ?? {}) as Record<string, unknown>;
    const status = sanitizeText(body.status, 32) as BookingStatus;
    const note = sanitizeText(body.note, 240);
    const rawFare = body.fare;

    if (!(VALID_STATUSES as readonly string[]).includes(status)) {
      res.status(400).json({detail: 'Invalid booking status.'});
      return;
    }

    let fare: number | null = null;
    if (rawFare !== null && rawFare !== undefined && rawFare !== '') {
      const parsedFare = Number(rawFare);
      if (!Number.isFinite(parsedFare) || parsedFare < 0 || parsedFare > 100000) {
        res.status(400).json({detail: 'Fare must be a valid non-negative amount.'});
        return;
      }
      fare = Math.round(parsedFare);
    }

    const store = readStore();
    const index = store.bookings.findIndex((b) => b.id === bookingId);
    if (index === -1) {
      res.status(404).json({detail: 'Booking not found.'});
      return;
    }

    const existing = store.bookings[index];
    const nowIso = new Date().toISOString();
    const shouldAppendHistory = existing.status !== status || Boolean(note);

    const updated: BookingRecord = {
      ...existing,
      status,
      fare,
      updated_at: nowIso,
      status_history: shouldAppendHistory
        ? [...existing.status_history, {status, at: nowIso, ...(note ? {note} : {})}]
        : existing.status_history,
    };

    store.bookings[index] = updated;
    writeStore(store);
    res.json(updated);
  });

  // Protected Admin: List Rider Applications
  app.get('/api/admin/riders', requireAdmin, (_req: AuthenticatedRequest, res: Response) => {
    const store = readStore();
    res.json(store.riders);
  });

  // Protected Admin: Update Rider Application Status
  app.patch('/api/admin/riders/:id', requireAdmin, (req: AuthenticatedRequest, res: Response) => {
    const riderId = sanitizeText(req.params.id, 64);
    const status = sanitizeText((req.body ?? {}).status, 32) as RiderStatus;
    if (!['pending', 'approved', 'rejected'].includes(status)) {
      res.status(400).json({detail: 'Invalid rider status.'});
      return;
    }

    const store = readStore();
    const index = store.riders.findIndex((r) => r.id === riderId);
    if (index === -1) {
      res.status(404).json({detail: 'Rider application not found.'});
      return;
    }

    store.riders[index] = {
      ...store.riders[index],
      status,
    };
    writeStore(store);
    res.json(store.riders[index]);
  });

  // Rider Auth: Sign in with registered mobile number + Rider Application ID (e.g. RID-2048)
  app.post('/api/rider/login', (req: Request, res: Response) => {
    const body = (req.body ?? {}) as Record<string, unknown>;
    const phone = normalizeLast10Digits(sanitizeText(body.phone, 24));
    const applicationId = sanitizeText(body.application_id, 32).toUpperCase();

    if (!phone || phone.length < 10 || !applicationId) {
      res.status(400).json({
        detail: 'దయచేసి 10 అంకెల ఫోన్ నంబర్ మరియు రైడర్ ID నమోదు చేయండి (Enter 10-digit phone and Rider ID).',
      });
      return;
    }

    const store = readStore();
    const rider = store.riders.find(
      (r) =>
        normalizeLast10Digits(r.phone) === phone &&
        r.application_id.toUpperCase() === applicationId
    );

    if (!rider) {
      res.status(401).json({
        detail: 'రైడర్ వివరాలు కనుగొనబడలేదు. ఫోన్ నంబర్ మరియు Rider ID (ఉదా: RID-2048) సరిచూడండి.',
      });
      return;
    }

    if (rider.status === 'pending') {
      res.status(403).json({
        detail: 'మీ రైడర్ అప్లికేషన్ ఇంకా అడ్మిన్ అప్రూవల్ కోసం వేచి ఉంది (Pending approval).',
      });
      return;
    }

    if (rider.status !== 'approved') {
      res.status(403).json({
        detail: 'మీ రైడర్ ఖాతా ప్రస్తుతం యాక్టివ్‌లో లేదు (Account not active).',
      });
      return;
    }

    const token = signRiderToken(rider);
    res.json({
      token,
      rider: {
        id: rider.id,
        application_id: rider.application_id,
        full_name: rider.full_name,
        phone: rider.phone,
        area: rider.area,
        vehicle_type: rider.vehicle_type,
      },
    });
  });

  // Protected Rider: List available incoming orders + rider's accepted orders
  app.get('/api/rider/orders', requireRider, (req: AuthenticatedRequest, res: Response) => {
    const rider = req.rider!;
    const store = readStore();
    const available = store.bookings.filter((b) => b.status === 'new' && !b.assigned_rider);
    const myOrders = store.bookings.filter((b) => b.assigned_rider?.rider_id === rider.riderId);
    res.json({available, myOrders});
  });

  // Protected Rider: Claim/Accept an incoming order atomically
  app.post('/api/rider/orders/:id/accept', requireRider, (req: AuthenticatedRequest, res: Response) => {
    const rider = req.rider!;
    const bookingId = sanitizeText(req.params.id, 64);
    const store = readStore();
    const index = store.bookings.findIndex((b) => b.id === bookingId);

    if (index === -1) {
      res.status(404).json({detail: 'ఆర్డర్ కనుగొనబడలేదు (Booking not found).'});
      return;
    }

    const existing = store.bookings[index];
    if (existing.status !== 'new' || existing.assigned_rider) {
      res.status(409).json({
        detail: 'ఈ ఆర్డర్‌ని ఇప్పటికే మరో రైడర్ తీసుకున్నారు (Order already accepted by another rider).',
      });
      return;
    }

    const nowIso = new Date().toISOString();
    const updated: BookingRecord = {
      ...existing,
      status: 'confirmed',
      assigned_rider: {
        rider_id: rider.riderId,
        application_id: rider.applicationId,
        name: rider.name,
        phone: rider.phone,
        accepted_at: nowIso,
      },
      updated_at: nowIso,
      status_history: [
        ...existing.status_history,
        {
          status: 'confirmed',
          at: nowIso,
          note: `Accepted by rider ${rider.name} (${rider.phone})`,
        },
      ],
    };

    store.bookings[index] = updated;
    writeStore(store);
    res.json(updated);
  });

  // Protected Rider: Update delivery progress of rider's own claimed order
  app.patch('/api/rider/orders/:id/status', requireRider, (req: AuthenticatedRequest, res: Response) => {
    const rider = req.rider!;
    const bookingId = sanitizeText(req.params.id, 64);
    const body = (req.body ?? {}) as Record<string, unknown>;
    const nextStatus = sanitizeText(body.status, 32) as BookingStatus;
    const note = sanitizeText(body.note, 200);

    const allowedNext: BookingStatus[] = ['picked_up', 'in_transit', 'out_for_delivery', 'delivered'];
    if (!allowedNext.includes(nextStatus)) {
      res.status(400).json({detail: 'Invalid delivery status update.'});
      return;
    }

    const store = readStore();
    const index = store.bookings.findIndex((b) => b.id === bookingId);
    if (index === -1) {
      res.status(404).json({detail: 'Booking not found.'});
      return;
    }

    const existing = store.bookings[index];
    if (existing.assigned_rider?.rider_id !== rider.riderId) {
      res.status(403).json({detail: 'ఈ ఆర్డర్ మీకు కేటాయించబడలేదు (Order is not assigned to you).'});
      return;
    }

    const nowIso = new Date().toISOString();
    const updated: BookingRecord = {
      ...existing,
      status: nextStatus,
      updated_at: nowIso,
      status_history: [
        ...existing.status_history,
        {
          status: nextStatus,
          at: nowIso,
          note: note || `Updated by rider ${rider.name}`,
        },
      ],
    };

    store.bookings[index] = updated;
    writeStore(store);
    res.json(updated);
  });

  const httpServer = http.createServer(app);

  if (process.env.NODE_ENV !== 'production') {
    const hmrDisabled = process.env.DISABLE_HMR === 'true';

    if (hmrDisabled) {
      app.get('/@vite/client', (_req: Request, res: Response) => {
        res.type('application/javascript');
        res.setHeader('Cache-Control', 'no-cache');
        res.send(`const sheetsMap = new Map();
const linkSheetsMap = new Map();
if (typeof document !== 'undefined') {
  document.querySelectorAll('style[data-vite-dev-id]').forEach((el) => {
    sheetsMap.set(el.getAttribute('data-vite-dev-id'), el);
  });
  document.querySelectorAll('link[rel="stylesheet"][data-vite-dev-id]').forEach((el) => {
    linkSheetsMap.set(el.getAttribute('data-vite-dev-id'), el);
  });
}
let lastInsertedStyle;
export function updateStyle(id, content) {
  if (linkSheetsMap.has(id)) return;
  let style = sheetsMap.get(id);
  if (!style) {
    style = document.createElement('style');
    style.setAttribute('type', 'text/css');
    style.setAttribute('data-vite-dev-id', id);
    style.textContent = content;
    if (!lastInsertedStyle) {
      document.head.appendChild(style);
      setTimeout(() => { lastInsertedStyle = undefined; }, 0);
    } else {
      lastInsertedStyle.insertAdjacentElement('afterend', style);
    }
    lastInsertedStyle = style;
  } else if (style.textContent !== content) {
    style.textContent = content;
  }
  sheetsMap.set(id, style);
}
export function removeStyle(id) {
  if (linkSheetsMap.has(id)) {
    document.querySelectorAll('link[rel="stylesheet"][data-vite-dev-id="' + CSS.escape(id) + '"]').forEach((el) => el.remove());
    linkSheetsMap.delete(id);
  }
  const style = sheetsMap.get(id);
  if (style) {
    document.head.removeChild(style);
    sheetsMap.delete(id);
  }
}
export function createHotContext() {
  return {
    data: {},
    accept() {},
    acceptExports() {},
    dispose() {},
    prune() {},
    invalidate() {},
    decline() {},
    on() {},
    off() {},
    send() {},
  };
}
export function injectQuery(url, queryToInject) {
  if (url[0] !== '.' && url[0] !== '/') return url;
  const pathname = url.replace(/[?#].*$/, '');
  const parsed = new URL(url, 'http://vite.dev');
  return pathname + '?' + queryToInject + (parsed.search ? '&' + parsed.search.slice(1) : '') + (parsed.hash || '');
}
const BaseHTMLElement = typeof HTMLElement !== 'undefined' ? HTMLElement : Object;
export class ErrorOverlay extends BaseHTMLElement {}
`);
      });
    }

    const {createServer: createViteServer} = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: hmrDisabled ? false : {server: httpServer},
        ws: hmrDisabled ? false : {server: httpServer},
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(ROOT_DIR, 'dist');
    app.use(express.static(distDir));
    app.get('/{*splat}', (_req: Request, res: Response) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`S Spot Courier server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
