import { apiGet } from "@/lib/apiClient";

export function fetchEconomyOverview(options = {}) {
  return apiGet("/economy/overview", { ...options, auth: false });
}

export function fetchEconomySectors(options = {}) {
  return apiGet("/economy/sectors", { ...options, auth: false });
}

export function fetchEconomyTrends(options = {}) {
  return apiGet("/economy/trends", { ...options, auth: false });
}

export function fetchRulingPartyOverview(options = {}) {
  return apiGet("/politics/ruling-party", { ...options, auth: false });
}

export function fetchMapOverview(options = {}) {
  return apiGet("/map/overview", { ...options, auth: false });
}

export function fetchRankingsSummary(options = {}) {
  return apiGet("/rankings", { ...options, auth: false });
}
