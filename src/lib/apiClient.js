import { getAccessToken } from "./authStorage.js";

const DEFAULT_TIMEOUT_MS = 15000;
let unauthorizedHandler = null;

/**
 * Normalized API error thrown by the Perspective Prism frontend API client.
 */
export class ApiClientError extends Error {
  constructor(
    message,
    { status = 0, code = "API_ERROR", details = null, timestamp = null, cause = null } = {}
  ) {
    super(message || "Request failed");
    this.name = "ApiClientError";
    this.status = status;
    this.code = code;
    this.details = details;
    this.timestamp = timestamp;
    if (cause) this.cause = cause;
  }
}

/**
 * Registers a callback invoked when an authenticated request receives HTTP 401.
 */
export function setUnauthorizedHandler(handler) {
  unauthorizedHandler = typeof handler === "function" ? handler : null;
}

/**
 * Resolves the configured API base URL without trailing slashes.
 * Falls back to local development URL only when not running in production.
 */
export function getApiBaseUrl() {
  const configured = process.env.NEXT_PUBLIC_API_BASE_URL?.trim();
  if (configured) {
    const clean = configured.replace(/\/+$/, "");
    try {
      const parsed = new URL(clean);
      if (!parsed.pathname || parsed.pathname === "/") {
        return `${clean}/api/v1`;
      }
    } catch {
      // Keep non-URL/relative base values unchanged
    }
    return clean;
  }
  if (process.env.NODE_ENV !== "production") {
    return "http://localhost:5000/api/v1";
  }
  throw new ApiClientError("NEXT_PUBLIC_API_BASE_URL is not configured", {
    status: 0,
    code: "CONFIG_ERROR",
  });
}

/**
 * Builds a complete API endpoint URL with optional query parameters.
 */
export function buildApiUrl(path = "", query = null) {
  if (typeof path === "string" && /^https?:\/\//i.test(path)) {
    throw new ApiClientError("Absolute URLs are not permitted in apiClient; pass relative API paths", {
      status: 0,
      code: "CONFIG_ERROR",
    });
  }

  const base = getApiBaseUrl();
  const cleanPath = String(path || "").trim();
  const normalizedPath = cleanPath.startsWith("/") ? cleanPath : `/${cleanPath}`;
  const url = `${base}${normalizedPath === "/" ? "" : normalizedPath}`;

  if (!query || typeof query !== "object") {
    return url;
  }

  const search = new URLSearchParams();
  for (const [key, val] of Object.entries(query)) {
    if (val === undefined || val === null || val === "") continue;
    if (Array.isArray(val)) {
      if (val.length > 0) search.set(key, val.join(","));
    } else {
      search.set(key, String(val));
    }
  }
  const qs = search.toString();
  return qs ? `${url}?${qs}` : url;
}

/**
 * Core HTTP request helper matching the Perspective Prism backend API envelope:
 * Success: { success: true, message, data, timestamp }
 * Error:   { success: false, message, details?, timestamp }
 */
export async function apiRequest(
  path,
  {
    method = "GET",
    query = null,
    body = undefined,
    headers = {},
    token = undefined,
    auth = true,
    timeoutMs = DEFAULT_TIMEOUT_MS,
    signal = undefined,
    rawResponse = false,
    skipUnauthorizedHandler = false,
    cache = "no-store",
  } = {}
) {
  const url = buildApiUrl(path, query);
  const reqHeaders = new Headers(headers);
  reqHeaders.set("Accept", "application/json");

  const resolvedToken = token !== undefined ? token : auth ? getAccessToken() : null;
  if (resolvedToken && !reqHeaders.has("Authorization")) {
    reqHeaders.set("Authorization", `Bearer ${resolvedToken}`);
  }

  let payloadBody;
  if (body !== undefined && method.toUpperCase() !== "GET" && method.toUpperCase() !== "HEAD") {
    if (typeof FormData !== "undefined" && body instanceof FormData) {
      payloadBody = body;
    } else if (typeof body === "string") {
      payloadBody = body;
      if (!reqHeaders.has("Content-Type")) reqHeaders.set("Content-Type", "application/json");
    } else {
      payloadBody = JSON.stringify(body);
      if (!reqHeaders.has("Content-Type")) reqHeaders.set("Content-Type", "application/json");
    }
  }

  const controller = new AbortController();
  const timeoutId =
    Number.isFinite(timeoutMs) && timeoutMs > 0
      ? setTimeout(() => controller.abort(new Error("Request timeout")), timeoutMs)
      : null;

  const onExternalAbort = () => controller.abort(signal?.reason);
  if (signal) {
    if (signal.aborted) {
      if (timeoutId) clearTimeout(timeoutId);
      throw new ApiClientError("Request was cancelled", { status: 0, code: "ABORTED" });
    }
    signal.addEventListener("abort", onExternalAbort, { once: true });
  }

  let response;
  try {
    response = await fetch(url, {
      method: method.toUpperCase(),
      headers: reqHeaders,
      body: payloadBody,
      signal: controller.signal,
      cache,
    });
  } catch (err) {
    if (signal?.aborted) {
      throw new ApiClientError("Request was cancelled", {
        status: 0,
        code: "ABORTED",
        cause: err,
      });
    }
    const isTimeout = controller.signal.aborted && err?.message === "Request timeout";
    throw new ApiClientError(
      isTimeout
        ? "The request timed out while contacting the Perspective Prism server."
        : "Unable to connect to the Perspective Prism API server. Please check your network or backend status.",
      {
        status: 0,
        code: isTimeout ? "TIMEOUT" : "NETWORK_ERROR",
        cause: err,
      }
    );
  } finally {
    if (timeoutId) clearTimeout(timeoutId);
    if (signal) signal.removeEventListener("abort", onExternalAbort);
  }

  const text = await response.text();
  let parsed = null;
  if (text) {
    try {
      parsed = JSON.parse(text);
    } catch (err) {
      if (response.ok) {
        throw new ApiClientError("Received an invalid JSON response from the server.", {
          status: response.status,
          code: "PARSE_ERROR",
          cause: err,
        });
      }
    }
  }

  if (!response.ok || parsed?.success === false) {
    if (response.status === 401 && unauthorizedHandler && !skipUnauthorizedHandler && resolvedToken) {
      unauthorizedHandler({ status: response.status, path, payload: parsed });
    }

    const defaultMsg =
      response.status === 429
        ? "Too many requests. Please wait a moment and try again."
        : `Request failed with HTTP ${response.status}`;

    throw new ApiClientError(parsed?.message || defaultMsg, {
      status: response.status,
      code:
        response.status === 401
          ? "UNAUTHORIZED"
          : response.status === 403
            ? "FORBIDDEN"
            : response.status === 404
              ? "NOT_FOUND"
              : response.status === 429
                ? "RATE_LIMITED"
                : "HTTP_ERROR",
      details: parsed?.details || null,
      timestamp: parsed?.timestamp || null,
    });
  }

  if (rawResponse) {
    return parsed;
  }
  return parsed?.data !== undefined ? parsed.data : parsed;
}

export function apiGet(path, options = {}) {
  return apiRequest(path, { ...options, method: "GET" });
}

export function apiPost(path, body, options = {}) {
  return apiRequest(path, { ...options, method: "POST", body });
}

export function apiPatch(path, body, options = {}) {
  return apiRequest(path, { ...options, method: "PATCH", body });
}

export function apiDelete(path, options = {}) {
  return apiRequest(path, { ...options, method: "DELETE" });
}

/**
 * Checks live Perspective Prism backend API and database health via GET /api/v1/health.
 */
export function checkApiHealth(options = {}) {
  return apiGet("/health", { auth: false, ...options });
}
