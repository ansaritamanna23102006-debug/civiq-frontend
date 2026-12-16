const TOKEN_KEY = "civiq_access_token";
const USER_KEY = "civiq_auth_user";

function hasWindow() {
  return typeof window !== "undefined";
}

function safeGet(storage, key) {
  try {
    return storage?.getItem(key) ?? null;
  } catch {
    return null;
  }
}

function safeSet(storage, key, value) {
  try {
    storage?.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}

function safeRemove(storage, key) {
  try {
    storage?.removeItem(key);
  } catch {
    // Ignore storage access errors in restricted browser contexts.
  }
}

/**
 * Reads the persisted JWT access token from browser storage.
 * Returns null during SSR or when no token is stored.
 */
export function getAccessToken() {
  if (!hasWindow()) return null;
  return safeGet(window.sessionStorage, TOKEN_KEY) || safeGet(window.localStorage, TOKEN_KEY);
}

/**
 * Persists the JWT access token safely on the client.
 * When remember is false, uses sessionStorage so the token clears on tab close.
 */
export function setAccessToken(token, { remember = true } = {}) {
  if (!hasWindow() || typeof token !== "string" || !token.trim()) return false;
  clearAccessToken();
  const target = remember ? window.localStorage : window.sessionStorage;
  return safeSet(target, TOKEN_KEY, token.trim());
}

/**
 * Removes any persisted JWT access token from both browser storages.
 */
export function clearAccessToken() {
  if (!hasWindow()) return;
  safeRemove(window.localStorage, TOKEN_KEY);
  safeRemove(window.sessionStorage, TOKEN_KEY);
}

/**
 * Reads cached non-sensitive user profile metadata if stored.
 */
export function getStoredUser() {
  if (!hasWindow()) return null;
  const raw = safeGet(window.sessionStorage, USER_KEY) || safeGet(window.localStorage, USER_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

/**
 * Persists non-sensitive user profile metadata (never store passwords).
 */
export function setStoredUser(user, { remember = true } = {}) {
  if (!hasWindow() || !user || typeof user !== "object") return false;
  clearStoredUser();
  const target = remember ? window.localStorage : window.sessionStorage;
  return safeSet(target, USER_KEY, JSON.stringify(user));
}

/**
 * Removes stored user metadata from both browser storages.
 */
export function clearStoredUser() {
  if (!hasWindow()) return;
  safeRemove(window.localStorage, USER_KEY);
  safeRemove(window.sessionStorage, USER_KEY);
}

/**
 * Clears both access token and stored user metadata.
 */
export function clearAuthSession() {
  clearAccessToken();
  clearStoredUser();
}
