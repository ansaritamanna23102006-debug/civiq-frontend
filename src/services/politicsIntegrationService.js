import { apiGet } from "@/lib/apiClient";

function stripEmpty(obj = {}) {
  const out = {};
  for (const [k, v] of Object.entries(obj)) {
    if (v === undefined || v === null) continue;
    const str = String(v).trim();
    if (!str || str === "All") continue;
    out[k] = str;
  }
  return out;
}

export function fetchLokSabhaMps(params = {}, options = {}) {
  return apiGet("/politics/lok-sabha/mps", {
    ...options,
    auth: false,
    query: stripEmpty({
      state: params.state,
      party: params.party,
      search: params.search,
      page: params.page,
      limit: params.limit,
    }),
  });
}

export function fetchLokSabhaMpProfile(slug, options = {}) {
  return apiGet(`/politics/lok-sabha/mps/${encodeURIComponent(String(slug || "").trim())}`, {
    ...options,
    auth: false,
  });
}

export function fetchMaharashtraMlas(params = {}, options = {}) {
  return apiGet("/politics/maharashtra/mlas", {
    ...options,
    auth: false,
    query: stripEmpty({
      party: params.party,
      search: params.search,
      page: params.page,
      limit: params.limit,
    }),
  });
}

export function fetchMaharashtraMlaProfile(slug, options = {}) {
  return apiGet(`/politics/maharashtra/mlas/${encodeURIComponent(String(slug || "").trim())}`, {
    ...options,
    auth: false,
  });
}

export function fetchMpladsMps(params = {}, options = {}) {
  return apiGet("/politics/mplads/mps", {
    ...options,
    auth: false,
    query: stripEmpty({
      state: params.state,
      house: params.house,
      session: params.session,
      search: params.search,
      sort: params.sort,
      limit: params.limit,
      offset: params.offset,
    }),
  });
}

export function fetchMpladsWorks(params = {}, options = {}) {
  return apiGet("/politics/mplads/works", {
    ...options,
    auth: false,
    query: stripEmpty({
      status: params.status,
      state: params.state,
      category: params.category,
      mp_name: params.mp_name,
      search: params.search,
      limit: params.limit,
      offset: params.offset,
    }),
  });
}

export function formatInrAmount(value, unavailableLabel = "Not disclosed / Unavailable") {
  if (value === null || value === undefined || value === "" || Number.isNaN(Number(value))) {
    return unavailableLabel;
  }
  const num = Number(value);
  if (Math.abs(num) >= 1e7) {
    return `₹${(num / 1e7).toLocaleString("en-IN", { maximumFractionDigits: 2 })} Cr`;
  }
  if (Math.abs(num) >= 1e5) {
    return `₹${(num / 1e5).toLocaleString("en-IN", { maximumFractionDigits: 2 })} Lakh`;
  }
  return `₹${num.toLocaleString("en-IN", { maximumFractionDigits: 0 })}`;
}

export function formatPct(value) {
  if (value === null || value === undefined || Number.isNaN(Number(value))) {
    return "Unavailable";
  }
  return `${Number(value).toFixed(1)}%`;
}
