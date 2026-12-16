import { apiGet } from "@/lib/apiClient";

function cleanIndicatorQuery(params = {}) {
  const out = {};
  if (params.page) out.page = params.page;
  if (params.limit) out.limit = params.limit;
  if (params.category && params.category !== "all") out.category = params.category;
  if (params.geographyLevel && params.geographyLevel !== "ALL") out.geographyLevel = params.geographyLevel;
  if (params.dataType && params.dataType !== "ALL") out.dataType = params.dataType;
  if (params.periodType && params.periodType !== "ALL") out.periodType = params.periodType;
  if (params.year) out.year = params.year;
  if (params.state && String(params.state).trim()) out.state = String(params.state).trim();
  if (params.search && String(params.search).trim()) out.search = String(params.search).trim().slice(0, 100);
  if (params.sortBy) out.sortBy = params.sortBy;
  if (params.sortOrder) out.sortOrder = params.sortOrder;
  return out;
}

export function fetchIndicators(params = {}, options = {}) {
  return apiGet("/indicators", {
    ...options,
    auth: false,
    query: cleanIndicatorQuery(params),
  });
}

export function fetchIndicatorCategories(options = {}) {
  return apiGet("/indicators/categories", { ...options, auth: false });
}

export function fetchIndicatorDetail(slug, options = {}) {
  return apiGet(`/indicators/${encodeURIComponent(String(slug || "").trim())}`, {
    ...options,
    auth: false,
  });
}

export function fetchIndicatorHistory(slug, params = {}, options = {}) {
  const query = {};
  if (params.geographyLevel) query.geographyLevel = params.geographyLevel;
  if (params.state) query.state = params.state;
  if (params.periodType) query.periodType = params.periodType;
  if (params.fromYear) query.fromYear = params.fromYear;
  if (params.toYear) query.toYear = params.toYear;

  return apiGet(`/indicators/${encodeURIComponent(String(slug || "").trim())}/history`, {
    ...options,
    auth: false,
    query,
  });
}

export function fetchIndicatorStates(slug, params = {}, options = {}) {
  const query = {};
  if (params.year) query.year = params.year;
  if (params.periodType) query.periodType = params.periodType;

  return apiGet(`/indicators/${encodeURIComponent(String(slug || "").trim())}/states`, {
    ...options,
    auth: false,
    query,
  });
}

export function formatIndicatorValue(value, unit = "") {
  if (value === null || value === undefined || Number.isNaN(Number(value))) {
    return "Unavailable";
  }
  const num = Number(value);
  const formatted = Number.isInteger(num)
    ? num.toLocaleString("en-IN")
    : num.toLocaleString("en-IN", { maximumFractionDigits: 2 });

  if (!unit) return formatted;
  if (unit === "%" || unit === "percent" || unit === "Percent") {
    return `${formatted}%`;
  }
  return `${formatted} ${unit}`;
}

export function formatCivicDate(value) {
  if (!value) return null;
  const parsed = Date.parse(value);
  if (Number.isNaN(parsed)) return null;
  return new Date(parsed).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}
