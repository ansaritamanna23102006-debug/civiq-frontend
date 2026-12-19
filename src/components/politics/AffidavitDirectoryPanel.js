"use client";

import React, { useCallback, useEffect, useState } from "react";
import {
  EmptyState,
  ErrorState,
  LoadingState,
  SourceAttribution,
  SourceBadge,
} from "@/components/DataStates";
import { CloseIcon, SearchIcon, ShieldIcon } from "@/components/Icons";
import { SectionHeading } from "@/components/UI";
import { formatCivicDate } from "@/lib/formatters";
import {
  fetchLokSabhaMpProfile,
  fetchLokSabhaMps,
  fetchMlaProfile,
  fetchMlas,
  formatInrAmount,
} from "@/services/politicsIntegrationService";

const NON_ASSEMBLY_UTS = [
  "Andaman and Nicobar Islands",
  "Chandigarh",
  "Dadra and Nagar Haveli and Daman and Diu",
  "Ladakh",
  "Lakshadweep",
];
const NON_ASSEMBLY_UT_SET = new Set(NON_ASSEMBLY_UTS);

export default function AffidavitDirectoryPanel({ mode = "mp" }) {
  const isMp = mode === "mp";

  const [items, setItems] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, limit: 20, total: 0, totalPages: 0 });
  const [filterOptions, setFilterOptions] = useState({ states: [], parties: [] });
  const [attribution, setAttribution] = useState(null);
  const [meta, setMeta] = useState(null);

  const [stateFilter, setStateFilter] = useState("All");
  const [partyFilter, setPartyFilter] = useState("All");
  const [searchInput, setSearchInput] = useState("");
  const [appliedSearch, setAppliedSearch] = useState("");
  const [page, setPage] = useState(1);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reloadTick, setReloadTick] = useState(0);

  const [selectedProfile, setSelectedProfile] = useState(null);
  const [profileLoading, setProfileLoading] = useState(false);
  const [profileError, setProfileError] = useState(null);

  const loadDirectory = useCallback(
    async (signal) => {
      setLoading(true);
      setError(null);
      try {
        const res = isMp
          ? await fetchLokSabhaMps(
              { page, limit: 20, state: stateFilter, party: partyFilter, search: appliedSearch },
              { signal }
            )
          : await fetchMlas(
              { page, limit: 20, state: stateFilter, party: partyFilter, search: appliedSearch },
              { signal }
            );

        setItems(Array.isArray(res?.items) ? res.items : []);
        setPagination(res?.pagination || { page, limit: 20, total: 0, totalPages: 0 });
        setFilterOptions({
          states: Array.isArray(res?.filters?.states) ? res.filters.states : [],
          parties: Array.isArray(res?.filters?.parties) ? res.filters.parties : [],
        });
        setAttribution(res?.attribution || null);
        setMeta(res?.meta || null);
      } catch (err) {
        if (signal?.aborted || err?.name === "AbortError" || err?.code === "ABORTED") return;
        setError(err);
      } finally {
        if (!signal?.aborted) setLoading(false);
      }
    },
    [isMp, page, stateFilter, partyFilter, appliedSearch]
  );

  useEffect(() => {
    const controller = new AbortController();
    loadDirectory(controller.signal);
    return () => controller.abort();
  }, [loadDirectory, reloadTick]);

  async function openProfile(item) {
    setSelectedProfile(item);
    setProfileLoading(true);
    setProfileError(null);
    try {
      const res = isMp
        ? await fetchLokSabhaMpProfile(item.slug)
        : await fetchMlaProfile(item.slug);
      setSelectedProfile(isMp ? res?.mp || item : res?.mla || item);
    } catch (err) {
      setProfileError(err?.message || "Unable to refresh individual affidavit profile");
    } finally {
      setProfileLoading(false);
    }
  }

  function handleSearchSubmit(e) {
    e.preventDefault();
    setPage(1);
    setAppliedSearch(searchInput.trim());
  }

  function handleReset() {
    setStateFilter("All");
    setPartyFilter("All");
    setSearchInput("");
    setAppliedSearch("");
    setPage(1);
  }

  const hasFilters = stateFilter !== "All" || partyFilter !== "All" || Boolean(appliedSearch);
  const isNonAssemblyUt = !isMp && NON_ASSEMBLY_UT_SET.has(stateFilter);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      <SectionHeading
        kicker={isMp ? "18th Lok Sabha (2024)" : "State Legislative Assemblies"}
        title={isMp ? "2024 Lok Sabha MPs Directory" : "State MLAs Directory"}
        description={
          isMp
            ? "Explore elected 2024 Lok Sabha Members of Parliament by state, constituency, party, education, and declared election affidavit disclosures."
            : "Explore State & UT Members of Legislative Assembly across India by state, constituency, political party, education, and declared election affidavit disclosures."
        }
      />

      {/* Non-Partisan Affidavit Context Disclaimer */}
      <div
        className="civiq-card-cream"
        style={{
          padding: "0.95rem 1.2rem",
          borderLeft: "4px solid var(--civiq-gold)",
          display: "flex",
          alignItems: "flex-start",
          gap: "0.75rem",
        }}
      >
        <span style={{ color: "#8A5D0B", marginTop: 2, flexShrink: 0 }}>
          <ShieldIcon size={18} />
        </span>
        <div style={{ fontSize: "0.84rem", color: "var(--civiq-text-muted)", lineHeight: 1.55 }}>
          <strong style={{ color: "var(--civiq-charcoal)" }}>Affidavit Disclosure Context:</strong>{" "}
          Declared criminal cases originate from self-declared election affidavits and are{" "}
          <strong>not convictions</strong>. All parties and representatives receive identical neutral
          presentation, and unavailable asset fields remain explicitly marked as undisclosed.
        </div>
      </div>

      {/* Stale Cache Notice */}
      {meta?.isStale && (
        <div
          role="status"
          className="civiq-card"
          style={{
            padding: "0.85rem 1.15rem",
            background: "var(--civiq-gold-soft)",
            borderColor: "#ECD39C",
            fontSize: "0.84rem",
            color: "#8A5D0B",
          }}
        >
          Showing cached MyNeta affidavit data retrieved{" "}
          {formatCivicDate(meta.retrievedAt) || meta.retrievedAt} because the upstream provider was
          temporarily unreachable.
        </div>
      )}

      {/* Search & Filters */}
      <div className="civiq-card" style={{ padding: "1.15rem 1.25rem" }}>
        <form
          onSubmit={handleSearchSubmit}
          style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", alignItems: "center" }}
        >
          <div style={{ position: "relative", flex: "1 1 240px" }}>
            <span
              aria-hidden="true"
              style={{
                position: "absolute",
                left: "0.8rem",
                top: "50%",
                transform: "translateY(-50%)",
                color: "var(--civiq-text-muted)",
                display: "inline-flex",
              }}
            >
              <SearchIcon size={15} />
            </span>
            <input
              type="search"
              className="civiq-input"
              aria-label={isMp ? "Search Lok Sabha MPs" : "Search State MLAs"}
              placeholder={
                isMp
                  ? "Search MP name, constituency, or education..."
                  : "Search MLA name, constituency, or education..."
              }
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              style={{ paddingLeft: "2.2rem" }}
            />
          </div>

          <select
            aria-label={isMp ? "Filter MPs by State or UT" : "Filter MLAs by State or UT"}
            className="civiq-select"
            value={stateFilter}
            onChange={(e) => {
              setStateFilter(e.target.value);
              setPage(1);
            }}
            style={{ width: "auto", minWidth: 185 }}
          >
            <option value="All">All States &amp; UTs</option>
            {filterOptions.states.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
            {!isMp && (
              <optgroup label="Union Territories — No Legislative Assembly">
                {NON_ASSEMBLY_UTS.map((ut) => (
                  <option key={ut} value={ut}>
                    {ut} — No Legislative Assembly
                  </option>
                ))}
              </optgroup>
            )}
          </select>

          <select
            aria-label="Filter by political party"
            className="civiq-select"
            value={partyFilter}
            onChange={(e) => {
              setPartyFilter(e.target.value);
              setPage(1);
            }}
            style={{ width: "auto", minWidth: 155 }}
          >
            <option value="All">All Parties</option>
            {filterOptions.parties.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>

          <button type="submit" className="btn-primary btn-sm">
            Search
          </button>

          {hasFilters && (
            <button type="button" className="btn-secondary btn-sm" onClick={handleReset}>
              Reset
            </button>
          )}
        </form>
        {!isMp && (
          <p style={{ marginTop: "0.75rem", marginBottom: 0, fontSize: "0.78rem", color: "var(--civiq-text-muted)" }}>
            <strong style={{ color: "var(--civiq-charcoal)" }}>31 Vidhan Sabha Jurisdictions Covered:</strong>{" "}
            All 28 States &amp; 3 UTs (Delhi, Jammu and Kashmir, Puducherry).{" "}
            <span>
              <strong>No Legislative Assembly:</strong> {NON_ASSEMBLY_UTS.join(", ")}.
            </span>
          </p>
        )}
      </div>

      {/* Results State */}
      {loading ? (
        <LoadingState
          title={isMp ? "Loading 2024 Lok Sabha MPs..." : "Loading State MLAs..."}
          message="Fetching normalized election affidavit disclosures from Perspective Prism backend."
        />
      ) : error ? (
        <ErrorState
          title={isMp ? "Unable to load Lok Sabha MP directory" : "Unable to load State MLA directory"}
          message={error.message}
          details={error.details}
          status={error.status}
          onRetry={() => setReloadTick((t) => t + 1)}
        />
      ) : isNonAssemblyUt ? (
        <EmptyState
          title={`${stateFilter} — No Legislative Assembly`}
          message={`${stateFilter} is a Union Territory without a Legislative Assembly (Vidhan Sabha), so it has no MLA records. Switch to 2024 Lok Sabha MPs for parliamentary representation.`}
          onAction={handleReset}
          actionLabel="View All States & UTs"
        />
      ) : items.length === 0 ? (
        <EmptyState
          title="No matching representatives found"
          message={
            hasFilters
              ? "Try clearing your search or filter selections."
              : "No affidavit records were returned from the provider."
          }
          onAction={hasFilters ? handleReset : undefined}
          actionLabel={hasFilters ? "Clear Filters" : undefined}
        />
      ) : (
        <>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "0.75rem" }}>
            <span className="civiq-badge civiq-badge-navy">
              Showing {items.length} of {pagination.total} records
            </span>
            {attribution && (
              <SourceAttribution
                sourceName={`${attribution.sourceName} (via ${attribution.providerName})`}
                sourceUrl={attribution.sourceUrl}
                note={meta?.retrievedAt ? `Retrieved ${formatCivicDate(meta.retrievedAt)}` : undefined}
              />
            )}
          </div>

          <div className="civiq-table-wrap civiq-table-fit">
            <table className="civiq-table">
              <thead>
                <tr>
                  <th>Representative</th>
                  <th>State / UT</th>
                  <th>Constituency</th>
                  <th>Party</th>
                  <th>Education</th>
                  <th>Declared Criminal Cases</th>
                  <th>Declared Assets (Affidavit)</th>
                  <th>Profile</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <strong style={{ color: "var(--civiq-charcoal)" }}>{item.name}</strong>
                    </td>
                    <td>{item.stateOrUt || "Unavailable"}</td>
                    <td>{item.constituency || "Unavailable"}</td>
                    <td>
                      <span className="civiq-badge civiq-badge-muted">{item.party || "Independent / N/A"}</span>
                    </td>
                    <td style={{ fontSize: "0.86rem" }}>{item.education || "Not specified"}</td>
                    <td>
                      <span
                        className={`civiq-badge ${
                          item.declaredCriminalCases === null
                            ? "civiq-badge-muted"
                            : item.declaredCriminalCases > 0
                              ? "civiq-badge-gold"
                              : "civiq-badge-green"
                        }`}
                      >
                        {item.declaredCriminalCases === null
                          ? "Unavailable"
                          : `${item.declaredCriminalCases} declared`}
                      </span>
                    </td>
                    <td style={{ fontSize: "0.86rem", fontWeight: 600 }}>
                      {formatInrAmount(item.declaredAssetsInr)}
                    </td>
                    <td>
                      <button
                        type="button"
                        className="btn-secondary btn-sm"
                        onClick={() => openProfile(item)}
                      >
                        View Profile
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {pagination.totalPages > 1 && (
            <div
              className="civiq-card-cream"
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "0.75rem",
                padding: "0.95rem 1.25rem",
              }}
            >
              <div style={{ fontSize: "0.86rem", color: "var(--civiq-text-muted)", fontWeight: 600 }}>
                Page {pagination.page} of {pagination.totalPages} ({pagination.total} total)
              </div>
              <div style={{ display: "flex", gap: "0.5rem" }}>
                <button
                  type="button"
                  className="btn-secondary btn-sm"
                  disabled={pagination.page <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                >
                  Previous
                </button>
                <button
                  type="button"
                  className="btn-secondary btn-sm"
                  disabled={pagination.page >= pagination.totalPages}
                  onClick={() => setPage((p) => p + 1)}
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </>
      )}

      {/* Individual Affidavit Profile Modal */}
      {selectedProfile && (
        <div
          className="civiq-modal-backdrop"
          onClick={() => setSelectedProfile(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Representative affidavit profile"
        >
          <div
            className="civiq-modal-box"
            onClick={(e) => e.stopPropagation()}
            style={{ padding: "1.65rem", maxWidth: 560 }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "1rem", marginBottom: "1rem" }}>
              <div>
                <span className="civiq-badge civiq-badge-red" style={{ marginBottom: "0.45rem" }}>
                  {selectedProfile.personType === "MP" ? "2024 Lok Sabha MP" : "State MLA"} &bull;{" "}
                  {selectedProfile.party || "N/A"}
                </span>
                <h3 className="civiq-h3" style={{ fontSize: "1.28rem" }}>
                  {selectedProfile.name}
                </h3>
                <p style={{ fontSize: "0.86rem", color: "var(--civiq-text-muted)" }}>
                  {selectedProfile.constituency || "Unavailable"}
                  {selectedProfile.stateOrUt ? ` • ${selectedProfile.stateOrUt}` : ""}
                </p>
              </div>

              <button
                type="button"
                aria-label="Close profile modal"
                onClick={() => setSelectedProfile(null)}
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: 8,
                  border: "1px solid var(--civiq-border)",
                  background: "var(--civiq-ivory)",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                }}
              >
                <CloseIcon size={16} />
              </button>
            </div>

            {profileLoading ? (
              <LoadingState compact title="Loading profile details..." message="" />
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: "0.95rem" }}>
                {profileError && (
                  <p style={{ fontSize: "0.8rem", color: "#8A5D0B" }}>{profileError}</p>
                )}

                <div className="grid-2" style={{ gap: "0.75rem" }}>
                  <div className="civiq-card-cream" style={{ padding: "0.85rem" }}>
                    <div style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--civiq-text-muted)", textTransform: "uppercase" }}>
                      Education
                    </div>
                    <strong style={{ color: "var(--civiq-charcoal)", fontSize: "0.92rem" }}>
                      {selectedProfile.education || "Not specified"}
                    </strong>
                  </div>

                  <div className="civiq-card-cream" style={{ padding: "0.85rem" }}>
                    <div style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--civiq-text-muted)", textTransform: "uppercase" }}>
                      Declared Criminal Cases
                    </div>
                    <strong style={{ color: "var(--civiq-charcoal)", fontSize: "0.92rem" }}>
                      {selectedProfile.declaredCriminalCases === null
                        ? "Unavailable"
                        : `${selectedProfile.declaredCriminalCases} (self-declared)`}
                    </strong>
                  </div>

                  <div className="civiq-card-cream" style={{ padding: "0.85rem", gridColumn: "1 / -1" }}>
                    <div style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--civiq-text-muted)", textTransform: "uppercase" }}>
                      Declared Assets (Election Affidavit)
                    </div>
                    <strong style={{ color: "var(--civiq-red)", fontSize: "1.02rem" }}>
                      {formatInrAmount(selectedProfile.declaredAssetsInr)}
                    </strong>
                  </div>
                </div>

                <div
                  style={{
                    padding: "0.75rem 0.9rem",
                    borderRadius: 8,
                    background: "var(--civiq-gold-soft)",
                    border: "1px solid #ECD39C",
                    fontSize: "0.8rem",
                    color: "#8A5D0B",
                  }}
                >
                  {selectedProfile.affidavitDisclaimer || "Declared in election affidavit; not a conviction."}
                </div>

                <div style={{ borderTop: "1px solid var(--civiq-border)", paddingTop: "0.75rem", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.75rem", flexWrap: "wrap" }}>
                  <SourceBadge
                    sourceName={`${selectedProfile.sourceName} (${selectedProfile.providerName})`}
                    sourceUrl={selectedProfile.sourceUrl}
                  />
                  <button
                    type="button"
                    className="btn-primary btn-sm"
                    onClick={() => setSelectedProfile(null)}
                  >
                    Close
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
