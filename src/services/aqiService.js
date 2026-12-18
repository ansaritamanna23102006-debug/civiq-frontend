import { apiGet } from "@/lib/apiClient";

export function fetchAqiLocations({ state = "", search = "" } = {}, { signal } = {}) {
  return apiGet("/aqi/locations", {
    auth: false,
    query: { state: state || undefined, search: search || undefined },
    signal,
    timeoutMs: 12000,
  });
}

export function fetchCityAqi({ city, state = "" }, { signal } = {}) {
  return apiGet("/aqi", {
    auth: false,
    query: { city, state: state || undefined },
    signal,
    timeoutMs: 15000,
  });
}

export function compareCitiesAqi(citySpecs = [], { signal } = {}) {
  const encoded = citySpecs
    .map((item) => (item.state ? `${item.city}:${item.state}` : item.city))
    .join(",");
  return apiGet("/aqi/compare", {
    auth: false,
    query: { cities: encoded },
    signal,
    timeoutMs: 18000,
  });
}

export function fetchAqiOverview({ signal } = {}) {
  return apiGet("/aqi/overview", {
    auth: false,
    signal,
    timeoutMs: 15000,
  });
}
