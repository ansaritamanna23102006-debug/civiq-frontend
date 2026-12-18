"use client";

import React, { useCallback, useEffect, useState } from "react";
import {
  EmptyState,
  ErrorState,
  LoadingState,
  SourceBadge,
} from "@/components/DataStates";
import { SearchIcon } from "@/components/Icons";
import { SectionHeading, StatCard } from "@/components/UI";
import { formatCivicDate } from "@/lib/formatters";
import {
  fetchMpladsMps,
  fetchMpladsWorks,
  formatInrAmount,
  formatPct,
} from "@/services/politicsIntegrationService";

const WORK_STATUSES = [
  { id: "completed", label: "Completed" },
  { id: "sanctioned", label: "Sanctioned" },
  { id: "recommended", label: "Recommended" },
];

const SORT_OPTIONS = [
  { id: "utilization_desc", label: "Highest Utilization %" },
  { id: "expenditure_desc", label: "Highest Expenditure" },
  { id: "works_desc", label: "Most Works" },
];

export default function MpladsTrackerPanel() {
  // Section A: MP Fund Utilization
  const [mpItems, setMpItems] = useState([]);
  const [mpPag, setMpPag] = useState({ total: 0, limit: 15, offset: 0, count: 0, hasMore: false });
  const [mpSummary, setMpSummary] = useState(null);
  const [mpAttribution, setMpAttribution] = useState(null);
  const [mpMeta, setMpMeta] = useState(null);

  const [mpState, setMpState] = useState("Maharashtra");
  const [mpHouse, setMpHouse] = useState("All");
  const [mpSession, setMpSession] = useState("18");
  const [mpSort, setMpSort] = useState("utilization_desc");
  const [mpSearchInput, setMpSearchInput] = useState("");
  const [mpSearch, setMpSearch] = useState("");
  const [mpOffset, setMpOffset] = useState(0);
  const [mpLoading, setMpLoading] = useState(true);
  const [mpError, setMpError] = useState(null);
  const [mpRetry, setMpRetry] = useState(0);

  // Section B: Development Works Explorer
  const [workItems, setWorkItems] = useState([]);
  const [workPag, setWorkPag] = useState({ total: 0, limit: 15, offset: 0, count: 0, hasMore: false });
  const [workAttribution, setWorkAttribution] = useState(null);
  const [workMeta, setWorkMeta] = useState(null);

  const [workStatus, setWorkStatus] = useState("completed");
  const [workState, setWorkState] = useState("");
  const [workCategory, setWorkCategory] = useState("");
  const [workMpName, setWorkMpName] = useState("");
  const [workSearchInput, setWorkSearchInput] = useState("");
  const [workSearch, setWorkSearch] = useState("");
  const [workOffset, setWorkOffset] = useState(0);
  const [workLoading, setWorkLoading] = useState(true);
  const [workError, setWorkError] = useState(null);
  const [workRetry, setWorkRetry] = useState(0);

  const loadMpSummary = useCallback(
    async (signal) => {
      setMpLoading(true);
      setMpError(null);
      try {
        const res = await fetchMpladsMps(
          {
            state: mpState,
            house: mpHouse,
            session: mpSession,
            sort: mpSort,
            search: mpSearch,
            limit: 15,
            offset: mpOffset,
          },
          { signal }
        );
        setMpItems(Array.isArray(res?.items) ? res.items : []);
        setMpPag(res?.pagination || { total: 0, limit: 15, offset: mpOffset, count: 0, hasMore: false });
        setMpSummary(res?.pageSummary || null);
        setMpAttribution(res?.attribution || null);
        setMpMeta(res?.meta || null);
      } catch (err) {
        if (signal?.aborted || err?.name === "AbortError" || err?.code === "ABORTED") return;
        setMpError(err);
      } finally {
        if (!signal?.aborted) setMpLoading(false);
      }
    },
    [mpState, mpHouse, mpSession, mpSort, mpSearch, mpOffset]
  );

  const loadWorks = useCallback(
    async (signal) => {
      setWorkLoading(true);
      setWorkError(null);
      try {
        const res = await fetchMpladsWorks(
          {
            status: workStatus,
            state: workState,
            category: workCategory,
            mp_name: workMpName,
            search: workSearch,
            limit: 15,
            offset: workOffset,
          },
          { signal }
        );
        setWorkItems(Array.isArray(res?.items) ? res.items : []);
        setWorkPag(res?.pagination || { total: 0, limit: 15, offset: workOffset, count: 0, hasMore: false });
        setWorkAttribution(res?.attribution || null);
        setWorkMeta(res?.meta || null);
      } catch (err) {
        if (signal?.aborted || err?.name === "AbortError" || err?.code === "ABORTED") return;
        setWorkError(err);
      } finally {
        if (!signal?.aborted) setWorkLoading(false);
      }
    },
    [workStatus, workState, workCategory, workMpName, workSearch, workOffset]
  );

  useEffect(() => {
    const c = new AbortController();
    loadMpSummary(c.signal);
    return () => c.abort();
  }, [loadMpSummary, mpRetry]);

  useEffect(() => {
    const c = new AbortController();
    loadWorks(c.signal);
    return () => c.abort();
  }, [loadWorks, workRetry]);

  const activeAttribution = mpAttribution || workAttribution || {
    source: "India Elections",
    url: "https://indiaelections.org",
    license: "CC-BY-4.0",
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "2.5rem" }}>
      {/* Mandatory CC BY 4.0 Attribution & Scope Note */}
      <div
        className="civiq-card-cream"
        style={{
          padding: "1rem 1.25rem",
          borderLeft: "4px solid var(--civiq-red)",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "0.85rem",
        }}
      >
        <div style={{ fontSize: "0.85rem", color: "var(--civiq-text-muted)", maxWidth: 740, lineHeight: 1.55 }}>
          <strong style={{ color: "var(--civiq-charcoal)" }}>
            Public Development Funds (MPLADS — Distinct from Personal Assets):
          </strong>{" "}
          Data provided by{" "}
          <a
            href={activeAttribution.url || "https://indiaelections.org"}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "var(--civiq-red)", fontWeight: 700, textDecoration: "underline" }}
          >
            India Elections (indiaelections.org)
          </a>{" "}
          under <strong>{activeAttribution.license || "CC-BY-4.0"}</strong>. Page sums reflect only
          currently returned records, not national totals.
        </div>
        <SourceBadge
          sourceName={`India Elections (${activeAttribution.license || "CC-BY-4.0"})`}
          sourceUrl={activeAttribution.url || "https://indiaelections.org"}
        />
      </div>

      {/* Section A: MP Fund Utilization */}
      <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
        <SectionHeading
          kicker="Section A • MP Constituency Funds"
          title="MP Fund Utilization"
          description="Inspect allocated MPLADS amounts, expenditure, utilization percentage, pending works, and unspent balances."
        />

        {mpMeta?.isStale && (
          <div className="civiq-card" style={{ padding: "0.8rem 1rem", background: "var(--civiq-gold-soft)", borderColor: "#ECD39C", fontSize: "0.84rem", color: "#8A5D0B" }}>
            Serving cached MPLADS MP utilization records retrieved {formatCivicDate(mpMeta.retrievedAt) || mpMeta.retrievedAt}.
          </div>
        )}

        {/* MP Filters */}
        <div className="civiq-card" style={{ padding: "1.1rem 1.25rem" }}>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setMpOffset(0);
              setMpSearch(mpSearchInput.trim());
            }}
            style={{ display: "flex", flexWrap: "wrap", gap: "0.65rem", alignItems: "center" }}
          >
            <div style={{ position: "relative", flex: "1 1 210px" }}>
              <span style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", color: "var(--civiq-text-muted)" }}>
                <SearchIcon size={15} />
              </span>
              <input
                type="search"
                className="civiq-input"
                aria-label="Search MPLADS MPs"
                placeholder="Search MP name or constituency..."
                value={mpSearchInput}
                onChange={(e) => setMpSearchInput(e.target.value)}
                style={{ paddingLeft: "2.15rem" }}
              />
            </div>

            <input
              type="text"
              className="civiq-input"
              aria-label="Filter MPLADS MPs by state"
              placeholder="State (e.g. Maharashtra)"
              value={mpState}
              onChange={(e) => {
                setMpState(e.target.value);
                setMpOffset(0);
              }}
              style={{ width: 170 }}
            />

            <select
              aria-label="Filter by house"
              className="civiq-select"
              value={mpHouse}
              onChange={(e) => {
                setMpHouse(e.target.value);
                setMpOffset(0);
              }}
              style={{ width: "auto", minWidth: 135 }}
            >
              <option value="All">All Houses</option>
              <option value="Lok Sabha">Lok Sabha</option>
              <option value="Rajya Sabha">Rajya Sabha</option>
            </select>

            <select
              aria-label="Filter by session"
              className="civiq-select"
              value={mpSession}
              onChange={(e) => {
                setMpSession(e.target.value);
                setMpOffset(0);
              }}
              style={{ width: "auto", minWidth: 130 }}
            >
              <option value="All">All Sessions</option>
              <option value="18">18th Term</option>
              <option value="17">17th Term</option>
            </select>

            <select
              aria-label="Sort MPLADS MPs"
              className="civiq-select"
              value={mpSort}
              onChange={(e) => {
                setMpSort(e.target.value);
                setMpOffset(0);
              }}
              style={{ width: "auto", minWidth: 175 }}
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {opt.label}
                </option>
              ))}
            </select>

            <button type="submit" className="btn-primary btn-sm">
              Apply
            </button>
          </form>
        </div>

        {/* Page-level summary metrics */}
        {!mpLoading && !mpError && mpSummary && (
          <div className="grid-3">
            <StatCard
              icon={<SearchIcon size={18} />}
              value={`${mpPag.count} / ${mpPag.total}`}
              label="Returned MPs on Current Page"
              meta={mpState || "Filtered"}
              tone="navy"
            />
            <StatCard
              icon={<SearchIcon size={18} />}
              value={formatInrAmount(mpSummary.pageAllocatedAmountSum, "Unavailable")}
              label="Allocated Sum (Current Page Only)"
              meta="Page Subset"
              tone="gold"
            />
            <StatCard
              icon={<SearchIcon size={18} />}
              value={formatInrAmount(mpSummary.pageTotalExpenditureSum, "Unavailable")}
              label="Expenditure Sum (Current Page Only)"
              meta="Page Subset"
              tone="red"
            />
          </div>
        )}

        {mpLoading ? (
          <LoadingState
            title="Loading MPLADS MP utilization..."
            message="Fetching MPLADS fund allocations and expenditure from India Elections API."
          />
        ) : mpError ? (
          <ErrorState
            title="Unable to load MPLADS MP utilization"
            message={mpError.message}
            details={mpError.details}
            status={mpError.status}
            onRetry={() => setMpRetry((r) => r + 1)}
          />
        ) : mpItems.length === 0 ? (
          <EmptyState
            title="No MPLADS MP records match these filters"
            message="Try adjusting the state, house, session, or search query."
            onAction={() => {
              setMpState("");
              setMpHouse("All");
              setMpSession("All");
              setMpSearchInput("");
              setMpSearch("");
              setMpOffset(0);
            }}
            actionLabel="Reset MP Filters"
          />
        ) : (
          <>
            <div className="civiq-table-wrap civiq-table-fit">
              <table className="civiq-table">
                <thead>
                  <tr>
                    <th>MP Name</th>
                    <th>State / Constituency</th>
                    <th>House</th>
                    <th>Allocated</th>
                    <th>Expenditure</th>
                    <th>Utilization %</th>
                    <th>Works (Comp / Rec / Pend)</th>
                    <th>Unspent</th>
                    <th>Record</th>
                  </tr>
                </thead>
                <tbody>
                  {mpItems.map((mp) => (
                    <tr key={mp.id}>
                      <td><strong style={{ color: "var(--civiq-charcoal)" }}>{mp.mpName}</strong></td>
                      <td>
                        <div style={{ fontWeight: 600 }}>{mp.constituency || "Unavailable"}</div>
                        <div style={{ fontSize: "0.75rem", color: "var(--civiq-text-muted)" }}>{mp.state || "Unavailable"}</div>
                      </td>
                      <td style={{ fontSize: "0.84rem" }}>
                        {mp.house || "—"}{mp.session ? ` (#${mp.session})` : ""}
                      </td>
                      <td style={{ fontWeight: 600 }}>{formatInrAmount(mp.allocatedAmount, "Unavailable")}</td>
                      <td style={{ fontWeight: 600 }}>{formatInrAmount(mp.totalExpenditure, "Unavailable")}</td>
                      <td>
                        <span className="civiq-badge civiq-badge-red">
                          {formatPct(mp.utilizationPercentage)}
                        </span>
                      </td>
                      <td style={{ fontSize: "0.84rem" }}>
                        {mp.completedWorksCount ?? "—"} / {mp.recommendedWorksCount ?? "—"} / {mp.pendingWorks ?? "—"}
                      </td>
                      <td>{formatInrAmount(mp.unspentAmount, "Unavailable")}</td>
                      <td>
                        <SourceBadge sourceName="Source" sourceUrl={mp.pageUrl} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="civiq-card-cream" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.75rem", padding: "0.9rem 1.2rem" }}>
              <span style={{ fontSize: "0.84rem", color: "var(--civiq-text-muted)", fontWeight: 600 }}>
                Showing {mpPag.offset + 1}–{mpPag.offset + mpItems.length} of {mpPag.total}
              </span>
              <div style={{ display: "flex", gap: "0.5rem" }}>
                <button
                  type="button"
                  aria-label="Previous MP utilization page"
                  className="btn-secondary btn-sm"
                  disabled={mpOffset <= 0}
                  onClick={() => setMpOffset((o) => Math.max(0, o - 15))}
                >
                  Previous
                </button>
                <button
                  type="button"
                  aria-label="Next MP utilization page"
                  className="btn-secondary btn-sm"
                  disabled={!mpPag.hasMore}
                  onClick={() => setMpOffset((o) => o + 15)}
                >
                  Next
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Section B: Development Works Explorer */}
      <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
        <SectionHeading
          kicker="Section B • Project-Level Records"
          title="MPLADS Development Works Explorer"
          description="Browse individual completed, sanctioned, and recommended MPLADS projects with disbursed amounts and official links."
        />

        {workMeta?.isStale && (
          <div className="civiq-card" style={{ padding: "0.8rem 1rem", background: "var(--civiq-gold-soft)", borderColor: "#ECD39C", fontSize: "0.84rem", color: "#8A5D0B" }}>
            Serving cached MPLADS works retrieved {formatCivicDate(workMeta.retrievedAt) || workMeta.retrievedAt}.
          </div>
        )}

        <div className="civiq-card" style={{ padding: "1.1rem 1.25rem", display: "flex", flexDirection: "column", gap: "0.85rem" }}>
          <div className="pill-tabs" role="tablist" aria-label="Work status filter">
            {WORK_STATUSES.map((st) => (
              <button
                key={st.id}
                type="button"
                role="tab"
                aria-selected={workStatus === st.id}
                className={`pill-tab ${workStatus === st.id ? "pill-tab-active" : ""}`}
                onClick={() => {
                  setWorkStatus(st.id);
                  setWorkOffset(0);
                }}
              >
                {st.label}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              setWorkOffset(0);
              setWorkSearch(workSearchInput.trim());
            }}
            style={{ display: "flex", flexWrap: "wrap", gap: "0.65rem", alignItems: "center" }}
          >
            <input
              type="search"
              className="civiq-input"
              aria-label="Search MPLADS works"
              placeholder="Search work description..."
              value={workSearchInput}
              onChange={(e) => setWorkSearchInput(e.target.value)}
              style={{ flex: "1 1 200px" }}
            />
            <input
              type="text"
              className="civiq-input"
              aria-label="Filter works by state"
              placeholder="State (e.g. Kerala)"
              value={workState}
              onChange={(e) => {
                setWorkState(e.target.value);
                setWorkOffset(0);
              }}
              style={{ width: 155 }}
            />
            <input
              type="text"
              className="civiq-input"
              aria-label="Filter works by category"
              placeholder="Category (e.g. Roads)"
              value={workCategory}
              onChange={(e) => {
                setWorkCategory(e.target.value);
                setWorkOffset(0);
              }}
              style={{ width: 165 }}
            />
            <input
              type="text"
              className="civiq-input"
              aria-label="Filter works by MP name"
              placeholder="MP Name"
              value={workMpName}
              onChange={(e) => {
                setWorkMpName(e.target.value);
                setWorkOffset(0);
              }}
              style={{ width: 170 }}
            />
            <button type="submit" className="btn-primary btn-sm">
              Search Works
            </button>
          </form>
        </div>

        {workLoading ? (
          <LoadingState
            title="Loading MPLADS development works..."
            message="Querying official project disbursements from India Elections API."
          />
        ) : workError ? (
          <ErrorState
            title="Unable to load MPLADS works"
            message={workError.message}
            details={workError.details}
            status={workError.status}
            onRetry={() => setWorkRetry((r) => r + 1)}
          />
        ) : workItems.length === 0 ? (
          <EmptyState
            title="No development works match your filters"
            message="Try switching work status or clearing state, category, and MP filters."
            onAction={() => {
              setWorkState("");
              setWorkCategory("");
              setWorkMpName("");
              setWorkSearchInput("");
              setWorkSearch("");
              setWorkOffset(0);
            }}
            actionLabel="Reset Work Filters"
          />
        ) : (
          <>
            <div className="civiq-table-wrap civiq-table-fit">
              <table className="civiq-table">
                <thead>
                  <tr>
                    <th>Work Description</th>
                    <th>Category</th>
                    <th>State / Constituency</th>
                    <th>MP Name</th>
                    <th>Status</th>
                    <th>Amount Disbursed</th>
                    <th>Completed</th>
                    <th>Link</th>
                  </tr>
                </thead>
                <tbody>
                  {workItems.map((w) => (
                    <tr key={w.id}>
                      <td style={{ maxWidth: 290 }}>
                        <strong style={{ color: "var(--civiq-charcoal)", fontSize: "0.86rem" }}>
                          {w.workDescription || "No description"}
                        </strong>
                        {w.workId && (
                          <div style={{ fontSize: "0.72rem", color: "var(--civiq-text-muted)" }}>{w.workId}</div>
                        )}
                      </td>
                      <td>
                        <span className="civiq-badge civiq-badge-muted">{w.workCategory || "General"}</span>
                      </td>
                      <td>
                        <div style={{ fontWeight: 600 }}>{w.constituency || "—"}</div>
                        <div style={{ fontSize: "0.74rem", color: "var(--civiq-text-muted)" }}>{w.state || "—"}</div>
                      </td>
                      <td style={{ fontSize: "0.84rem", fontWeight: 600 }}>{w.mpName || "—"}</td>
                      <td>
                        <span className="civiq-badge civiq-badge-gold">{w.workStatus || workStatus}</span>
                      </td>
                      <td style={{ fontWeight: 700, color: "var(--civiq-red)" }}>
                        {formatInrAmount(w.amountDisbursed, "Unavailable")}
                      </td>
                      <td style={{ fontSize: "0.82rem", color: "var(--civiq-text-muted)" }}>
                        {formatCivicDate(w.completedDate) || w.completedDate || "—"}
                      </td>
                      <td>
                        <SourceBadge sourceName="Source" sourceUrl={w.pageUrl} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="civiq-card-cream" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.75rem", padding: "0.9rem 1.2rem" }}>
              <span style={{ fontSize: "0.84rem", color: "var(--civiq-text-muted)", fontWeight: 600 }}>
                Showing {workPag.offset + 1}–{workPag.offset + workItems.length} of {workPag.total} works ({workStatus})
              </span>
              <div style={{ display: "flex", gap: "0.5rem" }}>
                <button
                  type="button"
                  aria-label="Previous works page"
                  className="btn-secondary btn-sm"
                  disabled={workOffset <= 0}
                  onClick={() => setWorkOffset((o) => Math.max(0, o - 15))}
                >
                  Previous
                </button>
                <button
                  type="button"
                  aria-label="Next works page"
                  className="btn-secondary btn-sm"
                  disabled={!workPag.hasMore}
                  onClick={() => setWorkOffset((o) => o + 15)}
                >
                  Next
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
