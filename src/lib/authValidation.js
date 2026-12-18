export const MIN_PASSWORD_LENGTH = 8;
export const MAX_PASSWORD_BYTES = 72;
export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const utf8Encoder = new TextEncoder();

export function getUtf8ByteLength(value) {
  if (typeof value !== "string") return 0;
  return utf8Encoder.encode(value).length;
}

export function validateFullName(fullName) {
  const trimmed = typeof fullName === "string" ? fullName.trim() : "";
  if (trimmed.length < 2) return "Full name must be at least 2 characters.";
  if (trimmed.length > 100) return "Full name must not exceed 100 characters.";
  return null;
}

export function validateEmail(email) {
  const trimmed = typeof email === "string" ? email.trim() : "";
  if (!EMAIL_REGEX.test(trimmed)) return "Please enter a valid email address.";
  return null;
}

export function validatePassword(password, label = "Password") {
  if (typeof password !== "string" || password.length === 0) {
    return `${label} is required.`;
  }
  if (password.length < MIN_PASSWORD_LENGTH) {
    return `${label} must be at least ${MIN_PASSWORD_LENGTH} characters.`;
  }
  if (getUtf8ByteLength(password) > MAX_PASSWORD_BYTES) {
    return `${label} must not exceed ${MAX_PASSWORD_BYTES} UTF-8 bytes.`;
  }
  return null;
}

export function sanitizeNextPath(candidate, fallback = "/dashboard") {
  if (typeof candidate !== "string") return fallback;
  const trimmed = candidate.trim();
  if (!trimmed.startsWith("/") || trimmed.startsWith("//")) return fallback;
  if (trimmed.startsWith("/login") || trimmed.startsWith("/register") || trimmed.startsWith("/signup")) {
    return fallback;
  }
  return trimmed;
}
