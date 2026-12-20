/**
 * Versioned localStorage wrapper with safe in-memory fallback
 * so file:// previews continue working even when a browser restricts localStorage.
 */
const STORAGE_PREFIX = 'nova_beauty_v1_';
const memoryFallback = new Map();

export const STORAGE_KEYS = {
  CART: `${STORAGE_PREFIX}cart`,
  WISHLIST: `${STORAGE_PREFIX}wishlist`,
  USER: `${STORAGE_PREFIX}user`,
  ORDERS: `${STORAGE_PREFIX}orders`,
  CAMPAIGN: `${STORAGE_PREFIX}campaign`,
  CAMPAIGN_DISMISSED: `${STORAGE_PREFIX}campaign_dismissed`,
  USED_COUPONS: `${STORAGE_PREFIX}used_coupons`,
  PRODUCTS_OVERRIDE: `${STORAGE_PREFIX}products_override`,
  REVIEWS: `${STORAGE_PREFIX}reviews`,
};

function canUseLocalStorage() {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return false;
    const probeKey = `${STORAGE_PREFIX}__probe__`;
    window.localStorage.setItem(probeKey, '1');
    window.localStorage.removeItem(probeKey);
    return true;
  } catch {
    return false;
  }
}

const hasLocalStorage = canUseLocalStorage();

export function isPersistentStorageAvailable() {
  return hasLocalStorage;
}

export function readStorage(key, fallback) {
  if (hasLocalStorage) {
    try {
      const raw = window.localStorage.getItem(key);
      if (raw === null) return fallback;
      return JSON.parse(raw);
    } catch {
      // Fall through to in-memory cache
    }
  }
  return memoryFallback.has(key) ? memoryFallback.get(key) : fallback;
}

export function writeStorage(key, value) {
  memoryFallback.set(key, value);
  if (hasLocalStorage) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  }
  return true;
}

export function removeStorage(key) {
  memoryFallback.delete(key);
  if (hasLocalStorage) {
    try {
      window.localStorage.removeItem(key);
      return true;
    } catch {
      return false;
    }
  }
  return true;
}

export function clearAllDemoStorage() {
  Object.values(STORAGE_KEYS).forEach((key) => {
    memoryFallback.delete(key);
    if (hasLocalStorage) {
      try {
        window.localStorage.removeItem(key);
      } catch {
        // Ignore restricted storage errors
      }
    }
  });
  return true;
}
