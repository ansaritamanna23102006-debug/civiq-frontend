import { apiGet } from "@/lib/apiClient";

function cleanQuery(params = {}) {
  const out = {};
  if (params.page) out.page = params.page;
  if (params.limit) out.limit = params.limit;
  if (params.category && params.category !== "all") out.category = params.category;
  if (params.tag && String(params.tag).trim()) out.tag = String(params.tag).trim();
  if (params.region && params.region !== "All") out.region = params.region;
  if (params.state && String(params.state).trim()) out.state = String(params.state).trim();
  if (params.featured === true || params.featured === "true") out.featured = "true";
  if (params.fromDate) out.fromDate = params.fromDate;
  if (params.toDate) out.toDate = params.toDate;
  if (params.search && String(params.search).trim()) out.search = String(params.search).trim().slice(0, 100);
  if (params.sortBy) out.sortBy = params.sortBy;
  if (params.sortOrder) out.sortOrder = params.sortOrder;
  return out;
}

export function fetchNewsList(params = {}, options = {}) {
  return apiGet("/news", {
    ...options,
    auth: false,
    query: cleanQuery(params),
  });
}

export function fetchFeaturedNews(params = {}, options = {}) {
  return apiGet("/news/featured", {
    ...options,
    auth: false,
    query: cleanQuery(params),
  });
}

export function fetchNewsCategories(options = {}) {
  return apiGet("/news/categories", { ...options, auth: false });
}

export function fetchNewsBySlug(slug, options = {}) {
  return apiGet(`/news/${encodeURIComponent(String(slug || "").trim())}`, {
    ...options,
    auth: false,
  });
}

export function fetchRelatedNews(slug, options = {}) {
  return apiGet(`/news/${encodeURIComponent(String(slug || "").trim())}/related`, {
    ...options,
    auth: false,
  });
}
