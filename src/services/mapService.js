import { apiGet } from "@/lib/apiClient";

export function fetchVerifiedMapStates(params = {}, options = {}) {
  const query = {};
  if (params.jurisdictionType) query.jurisdictionType = params.jurisdictionType;
  if (params.search) query.search = params.search;

  return apiGet("/map/verified", {
    ...options,
    auth: false,
    query,
  });
}

export function fetchVerifiedStateDetail(stateCode, options = {}) {
  return apiGet(`/map/verified/${encodeURIComponent(String(stateCode || "").trim())}`, {
    ...options,
    auth: false,
  });
}
