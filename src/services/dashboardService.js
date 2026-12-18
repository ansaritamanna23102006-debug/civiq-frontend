import { apiGet } from "@/lib/apiClient";

export function fetchDashboardOverview(options = {}) {
  return apiGet("/dashboard/overview", { ...options, auth: false });
}

export function fetchDashboardSummary(options = {}) {
  return apiGet("/dashboard/summary", { ...options, auth: false });
}

export function fetchDashboardHighlights(options = {}) {
  return apiGet("/dashboard/highlights", { ...options, auth: false });
}

export function fetchDashboardTrends(options = {}) {
  return apiGet("/dashboard/trends", { ...options, auth: false });
}

export function fetchDashboardCategories(options = {}) {
  return apiGet("/dashboard/categories", { ...options, auth: false });
}

export function fetchDashboardRecentUpdates(options = {}) {
  return apiGet("/dashboard/recent-updates", { ...options, auth: false });
}

export function fetchDashboardStates(options = {}) {
  return apiGet("/dashboard/states", { ...options, auth: false });
}

<<<<<<< Updated upstream
export function fetchDashboardMacro(options = {}) {
  return apiGet("/dashboard/macro", { ...options, auth: false });
=======
export function fetchLiveMacro(options = {}) {
  return apiGet("/dashboard/live-macro", { ...options, auth: false });
>>>>>>> Stashed changes
}
