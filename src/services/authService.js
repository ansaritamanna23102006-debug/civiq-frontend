import { apiGet, apiPatch, apiPost } from "../lib/apiClient.js";

/**
 * Registers a regular USER account via POST /api/v1/auth/register.
 * Never accepts or sends a client-specified role.
 */
export function registerAccount({ fullName, email, password, confirmPassword }) {
  return apiPost(
    "/auth/register",
    {
      fullName: fullName.trim(),
      email: email.trim().toLowerCase(),
      password,
      confirmPassword,
    },
    { auth: false, skipUnauthorizedHandler: true }
  );
}

/**
 * Authenticates via POST /api/v1/auth/login.
 * Returns { accessToken, tokenType, expiresIn, user }.
 */
export function loginAccount({ email, password }) {
  return apiPost(
    "/auth/login",
    {
      email: email.trim().toLowerCase(),
      password,
    },
    { auth: false, skipUnauthorizedHandler: true }
  );
}

/**
 * Fetches currently authenticated user via GET /api/v1/auth/me.
 * Returns { user }.
 */
export function fetchAuthSessionUser() {
  return apiGet("/auth/me");
}

/**
 * Revokes current JWT via POST /api/v1/auth/logout.
 */
export function logoutAccount() {
  return apiPost("/auth/logout", {}, { skipUnauthorizedHandler: true });
}

/**
 * Fetches full safe profile via GET /api/v1/users/me.
 */
export function fetchMyProfile() {
  return apiGet("/users/me");
}

/**
 * Updates allowed profile fields via PATCH /api/v1/users/me.
 */
export function updateMyProfile({ fullName }) {
  return apiPatch("/users/me", { fullName: fullName.trim() });
}

/**
 * Saves or clears Constitution Book reading bookmark via PATCH /api/v1/users/me/bookmark.
 */
export function saveConstitutionBookmark(payload) {
  return apiPatch("/users/me/bookmark", payload || {});
}

/**
 * Changes password via PATCH /api/v1/users/me/password.
 * Note: backend revokes the active JWT upon success.
 */
export function changeMyPassword({ currentPassword, newPassword, confirmNewPassword }) {
  return apiPatch("/users/me/password", {
    currentPassword,
    newPassword,
    confirmNewPassword,
  });
}
