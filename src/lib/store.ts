/**
 * Unified data store for Bhadra Events and Decoration:
 * - Uses Firebase Firestore (real-time `onSnapshot`) when `SITE_CONFIG.firebase` is filled in.
 * - Falls back automatically to `localStorage` with cross-tab sync when Firebase
 *   still contains placeholder values, so the entire app works cleanly out of the box.
 */

import { initializeApp, getApps, type FirebaseApp } from 'firebase/app';
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  getFirestore,
  onSnapshot,
  setDoc,
  type Firestore,
} from 'firebase/firestore';
import { SITE_CONFIG } from '../config/siteConfig';
import type { AdminAccountRecord } from '../types';
import { sha256Hex } from './crypto';
import { toDateKey } from './format';

const LS_BLOCKED_KEY = 'bhadra_blocked_dates_v1';
const LS_ADMINS_KEY = 'bhadra_admin_accounts_v1';
const LS_SESSION_KEY = 'bhadra_admin_session_v1';
const INTERNAL_SYNC_EVENT = 'bhadra:store-sync';

export type StorageMode = 'firebase' | 'local';

function isFirebaseConfigured(): boolean {
  const cfg = SITE_CONFIG.firebase;
  if (!cfg.apiKey || !cfg.projectId || !cfg.appId) return false;
  if (cfg.apiKey.includes('YOUR_') || cfg.projectId.includes('YOUR_') || cfg.appId.includes('YOUR_')) {
    return false;
  }
  return true;
}

let cachedApp: FirebaseApp | null = null;
let cachedDb: Firestore | null = null;
let initAttempted = false;

function getDb(): Firestore | null {
  if (!isFirebaseConfigured()) return null;
  if (cachedDb) return cachedDb;
  if (initAttempted) return null;
  initAttempted = true;
  try {
    cachedApp = getApps().length > 0 ? getApps()[0] : initializeApp(SITE_CONFIG.firebase);
    const dbId = SITE_CONFIG.firebase.firestoreDatabaseId;
    cachedDb =
      dbId && dbId !== '(default)'
        ? getFirestore(cachedApp, dbId)
        : getFirestore(cachedApp);
    return cachedDb;
  } catch {
    return null;
  }
}

export function getStorageMode(): StorageMode {
  return getDb() ? 'firebase' : 'local';
}

/** Seed a few realistic upcoming blocked dates on first local visit so the calendar immediately shows red & green states. */
function buildInitialDemoBlockedDates(): string[] {
  const today = new Date();
  const offsets = [3, 6, 11, 14, 19, 25];
  return offsets.map((days) => {
    const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() + days);
    return toDateKey(d);
  });
}

function readLocalBlockedDates(): string[] {
  try {
    const raw = localStorage.getItem(LS_BLOCKED_KEY);
    if (raw === null) {
      const initial = buildInitialDemoBlockedDates();
      localStorage.setItem(LS_BLOCKED_KEY, JSON.stringify(initial));
      return initial;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

function writeLocalBlockedDates(dates: string[]): void {
  try {
    localStorage.setItem(LS_BLOCKED_KEY, JSON.stringify(Array.from(new Set(dates)).sort()));
    window.dispatchEvent(new CustomEvent(INTERNAL_SYNC_EVENT, { detail: 'blocked' }));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

function readLocalAdmins(): AdminAccountRecord[] {
  try {
    const raw = localStorage.getItem(LS_ADMINS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter(
          (item): item is AdminAccountRecord =>
            item &&
            typeof item.username === 'string' &&
            typeof item.passwordHash === 'string'
        )
      : [];
  } catch {
    return [];
  }
}

function writeLocalAdmins(accounts: AdminAccountRecord[]): void {
  try {
    localStorage.setItem(LS_ADMINS_KEY, JSON.stringify(accounts));
    window.dispatchEvent(new CustomEvent(INTERNAL_SYNC_EVENT, { detail: 'admins' }));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

/** Ensure default admin account (Reddy / 3786, hashed with SHA-256) exists. */
let seedPromise: Promise<void> | null = null;

export function ensureDefaultAdminSeeded(): Promise<void> {
  if (seedPromise) return seedPromise;
  seedPromise = (async () => {
    const db = getDb();
    const defaultUsername = SITE_CONFIG.adminSeed.username.trim();
    const defaultHash = await sha256Hex(SITE_CONFIG.adminSeed.initialPasscode);
    const seedRecord: AdminAccountRecord = {
      username: defaultUsername,
      passwordHash: defaultHash,
      createdAt: new Date().toISOString(),
    };

    if (db) {
      try {
        const snap = await getDocs(collection(db, 'adminAccounts'));
        if (snap.empty) {
          await setDoc(doc(db, 'adminAccounts', defaultUsername.toLowerCase()), seedRecord);
        }
        return;
      } catch {
        // Fall through to local seed on connection/rules error
      }
    }

    const existing = readLocalAdmins();
    if (existing.length === 0) {
      writeLocalAdmins([seedRecord]);
    }
  })();
  return seedPromise;
}

/** Real-time subscription to blocked dates */
export function subscribeBlockedDates(
  onUpdate: (dates: Set<string>, mode: StorageMode) => void
): () => void {
  const db = getDb();
  if (db) {
    try {
      const unsub = onSnapshot(
        collection(db, 'blockedDates'),
        (snap) => {
          const next = new Set<string>();
          snap.forEach((docSnap) => {
            const data = docSnap.data();
            if (data?.blocked !== false) {
              next.add(docSnap.id);
            }
          });
          onUpdate(next, 'firebase');
        },
        () => {
          onUpdate(new Set(readLocalBlockedDates()), 'local');
        }
      );
      return unsub;
    } catch {
      // Fallback below
    }
  }

  onUpdate(new Set(readLocalBlockedDates()), 'local');

  const handleStorage = (e: StorageEvent) => {
    if (e.key === LS_BLOCKED_KEY) {
      onUpdate(new Set(readLocalBlockedDates()), 'local');
    }
  };
  const handleInternal = (e: Event) => {
    const custom = e as CustomEvent<string>;
    if (custom.detail === 'blocked') {
      onUpdate(new Set(readLocalBlockedDates()), 'local');
    }
  };
  window.addEventListener('storage', handleStorage);
  window.addEventListener(INTERNAL_SYNC_EVENT, handleInternal);

  return () => {
    window.removeEventListener('storage', handleStorage);
    window.removeEventListener(INTERNAL_SYNC_EVENT, handleInternal);
  };
}

/** Toggle a date between blocked (red) and available (green) */
export async function toggleBlockedDate(dateKey: string, currentlyBlocked: boolean): Promise<void> {
  const db = getDb();
  if (db) {
    try {
      const ref = doc(db, 'blockedDates', dateKey);
      if (currentlyBlocked) {
        await deleteDoc(ref);
      } else {
        await setDoc(ref, {
          date: dateKey,
          blocked: true,
          updatedAt: new Date().toISOString(),
        });
      }
      return;
    } catch {
      // Fall through to local fallback
    }
  }

  const current = new Set(readLocalBlockedDates());
  if (currentlyBlocked) {
    current.delete(dateKey);
  } else {
    current.add(dateKey);
  }
  writeLocalBlockedDates(Array.from(current));
}

/** Real-time subscription to admin usernames (hashes omitted from UI) */
export function subscribeAdminAccounts(
  onUpdate: (accounts: AdminAccountRecord[]) => void
): () => void {
  const db = getDb();
  if (db) {
    try {
      const unsub = onSnapshot(
        collection(db, 'adminAccounts'),
        (snap) => {
          const list: AdminAccountRecord[] = [];
          snap.forEach((d) => {
            const data = d.data() as Partial<AdminAccountRecord>;
            if (data.username && data.passwordHash) {
              list.push({
                username: data.username,
                passwordHash: data.passwordHash,
                createdAt: data.createdAt ?? '',
              });
            }
          });
          list.sort((a, b) => a.username.localeCompare(b.username));
          onUpdate(list);
        },
        () => {
          onUpdate(readLocalAdmins());
        }
      );
      return unsub;
    } catch {
      // Fallback below
    }
  }

  onUpdate(readLocalAdmins());
  const handleStorage = (e: StorageEvent) => {
    if (e.key === LS_ADMINS_KEY) onUpdate(readLocalAdmins());
  };
  const handleInternal = (e: Event) => {
    const custom = e as CustomEvent<string>;
    if (custom.detail === 'admins') onUpdate(readLocalAdmins());
  };
  window.addEventListener('storage', handleStorage);
  window.addEventListener(INTERNAL_SYNC_EVENT, handleInternal);
  return () => {
    window.removeEventListener('storage', handleStorage);
    window.removeEventListener(INTERNAL_SYNC_EVENT, handleInternal);
  };
}

export async function verifyAdminLogin(
  username: string,
  password: string
): Promise<{ ok: boolean; normalizedUsername?: string; error?: string }> {
  const cleanUser = username.trim();
  const cleanPass = password;
  if (!cleanUser || !cleanPass) {
    return { ok: false, error: 'Please enter both username and password.' };
  }

  await ensureDefaultAdminSeeded();
  const incomingHash = await sha256Hex(cleanPass);

  let accounts: AdminAccountRecord[] = [];
  const db = getDb();
  if (db) {
    try {
      const snap = await getDocs(collection(db, 'adminAccounts'));
      snap.forEach((d) => {
        const data = d.data() as Partial<AdminAccountRecord>;
        if (data.username && data.passwordHash) {
          accounts.push({
            username: data.username,
            passwordHash: data.passwordHash,
            createdAt: data.createdAt ?? '',
          });
        }
      });
    } catch {
      accounts = readLocalAdmins();
    }
  } else {
    accounts = readLocalAdmins();
  }

  const matched = accounts.find(
    (a) => a.username.toLowerCase() === cleanUser.toLowerCase()
  );

  if (!matched || matched.passwordHash !== incomingHash) {
    return { ok: false, error: 'Invalid username or password.' };
  }

  saveAdminSession(matched.username);
  return { ok: true, normalizedUsername: matched.username };
}

export async function createAdminAccount(
  username: string,
  password: string
): Promise<{ ok: boolean; error?: string }> {
  const cleanUser = username.trim();
  const cleanPass = password.trim();

  if (cleanUser.length < 2 || cleanUser.length > 32) {
    return { ok: false, error: 'Username must be 2–32 characters.' };
  }
  if (!/^[a-zA-Z0-9._-]+$/.test(cleanUser)) {
    return { ok: false, error: 'Use only letters, numbers, dots, or underscores.' };
  }
  if (cleanPass.length < 4) {
    return { ok: false, error: 'Password must be at least 4 characters.' };
  }

  const passwordHash = await sha256Hex(cleanPass);
  const record: AdminAccountRecord = {
    username: cleanUser,
    passwordHash,
    createdAt: new Date().toISOString(),
  };

  const db = getDb();
  if (db) {
    try {
      const snap = await getDocs(collection(db, 'adminAccounts'));
      const exists = snap.docs.some((d) => d.id === cleanUser.toLowerCase());
      if (exists) {
        return { ok: false, error: 'That username already exists.' };
      }
      await setDoc(doc(db, 'adminAccounts', cleanUser.toLowerCase()), record);
      return { ok: true };
    } catch {
      // Fallback below
    }
  }

  const existing = readLocalAdmins();
  if (existing.some((a) => a.username.toLowerCase() === cleanUser.toLowerCase())) {
    return { ok: false, error: 'That username already exists.' };
  }
  writeLocalAdmins([...existing, record]);
  return { ok: true };
}

export async function deleteAdminAccount(
  usernameToDelete: string,
  currentSessionUsername: string
): Promise<{ ok: boolean; error?: string }> {
  const target = usernameToDelete.trim().toLowerCase();
  if (!target) {
    return { ok: false, error: 'Invalid account.' };
  }
  if (target === currentSessionUsername.trim().toLowerCase()) {
    return { ok: false, error: 'You cannot remove the account currently signed in.' };
  }

  const db = getDb();
  if (db) {
    try {
      const snap = await getDocs(collection(db, 'adminAccounts'));
      if (snap.size <= 1) {
        return { ok: false, error: 'At least one admin account must remain.' };
      }
      await deleteDoc(doc(db, 'adminAccounts', target));
      return { ok: true };
    } catch {
      // Fallback below
    }
  }

  const existing = readLocalAdmins();
  if (existing.length <= 1) {
    return { ok: false, error: 'At least one admin account must remain.' };
  }
  const filtered = existing.filter((a) => a.username.toLowerCase() !== target);
  if (filtered.length === existing.length) {
    return { ok: false, error: 'Account not found.' };
  }
  writeLocalAdmins(filtered);
  return { ok: true };
}

export function getSavedAdminSession(): string | null {
  try {
    return localStorage.getItem(LS_SESSION_KEY);
  } catch {
    return null;
  }
}

export function saveAdminSession(username: string): void {
  try {
    localStorage.setItem(LS_SESSION_KEY, username);
  } catch {
    // ignore
  }
}

export function clearAdminSession(): void {
  try {
    localStorage.removeItem(LS_SESSION_KEY);
  } catch {
    // ignore
  }
}
