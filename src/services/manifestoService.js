import { apiGet } from "@/lib/apiClient";

export function fetchManifestoLibrary(params = {}, options = {}) {
  const query = {};
  if (params.party && params.party !== "All") query.party = params.party;
  if (params.year && params.year !== "All") query.year = params.year;
  if (params.electionType && params.electionType !== "All") query.electionType = params.electionType;
  if (params.search && String(params.search).trim()) query.search = String(params.search).trim();
  if (params.page) query.page = params.page;
  if (params.limit) query.limit = params.limit;

  return apiGet("/manifestos/library", {
    ...options,
    auth: false,
    query,
  });
}

export function fetchManifestoLibraryDetail(slug, options = {}) {
  return apiGet(`/manifestos/library/${encodeURIComponent(String(slug || "").trim())}`, {
    ...options,
    auth: false,
  });
}
