/**
 * Storage Service
 * Manages localStorage persistence with namespacing, versioning, and error resilience.
 */

const STORAGE_PREFIX = 'ptit_dating_v1_';
const DATA_VERSION = '1.1.0';

export const STORAGE_KEYS = {
  VERSION: `${STORAGE_PREFIX}version`,
  USERS: `${STORAGE_PREFIX}users`,
  SWIPES: `${STORAGE_PREFIX}swipes`,
  MATCHES: `${STORAGE_PREFIX}matches`,
  CONVERSATIONS: `${STORAGE_PREFIX}conversations`,
  MESSAGES: `${STORAGE_PREFIX}messages`,
  SETTINGS: `${STORAGE_PREFIX}settings`,
  DEMO_USER_ID: `ptit_dating_demo_user_id`,
};

export const storageService = {
  /**
   * Safe getItem with JSON parsing and fallback
   */
  getItem(key, fallback = null) {
    try {
      const raw = localStorage.getItem(key);
      if (raw === null || raw === undefined) {
        return fallback;
      }
      return JSON.parse(raw);
    } catch (err) {
      console.error(`[storageService] Error parsing item for key: ${key}`, err);
      return fallback;
    }
  },

  /**
   * Safe setItem with JSON serialization
   * Returns true on success, false on failure (e.g. QuotaExceededError)
   */
  setItem(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (err) {
      console.error(`[storageService] Error saving item for key: ${key}`, err);
      return false;
    }
  },

  /**
   * Remove single key
   */
  removeItem(key) {
    try {
      localStorage.removeItem(key);
    } catch (err) {
      console.error(`[storageService] Error removing key: ${key}`, err);
    }
  },

  /**
   * Check if current stored data matches expected version
   */
  isCurrentVersion() {
    const version = this.getItem(STORAGE_KEYS.VERSION);
    return version === DATA_VERSION;
  },

  /**
   * Set version tag
   */
  setVersion() {
    this.setItem(STORAGE_KEYS.VERSION, DATA_VERSION);
  },

  /**
   * Clear all application-specific keys without disturbing unrelated keys
   */
  clearAppStorage() {
    try {
      const keysToRemove = [];
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && (key.startsWith(STORAGE_PREFIX) || key === STORAGE_KEYS.DEMO_USER_ID)) {
          keysToRemove.push(key);
        }
      }
      keysToRemove.forEach((key) => localStorage.removeItem(key));
    } catch (err) {
      console.error('[storageService] Error clearing app storage', err);
    }
  },
};
