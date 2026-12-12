import { doc, getDoc, setDoc, onSnapshot, disableNetwork } from "firebase/firestore";
import { db } from "./firebase";

const cache = new Map<string, string>();
const receivedSnapshots = new Set<string>();
const pendingSyncTimers = new Map<string, ReturnType<typeof setTimeout>>();

const QUOTA_STORAGE_KEY = "nu_firestore_quota_exhausted_until";
const LEGACY_QUOTA_KEY = "nu_firestore_quota_exhausted";
const SYNC_DEBOUNCE_MS = 3000;
const WRITE_TIMEOUT_MS = 6500;
const MAX_FIRESTORE_DOC_BYTES = 700000;
const MAX_INLINE_DATA_URI_LEN = 4000;

let quotaExhaustedInMemory = false;
let networkDisabled = false;

/**
 * Computes the timestamp (ms) of the next Firestore daily quota reset
 * (midnight America/Los_Angeles -> conservatively 08:05 UTC).
 */
function getNextQuotaResetTimestamp(): number {
  const now = new Date();
  const nextReset = new Date(
    Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate(), 8, 5, 0, 0)
  );
  if (nextReset.getTime() <= now.getTime()) {
    nextReset.setUTCDate(nextReset.getUTCDate() + 1);
  }
  return nextReset.getTime();
}

export function isQuotaError(error: any): boolean {
  if (!error) return false;
  const code = String(error?.code || "").toLowerCase();
  const msg = String(error?.message || error || "").toLowerCase();
  return (
    code === "resource-exhausted" ||
    msg.includes("resource-exhausted") ||
    msg.includes("quota limit exceeded") ||
    msg.includes("quota exceeded") ||
    msg.includes("free daily write units")
  );
}

export function isFirestoreQuotaExhausted(): boolean {
  if (quotaExhaustedInMemory) return true;
  try {
    if (typeof window === "undefined") return false;
    // Migrate legacy key if present
    const legacy = localStorage.getItem(LEGACY_QUOTA_KEY);
    if (legacy) {
      localStorage.removeItem(LEGACY_QUOTA_KEY);
      const legacyTs = parseInt(legacy, 10);
      if (!isNaN(legacyTs) && Date.now() - legacyTs < 24 * 60 * 60 * 1000) {
        localStorage.setItem(QUOTA_STORAGE_KEY, String(getNextQuotaResetTimestamp()));
      }
    }

    const raw = localStorage.getItem(QUOTA_STORAGE_KEY);
    if (!raw) return false;
    const untilTs = parseInt(raw, 10);
    if (isNaN(untilTs)) return false;
    if (Date.now() < untilTs) {
      quotaExhaustedInMemory = true;
      return true;
    } else {
      localStorage.removeItem(QUOTA_STORAGE_KEY);
      return false;
    }
  } catch (e) {
    return quotaExhaustedInMemory;
  }
}

export function setFirestoreQuotaExhausted() {
  quotaExhaustedInMemory = true;
  // Cancel any queued debounced writes immediately
  pendingSyncTimers.forEach((timer) => clearTimeout(timer));
  pendingSyncTimers.clear();

  try {
    if (typeof window !== "undefined") {
      localStorage.setItem(QUOTA_STORAGE_KEY, String(getNextQuotaResetTimestamp()));
    }
  } catch (e) {}

  if (!networkDisabled) {
    networkDisabled = true;
    // Immediately close WatchStream & WriteStream to stop SDK retry/backoff loops
    disableNetwork(db).catch(() => {});
  }
}

export function handleFirestoreError(error: any): boolean {
  if (isQuotaError(error)) {
    setFirestoreQuotaExhausted();
    return true;
  }
  return false;
}

// Immediately switch to offline mode on startup if daily quota is known to be exhausted
if (typeof window !== "undefined" && isFirestoreQuotaExhausted()) {
  networkDisabled = true;
  disableNetwork(db).catch(() => {});
}

/**
 * Strips heavy inline base64 data:image strings (> 4KB) before writing to Firestore.
 * Firestore bills 1 write unit per 1 KiB of max(oldDoc, newDoc); storing base64 photos
 * burns thousands of write units per save. Full photos remain persisted in localStorage,
 * the Express server store (/api/results), and Google Sheets.
 */
function stripHeavyBlobsForFirestore(value: any): any {
  if (typeof value === "string") {
    if (value.startsWith("data:image/") && value.length > MAX_INLINE_DATA_URI_LEN) {
      return "";
    }
    return value;
  }
  if (Array.isArray(value)) {
    return value.map((item) => stripHeavyBlobsForFirestore(item));
  }
  if (value && typeof value === "object") {
    const out: Record<string, any> = {};
    for (const key of Object.keys(value)) {
      const v = value[key];
      if (v !== undefined) {
        out[key] = stripHeavyBlobsForFirestore(v);
      }
    }
    return out;
  }
  return value;
}

/**
 * Marks a document payload as already synced so subsequent effects don't re-write it.
 */
export function markFirebaseCacheSynced(collectionName: string, docId: string, data: any) {
  try {
    const cacheKey = `${collectionName}_${docId}`;
    const lightweight = stripHeavyBlobsForFirestore(data);
    cache.set(cacheKey, JSON.stringify(lightweight));
  } catch (e) {}
}

/**
 * Wraps a Firestore write promise with a timeout so if the SDK enters a write-stream
 * backoff loop due to quota exhaustion, we immediately cut the network and return cleanly.
 */
export async function executeSafeFirestoreWrite(writePromise: Promise<any>): Promise<boolean> {
  if (isFirestoreQuotaExhausted()) {
    return false;
  }
  let timedOut = false;
  const timeoutPromise = new Promise<void>((_, reject) => {
    setTimeout(() => {
      timedOut = true;
      reject(new Error("FIRESTORE_WRITE_TIMEOUT"));
    }, WRITE_TIMEOUT_MS);
  });

  try {
    await Promise.race([writePromise, timeoutPromise]);
    return true;
  } catch (error: any) {
    if (isQuotaError(error)) {
      setFirestoreQuotaExhausted();
      console.warn("[Firebase] Daily write quota reached. Switched to local/server storage mode.");
      return false;
    }
    if (timedOut || error?.message === "FIRESTORE_WRITE_TIMEOUT") {
      // Firestore WriteStream is likely stalled in backoff (e.g., quota exhausted); halt retries
      setFirestoreQuotaExhausted();
      console.warn("[Firebase] Write timed out (likely quota backoff). Switched to local/server storage mode.");
      return false;
    }
    console.error("[Firebase] Write error:", error);
    return false;
  }
}

async function flushSyncToFirebase(collectionName: string, docId: string, lightweightData: any, dataString: string) {
  const cacheKey = `${collectionName}_${docId}`;

  if (isFirestoreQuotaExhausted()) {
    cache.set(cacheKey, dataString);
    return;
  }

  if (cache.get(cacheKey) === dataString) {
    return;
  }

  // Never blast multi-chunk giant payloads that consume hundreds/thousands of write units
  if (dataString.length > MAX_FIRESTORE_DOC_BYTES) {
    cache.set(cacheKey, dataString);
    console.warn(`[Firebase] Skipped oversized write for ${collectionName}/${docId} (${Math.round(dataString.length / 1024)} KB) to protect daily quota.`);
    return;
  }

  // Optimistically record in cache before awaiting so duplicate calls don't re-fire
  cache.set(cacheKey, dataString);

  await executeSafeFirestoreWrite(
    setDoc(
      doc(db, collectionName, docId),
      { data: lightweightData, isChunked: false, isStringChunked: false, _lastModified: Date.now() },
      { merge: true }
    )
  );
}

export async function syncToFirebase(collectionName: string, docId: string, data: any) {
  const cacheKey = `${collectionName}_${docId}`;

  let lightweightData: any;
  let dataString: string;
  try {
    lightweightData = stripHeavyBlobsForFirestore(data);
    dataString = JSON.stringify(lightweightData);
  } catch (e) {
    return;
  }

  if (cache.get(cacheKey) === dataString) {
    return;
  }

  // When quota is exhausted, operate seamlessly using local storage, Express server store & Google Sheets
  if (isFirestoreQuotaExhausted()) {
    cache.set(cacheKey, dataString);
    return;
  }

  // Coalesce rapid/duplicate/keystroke writes with a trailing debounce per document
  const existingTimer = pendingSyncTimers.get(cacheKey);
  if (existingTimer) {
    clearTimeout(existingTimer);
  }

  const timer = setTimeout(() => {
    pendingSyncTimers.delete(cacheKey);
    flushSyncToFirebase(collectionName, docId, lightweightData, dataString);
  }, SYNC_DEBOUNCE_MS);

  pendingSyncTimers.set(cacheKey, timer);
}

export function subscribeToFirebase(
  collectionName: string,
  docId: string,
  callback: (data: any, fromCache: boolean, dataChanged: boolean, lastMod?: number) => void
) {
  if (isFirestoreQuotaExhausted()) {
    return () => {};
  }

  return onSnapshot(
    doc(db, collectionName, docId),
    { includeMetadataChanges: true },
    (docSnap) => {
      if (isFirestoreQuotaExhausted()) return;
      const cacheKey = `${collectionName}_${docId}`;
      const isFromCache = docSnap.metadata.fromCache;
      receivedSnapshots.add(cacheKey);

      if (docSnap.exists()) {
        const docData = docSnap.data();
        let data = docData.data;
        const lastMod = docData._lastModified || 0;
        const isChunked = docData.isChunked;
        const isStringChunked = docData.isStringChunked;

        try {
          const localModString = localStorage.getItem(`nu_${docId}_lastModified`);
          if (localModString && parseInt(localModString, 10) > lastMod) {
            return;
          }
        } catch (e) {}

        const processData = async () => {
          if (isChunked) {
            const numChunks = docData.numChunks || 0;
            let allData: any[] = [];
            for (let i = 0; i < numChunks; i++) {
              if (isFirestoreQuotaExhausted()) return;
              try {
                const chunkSnap = await getDoc(doc(db, collectionName, `${docId}_chunk_${i}`));
                if (chunkSnap.exists() && chunkSnap.data().data) {
                  allData = allData.concat(chunkSnap.data().data);
                }
              } catch (e: any) {
                if (handleFirestoreError(e)) return;
                console.warn(`[Firebase] Could not fetch chunk ${i} for ${docId}`);
              }
            }
            data = allData;
          } else if (isStringChunked) {
            const numChunks = docData.numChunks || 0;
            let fullString = "";
            for (let i = 0; i < numChunks; i++) {
              if (isFirestoreQuotaExhausted()) return;
              try {
                const chunkSnap = await getDoc(doc(db, collectionName, `${docId}_string_chunk_${i}`));
                if (chunkSnap.exists() && chunkSnap.data().chunkStr) {
                  fullString += chunkSnap.data().chunkStr;
                }
              } catch (e: any) {
                if (handleFirestoreError(e)) return;
                console.warn(`[Firebase] Could not fetch string chunk ${i} for ${docId}`);
              }
            }
            try {
              if (fullString) {
                data = JSON.parse(fullString);
              }
            } catch (e) {
              console.error(`[Firebase] Could not parse string chunk for ${docId}`);
            }
          } else if (!data) {
            callback(null, isFromCache, true);
            return;
          }

          const lightweight = stripHeavyBlobsForFirestore(data);
          const dataString = JSON.stringify(lightweight);
          const dataChanged = cache.get(cacheKey) !== dataString;

          if (dataChanged) {
            cache.set(cacheKey, dataString);
          }

          callback(data, isFromCache, dataChanged, lastMod);
        };

        processData();
      } else {
        callback(null, isFromCache, true);
      }
    },
    (error: any) => {
      if (handleFirestoreError(error)) {
        console.warn(`[Firebase] Quota exceeded on subscription. Operating with local cache for ${collectionName}/${docId}.`);
      } else {
        console.error(`Error subscribing to Firebase ${collectionName}/${docId}:`, error);
      }
    }
  );
}
