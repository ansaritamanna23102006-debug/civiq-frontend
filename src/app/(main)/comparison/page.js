"use client";

import React, { useEffect, useMemo, useState } from "react";
import { ChartCard, PageHeader, SectionHeading } from "@/components/UI";
import { VerticalBarChart } from "@/components/Charts";
import { ErrorState, LoadingState } from "@/components/DataStates";
import { SearchIcon } from "@/components/Icons";
import { CURRENT_GOVERNMENT, POLITICAL_PARTIES } from "@/data/politicsData";
import { STATES_DATA } from "@/data/statesData";
import { fetchRulingPartyOverview } from "@/services/economyService";
import {
  fetchLokSabhaMps,
  fetchMlas,
  formatInrAmount,
} from "@/services/politicsIntegrationService";

function getInitials(name) {
  const parts = String(name || "IN").trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "IN";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

const HONORIFICS = /\b(shri|smt|sushri|kumari|dr|prof|adv)\b\.?/g;
function normalizeName(name) {
  return String(name || "")
    .toLowerCase()
    .replace(HONORIFICS, " ")
    .replace(/[^a-z ]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function formatCases(value) {
  if (value === null || value === undefined) return "Not disclosed";
  return `${value} declared case${value === 1 ? "" : "s"}`;
}

// PM / CM / Minister rosters carry no affidavit data: look the person up among 2024 MPs and MLAs by exact name
function useDeclaredCases(name, enabled) {
  const [result, setResult] = useState({ name: null, text: "" });
  useEffect(() => {
    if (!enabled || !name) return undefined;
    const controller = new AbortController();
    const search = normalizeName(name);
    const opts = { signal: controller.signal };
    Promise.all([
      fetchLokSabhaMps({ search, limit: 10 }, opts).catch(() => null),
      fetchMlas({ search, limit: 10 }, opts).catch(() => null),
    ]).then(([mps, mlas]) => {
      if (controller.signal.aborted) return;
      const pool = [...(mps?.items || []), ...(mlas?.items || [])];
      const match = pool.find((r) => normalizeName(r.name) === search);
      setResult({
        name,
        text: match
          ? `${formatCases(match.declaredCriminalCases)} (${match.personType === "MLA" ? "MLA" : "2024 Lok Sabha"} affidavit)`
          : "No current MP/MLA affidavit on record",
      });
    });
    return () => controller.abort();
  }, [name, enabled]);
  return result.name === name ? result.text : "Checking affidavits…";
}

const ROLE_SCOPES = [
  { id: "PM", label: "PM vs PM", desc: "Compare any two Prime Ministers of India" },
  { id: "CM", label: "CM vs CM", desc: "Compare sitting State / UT Chief Ministers" },
  { id: "MINISTER", label: "Minister vs Minister", desc: "Compare Union Council of Ministers (67 members)" },
  { id: "MP", label: "MP vs MP", desc: "Compare any two 2024 Lok Sabha MPs (543 total)" },
  { id: "MLA", label: "MLA vs MLA", desc: "Compare State Legislative Assembly MLAs (4,078 total)" },
];

export default function ComparisonPage() {
  const [mode, setMode] = useState("parties"); // "parties" | "politicians"
  const [roleScope, setRoleScope] = useState("PM");

  // Parties state
  const [partyAId, setPartyAId] = useState(POLITICAL_PARTIES[0].id);
  const [partyBId, setPartyBId] = useState(POLITICAL_PARTIES[1]?.id || POLITICAL_PARTIES[0].id);

  // PM vs PM list
  const pmList = useMemo(() => {
    const current = {
      id: "pm-narendra-modi",
      name: CURRENT_GOVERNMENT.primeMinister.name,
      initials: getInitials(CURRENT_GOVERNMENT.primeMinister.name),
      office: "Prime Minister of India (Incumbent)",
      party: CURRENT_GOVERNMENT.primeMinister.party,
      term: CURRENT_GOVERNMENT.primeMinister.termStart,
      constituencyOrState: CURRENT_GOVERNMENT.primeMinister.constituency,
      notes: CURRENT_GOVERNMENT.primeMinister.background,
    };
    const previous = (CURRENT_GOVERNMENT.previousPMs || []).map((pm, idx) => ({
      id: `pm-prev-${idx}-${pm.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
      name: pm.name,
      initials: getInitials(pm.name),
      office: "Former Prime Minister of India",
      party: pm.party,
      term: pm.term,
      constituencyOrState: "Union of India",
      notes: `Served as Prime Minister of India (${pm.term}) representing ${pm.party}.`,
    }));
    return [current, ...previous];
  }, []);

  // CM vs CM list (strictly States/UTs with Legislative Assemblies & sitting CM)
  const cmList = useMemo(() => {
    return STATES_DATA.filter(
      (s) => Number(s.assemblySeats) > 0 && s.cm && !String(s.cm).toLowerCase().includes("ut admin")
    ).map((s) => ({
      id: `cm-${s.id.toLowerCase()}`,
      name: s.cm,
      initials: getInitials(s.cm),
      office: `Chief Minister of ${s.name}`,
      stateName: s.name,
      capital: s.capital,
      party: s.party,
      assemblySeats: s.assemblySeats,
      lokSabhaSeats: s.lokSabhaSeats,
      literacy: s.literacy,
      gdpLakhCr: s.gdpLakhCr,
      governor: s.governor,
    }));
  }, []);

  // Live Ministers, MPs, MLAs
  const [ministers, setMinisters] = useState([]);
  const [minLoading, setMinLoading] = useState(false);

  const [mpListA, setMpListA] = useState([]);
  const [mpListB, setMpListB] = useState([]);
  const [mpTotal, setMpTotal] = useState(543);
  const [mpLoading, setMpLoading] = useState(false);
  const [mpError, setMpError] = useState(null);

  const [mlaStates, setMlaStates] = useState([]);
  const [mlaStateA, setMlaStateA] = useState("");
  const [mlaStateB, setMlaStateB] = useState("");
  const [mlaListA, setMlaListA] = useState([]);
  const [mlaListB, setMlaListB] = useState([]);
  const [mlaTotal, setMlaTotal] = useState(4078);
  const [mlaLoading, setMlaLoading] = useState(false);
  const [mlaError, setMlaError] = useState(null);

  // Per-slot selections & searches
  const [searchA, setSearchA] = useState("");
  const [searchB, setSearchB] = useState("");
  const [selectedAId, setSelectedAId] = useState("");
  const [selectedBId, setSelectedBId] = useState("");

  // Load Union Council of Ministers when needed
  useEffect(() => {
    if (mode !== "politicians" || roleScope !== "MINISTER" || ministers.length > 0) return;
    let active = true;
    setMinLoading(true);
    fetchRulingPartyOverview()
      .then((res) => {
        if (!active) return;
        const rows = Array.isArray(res?.ministers) ? res.ministers : [];
        const formatted = rows.map((m, idx) => ({
          id: `min-${m.serialNo || idx}`,
          name: m.name,
          initials: getInitials(m.name),
          office: m.categoryLabel || m.category || "Union Minister",
          party: res?.party?.abbreviation || "BJP / NDA",
          portfolios: Array.isArray(m.portfolios) ? m.portfolios : [],
          serialNo: m.serialNo,
        }));
        setMinisters(formatted);
        if (formatted.length >= 2) {
          setSelectedAId(formatted[0].id);
          setSelectedBId(formatted[1].id);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (active) setMinLoading(false);
      });
    return () => {
      active = false;
    };
  }, [mode, roleScope, ministers.length]);

  // Load MPs (Slot A search)
  useEffect(() => {
    if (mode !== "politicians" || roleScope !== "MP") return;
    const ctrl = new AbortController();
    setMpLoading(true);
    setMpError(null);
    const timer = setTimeout(() => {
      fetchLokSabhaMps({ search: searchA, limit: 30 }, { signal: ctrl.signal })
        .then((res) => {
          const rows = Array.isArray(res?.items) ? res.items : Array.isArray(res?.mps) ? res.mps : [];
          setMpListA(rows);
          if (res?.pagination?.total) setMpTotal(res.pagination.total);
          if (rows.length > 0 && !rows.some((r) => r.slug === selectedAId)) {
            setSelectedAId(rows[0].slug);
          }
        })
        .catch((err) => {
          if (ctrl.signal.aborted || err?.name === "AbortError") return;
          setMpError(err?.message || "Failed to load Lok Sabha MPs");
        })
        .finally(() => {
          if (!ctrl.signal.aborted) setMpLoading(false);
        });
    }, searchA ? 250 : 0);
    return () => {
      clearTimeout(timer);
      ctrl.abort();
    };
  }, [mode, roleScope, searchA]);

  // Load MPs (Slot B search)
  useEffect(() => {
    if (mode !== "politicians" || roleScope !== "MP") return;
    const ctrl = new AbortController();
    const timer = setTimeout(() => {
      fetchLokSabhaMps({ search: searchB, limit: 30 }, { signal: ctrl.signal })
        .then((res) => {
          const rows = Array.isArray(res?.items) ? res.items : Array.isArray(res?.mps) ? res.mps : [];
          setMpListB(rows);
          if (rows.length > 0 && !rows.some((r) => r.slug === selectedBId)) {
            setSelectedBId(rows[1]?.slug || rows[0].slug);
          }
        })
        .catch(() => {});
    }, searchB ? 250 : 0);
    return () => {
      clearTimeout(timer);
      ctrl.abort();
    };
  }, [mode, roleScope, searchB]);

  // Load MLAs (Slot A search)
  useEffect(() => {
    if (mode !== "politicians" || roleScope !== "MLA") return;
    const ctrl = new AbortController();
    setMlaLoading(true);
    setMlaError(null);
    const timer = setTimeout(() => {
      fetchMlas({ state: mlaStateA, search: searchA, limit: 30 }, { signal: ctrl.signal })
        .then((res) => {
          const rows = Array.isArray(res?.items) ? res.items : Array.isArray(res?.mlas) ? res.mlas : [];
          setMlaListA(rows);
          if (Array.isArray(res?.filters?.states)) setMlaStates(res.filters.states);
          if (res?.pagination?.total && !mlaStateA && !searchA) setMlaTotal(res.pagination.total);
          if (rows.length > 0 && !rows.some((r) => r.slug === selectedAId)) {
            setSelectedAId(rows[0].slug);
          }
        })
        .catch((err) => {
          if (ctrl.signal.aborted || err?.name === "AbortError") return;
          setMlaError(err?.message || "Failed to load MLAs");
        })
        .finally(() => {
          if (!ctrl.signal.aborted) setMlaLoading(false);
        });
    }, searchA ? 250 : 0);
    return () => {
      clearTimeout(timer);
      ctrl.abort();
    };
  }, [mode, roleScope, mlaStateA, searchA]);

  // Load MLAs (Slot B search)
  useEffect(() => {
    if (mode !== "politicians" || roleScope !== "MLA") return;
    const ctrl = new AbortController();
    const timer = setTimeout(() => {
      fetchMlas({ state: mlaStateB, search: searchB, limit: 30 }, { signal: ctrl.signal })
        .then((res) => {
          const rows = Array.isArray(res?.items) ? res.items : Array.isArray(res?.mlas) ? res.mlas : [];
          setMlaListB(rows);
          if (rows.length > 0 && !rows.some((r) => r.slug === selectedBId)) {
            setSelectedBId(rows[1]?.slug || rows[0].slug);
          }
        })
        .catch(() => {});
    }, searchB ? 250 : 0);
    return () => {
      clearTimeout(timer);
      ctrl.abort();
    };
  }, [mode, roleScope, mlaStateB, searchB]);

  // Reset slot selections cleanly whenever switching same-role category
  const switchRoleScope = (nextRole) => {
    setRoleScope(nextRole);
    setSearchA("");
    setSearchB("");
    if (nextRole === "PM") {
      setSelectedAId(pmList[0]?.id || "");
      setSelectedBId(pmList[13]?.id || pmList[1]?.id || "");
    } else if (nextRole === "CM") {
      setSelectedAId(cmList[0]?.id || "");
      setSelectedBId(cmList[1]?.id || "");
    } else if (nextRole === "MINISTER" && ministers.length >= 2) {
      setSelectedAId(ministers[0].id);
      setSelectedBId(ministers[1].id);
    } else {
      setSelectedAId("");
      setSelectedBId("");
    }
  };

  useEffect(() => {
    if (!selectedAId && pmList.length > 0 && roleScope === "PM") {
      setSelectedAId(pmList[0].id);
      setSelectedBId(pmList[13]?.id || pmList[1]?.id || "");
    }
  }, [pmList, roleScope, selectedAId]);
  const partyA = useMemo(
    () => POLITICAL_PARTIES.find((p) => p.id === partyAId) || POLITICAL_PARTIES[0],
    [partyAId]
  );
  const partyB = useMemo(
    () => POLITICAL_PARTIES.find((p) => p.id === partyBId) || POLITICAL_PARTIES[1],
    [partyBId]
  );


  const partySeatChartData = [
    { label: "Lok Sabha Seats", a: partyA.lokSabhaSeats, b: partyB.lokSabhaSeats },
    { label: "Rajya Sabha Seats", a: partyA.rajyaSabhaSeats, b: partyB.rajyaSabhaSeats },
  ];

  const partyMatrixRows = [
    { label: "Official Name", valA: partyA.name, valB: partyB.name },
    { label: "ECI Classification", valA: partyA.type, valB: partyB.type },
    { label: "Founded", valA: partyA.founded, valB: partyB.founded },
    { label: "Headquarters", valA: partyA.hq, valB: partyB.hq },
    { label: "Current Leadership", valA: partyA.leadership, valB: partyB.leadership },
    { label: "Coalition / Bloc", valA: partyA.alliance, valB: partyB.alliance },
    { label: "Lok Sabha Seats", valA: `${partyA.lokSabhaSeats} seats`, valB: `${partyB.lokSabhaSeats} seats` },
    { label: "Rajya Sabha Seats", valA: `${partyA.rajyaSabhaSeats} seats`, valB: `${partyB.rajyaSabhaSeats} seats` },
    { label: "State Governance Footprint", valA: partyA.statesGoverned, valB: partyB.statesGoverned },
    { label: "Institutional Overview", valA: partyA.overview, valB: partyB.overview },
  ];

  // Filter local PM / CM / MINISTER options
  const filteredPoolA = useMemo(() => {
    const q = searchA.trim().toLowerCase();
    const base =
      roleScope === "PM"
        ? pmList
        : roleScope === "CM"
          ? cmList
          : roleScope === "MINISTER"
            ? ministers
            : roleScope === "MP"
              ? mpListA.map((m) => ({
                  id: m.slug,
                  name: m.name,
                  initials: getInitials(m.name),
                  office: `Lok Sabha MP • ${m.constituency}`,
                  sub: `${m.party} • ${m.stateOrUt}`,
                  raw: m,
                }))
              : mlaListA.map((m) => ({
                  id: m.slug,
                  name: m.name,
                  initials: getInitials(m.name),
                  office: `MLA • ${m.constituency}`,
                  sub: `${m.party} • ${m.stateOrUt}`,
                  raw: m,
                }));

    if (roleScope === "MP" || roleScope === "MLA" || !q) return base;
    return base.filter((x) =>
      `${x.name} ${x.party} ${x.stateName || ""} ${x.office}`.toLowerCase().includes(q)
    );
  }, [roleScope, pmList, cmList, ministers, mpListA, mlaListA, searchA]);

  const filteredPoolB = useMemo(() => {
    const q = searchB.trim().toLowerCase();
    const base =
      roleScope === "PM"
        ? pmList
        : roleScope === "CM"
          ? cmList
          : roleScope === "MINISTER"
            ? ministers
            : roleScope === "MP"
              ? mpListB.map((m) => ({
                  id: m.slug,
                  name: m.name,
                  initials: getInitials(m.name),
                  office: `Lok Sabha MP • ${m.constituency}`,
                  sub: `${m.party} • ${m.stateOrUt}`,
                  raw: m,
                }))
              : mlaListB.map((m) => ({
                  id: m.slug,
                  name: m.name,
                  initials: getInitials(m.name),
                  office: `MLA • ${m.constituency}`,
                  sub: `${m.party} • ${m.stateOrUt}`,
                  raw: m,
                }));

    if (roleScope === "MP" || roleScope === "MLA" || !q) return base;
    return base.filter((x) =>
      `${x.name} ${x.party} ${x.stateName || ""} ${x.office}`.toLowerCase().includes(q)
    );
  }, [roleScope, pmList, cmList, ministers, mpListB, mlaListB, searchB]);

  const leaderA = filteredPoolA.find((x) => x.id === selectedAId) || filteredPoolA[0] || null;
  const leaderB = filteredPoolB.find((x) => x.id === selectedBId) || filteredPoolB[1] || filteredPoolB[0] || null;

  const lookupCases = roleScope === "PM" || roleScope === "CM" || roleScope === "MINISTER";
  const casesA = useDeclaredCases(leaderA?.name, lookupCases);
  const casesB = useDeclaredCases(leaderB?.name, lookupCases);
  const casesRow = {
    label: "Declared Pending Criminal Cases (Not Convictions)",
    valA: casesA,
    valB: casesB,
  };

  const leaderComparisonRows = useMemo(() => {
    if (!leaderA || !leaderB) return [];
    if (roleScope === "PM") {
      return [
        { label: "Constitutional Office", valA: leaderA.office, valB: leaderB.office },
        { label: "Political Party", valA: leaderA.party, valB: leaderB.party },
        { label: "Tenure Period(s)", valA: leaderA.term, valB: leaderB.term },
        { label: "Background & Record", valA: leaderA.notes, valB: leaderB.notes },
        casesRow,
      ];
    }
    if (roleScope === "CM") {
      return [
        { label: "Constitutional Office", valA: leaderA.office, valB: leaderB.office },
        { label: "State / UT", valA: leaderA.stateName, valB: leaderB.stateName },
        { label: "Political Party / Coalition", valA: leaderA.party, valB: leaderB.party },
        { label: "Governor / Lt. Governor", valA: leaderA.governor, valB: leaderB.governor },
        { label: "Legislative Assembly Seats", valA: `${leaderA.assemblySeats} seats`, valB: `${leaderB.assemblySeats} seats` },
        { label: "State Lok Sabha Seats", valA: `${leaderA.lokSabhaSeats} seats`, valB: `${leaderB.lokSabhaSeats} seats` },
        { label: "State Literacy Benchmark", valA: `${leaderA.literacy}%`, valB: `${leaderB.literacy}%` },
        {
          label: "State Economy Indicator",
          valA: leaderA.gdpLakhCr !== null && leaderA.gdpLakhCr !== undefined ? `₹ ${leaderA.gdpLakhCr} Lakh Cr` : "Unavailable",
          valB: leaderB.gdpLakhCr !== null && leaderB.gdpLakhCr !== undefined ? `₹ ${leaderB.gdpLakhCr} Lakh Cr` : "Unavailable",
        },
        casesRow,
      ];
    }
    if (roleScope === "MINISTER") {
      return [
        { label: "Union Tier", valA: leaderA.office, valB: leaderB.office },
        { label: "Roster Serial No.", valA: `#${leaderA.serialNo || "—"}`, valB: `#${leaderB.serialNo || "—"}` },
        { label: "Ruling Coalition", valA: leaderA.party, valB: leaderB.party },
        {
          label: "Assigned Portfolios (as on 30.11.2026)",
          valA: leaderA.portfolios?.join(" • ") || "—",
          valB: leaderB.portfolios?.join(" • ") || "—",
        },
        casesRow,
      ];
    }
    // MP vs MP or MLA vs MLA (Real MyNeta live affidavit data!)
    const a = leaderA.raw || {};
    const b = leaderB.raw || {};
    return [
      { label: "Elected Office", valA: roleScope === "MP" ? "2024 Lok Sabha MP" : "State MLA", valB: roleScope === "MP" ? "2024 Lok Sabha MP" : "State MLA" },
      { label: "State / UT", valA: a.stateOrUt || "—", valB: b.stateOrUt || "—" },
      { label: "Constituency", valA: a.constituency || "—", valB: b.constituency || "—" },
      { label: "Political Party", valA: a.party || "—", valB: b.party || "—" },
      { label: "Declared Education", valA: a.education || "Not specified", valB: b.education || "Not specified" },
      { label: "Declared Assets (MyNeta Affidavit)", valA: formatInrAmount(a.declaredAssetsInr), valB: formatInrAmount(b.declaredAssetsInr) },
      {
        label: "Declared Pending Criminal Cases (Not Convictions)",
        valA: formatCases(a.declaredCriminalCases),
        valB: formatCases(b.declaredCriminalCases),
      },
      { label: "Primary Source", valA: "MyNeta / Election Affidavit Feed", valB: "MyNeta / Election Affidavit Feed" },
    ];
  }, [roleScope, leaderA, leaderB, casesA, casesB]);

  const resetSelections = () => {
    setPartyAId(POLITICAL_PARTIES[0].id);
    setPartyBId(POLITICAL_PARTIES[1]?.id || POLITICAL_PARTIES[0].id);
    switchRoleScope(roleScope);
  };
  return (
    <div>
      <PageHeader
        kicker="Political Neutrality & Accountability"
        title={
          <>
            Compare{" "}
            <span style={{ color: "var(--civiq-red)" }}>
              {mode === "parties" ? "Political Parties" : "Elected Leaders"}
            </span>
          </>
        }
        description="Equal-weight side-by-side comparison strictly within matching constitutional offices: PM vs PM, CM vs CM, Minister vs Minister, MP vs MP (all 543), or MLA vs MLA (all 4,078)."
        actions={
          <button type="button" className="btn-secondary btn-sm" onClick={resetSelections}>
            Reset Selection
          </button>
        }
      />

      <div className="civiq-container" style={{ paddingTop: "1.75rem", paddingBottom: "4rem" }}>
        {/* Main Mode Switcher */}
        <div className="civiq-tabs" role="tablist" aria-label="Comparison type" style={{ marginBottom: "1.25rem" }}>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "parties"}
            className={`civiq-tab ${mode === "parties" ? "active" : ""}`}
            onClick={() => setMode("parties")}
          >
            Compare Political Parties
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "politicians"}
            className={`civiq-tab ${mode === "politicians" ? "active" : ""}`}
            onClick={() => setMode("politicians")}
          >
            Compare Leaders (By Matching Office)
          </button>
        </div>

        {mode === "parties" ? (
          <div>
            <div className="grid-2" style={{ marginBottom: "2rem" }}>
              {[
                { slot: "Party A", party: partyA, setId: setPartyAId, accent: "var(--civiq-red)" },
                { slot: "Party B", party: partyB, setId: setPartyBId, accent: "var(--civiq-gold)" },
              ].map((panel) => (
                <div
                  key={panel.slot}
                  className="civiq-card"
                  style={{ borderTop: `4px solid ${panel.accent}`, display: "flex", flexDirection: "column", gap: "0.95rem" }}
                >
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.5rem" }}>
                    <span className="civiq-badge civiq-badge-muted">Select {panel.slot}</span>
                    <span className="civiq-badge civiq-badge-gold">{panel.party.type}</span>
                  </div>

                  <select
                    aria-label={`Select ${panel.slot}`}
                    className="civiq-select"
                    value={panel.party.id}
                    onChange={(e) => panel.setId(e.target.value)}
                  >
                    {POLITICAL_PARTIES.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.abbr} — {p.name}
                      </option>
                    ))}
                  </select>

                  <div style={{ display: "flex", alignItems: "center", gap: "1rem", padding: "0.95rem", borderRadius: "12px", background: "var(--civiq-ivory)", border: "1px solid var(--civiq-border)" }}>
                    <div
                      style={{
                        width: 56,
                        height: 56,
                        borderRadius: "12px",
                        background: "var(--civiq-white)",
                        border: `2px solid ${panel.accent}`,
                        color: "var(--civiq-charcoal)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "0.95rem",
                        fontWeight: 900,
                        flexShrink: 0,
                      }}
                    >
                      {panel.party.abbr}
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <h2 className="civiq-h3" style={{ fontSize: "1.08rem" }}>{panel.party.name}</h2>
                      <div style={{ fontSize: "0.82rem", color: "var(--civiq-text-muted)" }}>
                        Founded {panel.party.founded} &bull; {panel.party.hq}
                      </div>
                      <div style={{ fontSize: "0.8rem", fontWeight: 700, color: "var(--civiq-red)", marginTop: "0.2rem" }}>
                        Alliance: {panel.party.alliance}
                      </div>
                    </div>
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.65rem" }}>
                    <div className="civiq-card-cream" style={{ padding: "0.75rem", textAlign: "center" }}>
                      <div style={{ fontSize: "1.25rem", fontWeight: 900, color: "var(--civiq-charcoal)" }}>
                        {panel.party.lokSabhaSeats}
                      </div>
                      <div style={{ fontSize: "0.74rem", fontWeight: 600, color: "var(--civiq-text-muted)" }}>
                        Lok Sabha Seats
                      </div>
                    </div>
                    <div className="civiq-card-cream" style={{ padding: "0.75rem", textAlign: "center" }}>
                      <div style={{ fontSize: "1.25rem", fontWeight: 900, color: "var(--civiq-charcoal)" }}>
                        {panel.party.rajyaSabhaSeats}
                      </div>
                      <div style={{ fontSize: "0.74rem", fontWeight: 600, color: "var(--civiq-text-muted)" }}>
                        Rajya Sabha Seats
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ marginBottom: "2.25rem" }}>
              <ChartCard
                title="Parliamentary Chamber Comparison"
                subtitle={`${partyA.abbr} (Civic Red) vs ${partyB.abbr} (Indian Gold)`}
                source="18th Lok Sabha & Rajya Sabha Composition Reference"
              >
                <VerticalBarChart
                  data={partySeatChartData}
                  xKey="label"
                  yKey="a"
                  secondaryKey="b"
                  color="#D7141E"
                  secondaryColor="#E0A526"
                />
              </ChartCard>
            </div>

            <SectionHeading
              kicker="Equal-Weight Comparison"
              title="Party Governance & Policy Matrix"
              description="Neutral side-by-side comparison across registration, organization, and parliamentary seats."
            />
            <div className="civiq-table-wrap">
              <table className="civiq-table">
                <thead>
                  <tr>
                    <th style={{ width: "26%" }}>Attribute</th>
                    <th style={{ width: "37%", color: "var(--civiq-red)" }}>{partyA.abbr} — {partyA.name}</th>
                    <th style={{ width: "37%", color: "#8A5D0B" }}>{partyB.abbr} — {partyB.name}</th>
                  </tr>
                </thead>
                <tbody>
                  {partyMatrixRows.map((row) => (
                    <tr key={row.label}>
                      <td><strong style={{ color: "var(--civiq-charcoal)" }}>{row.label}</strong></td>
                      <td>{row.valA}</td>
                      <td>{row.valB}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div>
            {/* Same-Office Strict Scope Filter Bar */}
            <div className="civiq-card" style={{ marginBottom: "1.5rem", padding: "1rem 1.2rem" }}>
              <div style={{ fontSize: "0.78rem", fontWeight: 700, color: "var(--civiq-text-muted)", marginBottom: "0.55rem", textTransform: "uppercase" }}>
                Strict Peer-to-Peer Office Comparison (Same Role Only)
              </div>
              <div className="pill-tabs" role="tablist" aria-label="Official role category">
                {ROLE_SCOPES.map((sc) => (
                  <button
                    key={sc.id}
                    type="button"
                    role="tab"
                    aria-selected={roleScope === sc.id}
                    className={`pill-tab ${roleScope === sc.id ? "pill-tab-active" : ""}`}
                    onClick={() => switchRoleScope(sc.id)}
                  >
                    {sc.label}
                  </button>
                ))}
              </div>
              <p style={{ fontSize: "0.82rem", color: "var(--civiq-text-muted)", marginTop: "0.55rem" }}>
                {ROLE_SCOPES.find((s) => s.id === roleScope)?.desc}
                {roleScope === "MP" ? ` • Searching across all ${mpTotal} live Lok Sabha records` : ""}
                {roleScope === "MLA" ? ` • Searching across all ${mlaTotal} live State MLA records` : ""}
                {roleScope === "CM" ? ` • ${cmList.length} sitting State & UT Chief Ministers` : ""}
                {roleScope === "PM" ? ` • All ${pmList.length} Prime Ministers of India (1947–Present)` : ""}
              </p>
            </div>

            {roleScope === "MINISTER" && minLoading ? (
              <LoadingState title="Loading Union Council of Ministers..." message="Fetching 67 cabinet and ministerial portfolios from backend." />
            ) : roleScope === "MP" && mpError ? (
              <ErrorState title="Could not load 2024 Lok Sabha MPs" message={mpError} />
            ) : roleScope === "MLA" && mlaError ? (
              <ErrorState title="Could not load State MLAs" message={mlaError} />
            ) : (
              <>
                <div className="grid-2" style={{ marginBottom: "2rem" }}>
                  {[
                    {
                      slot: "Leader A",
                      leader: leaderA,
                      pool: filteredPoolA,
                      setId: setSelectedAId,
                      search: searchA,
                      setSearch: setSearchA,
                      mlaState: mlaStateA,
                      setMlaState: setMlaStateA,
                      accent: "var(--civiq-red)",
                    },
                    {
                      slot: "Leader B",
                      leader: leaderB,
                      pool: filteredPoolB,
                      setId: setSelectedBId,
                      search: searchB,
                      setSearch: setSearchB,
                      mlaState: mlaStateB,
                      setMlaState: setMlaStateB,
                      accent: "var(--civiq-gold)",
                    },
                  ].map((panel) => (
                    <div key={panel.slot} className="civiq-card" style={{ borderTop: `4px solid ${panel.accent}` }}>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "0.75rem", gap: "0.5rem" }}>
                        <span className="civiq-badge civiq-badge-muted">Select {panel.slot} ({roleScope})</span>
                        <span className="civiq-badge civiq-badge-gold">{panel.pool.length} shown</span>
                      </div>

                      {roleScope === "MLA" && mlaStates.length > 0 && (
                        <select
                          aria-label={`Filter state for ${panel.slot}`}
                          className="civiq-select"
                          style={{ fontSize: "0.84rem", marginBottom: "0.55rem" }}
                          value={panel.mlaState}
                          onChange={(e) => panel.setMlaState(e.target.value)}
                        >
                          <option value="">All States &amp; UTs (31 Assemblies)</option>
                          {mlaStates.map((st) => (
                            <option key={st} value={st}>{st}</option>
                          ))}
                        </select>
                      )}

                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.6rem", marginBottom: "1rem" }}>
                        <div style={{ position: "relative" }}>
                          <span style={{ position: "absolute", left: 9, top: "50%", transform: "translateY(-50%)", color: "var(--civiq-text-muted)" }}>
                            <SearchIcon size={14} />
                          </span>
                          <input
                            type="text"
                            className="civiq-input"
                            style={{ paddingLeft: "1.95rem", fontSize: "0.84rem" }}
                            placeholder={`Search ${roleScope} name...`}
                            value={panel.search}
                            onChange={(e) => panel.setSearch(e.target.value)}
                          />
                        </div>

                        <select
                          className="civiq-select"
                          style={{ fontSize: "0.84rem" }}
                          value={panel.leader?.id || ""}
                          onChange={(e) => panel.setId(e.target.value)}
                          aria-label={`Select ${panel.slot}`}
                        >
                          {panel.pool.length === 0 ? (
                            <option value="">No matching {roleScope}</option>
                          ) : (
                            panel.pool.map((opt) => (
                              <option key={opt.id} value={opt.id}>
                                {opt.name} {opt.stateName ? `(${opt.stateName})` : opt.raw?.constituency ? `(${opt.raw.constituency})` : ""}
                              </option>
                            ))
                          )}
                        </select>
                      </div>

                      {panel.leader && (
                        <div style={{ display: "flex", alignItems: "center", gap: "1rem", padding: "0.95rem", borderRadius: "12px", background: "var(--civiq-cream)" }}>
                          <div
                            style={{
                              width: 56,
                              height: 56,
                              borderRadius: "50%",
                              background: panel.accent,
                              color: "#FFFFFF",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              fontSize: "1.05rem",
                              fontWeight: 900,
                              flexShrink: 0,
                            }}
                          >
                            {panel.leader.initials}
                          </div>
                          <div style={{ minWidth: 0 }}>
                            <h2 className="civiq-h3" style={{ fontSize: "1.08rem" }}>{panel.leader.name}</h2>
                            <div style={{ fontSize: "0.82rem", color: "var(--civiq-text-muted)" }}>
                              {panel.leader.office}
                            </div>
                            <div style={{ fontSize: "0.8rem", fontWeight: 700, color: "var(--civiq-red)", marginTop: "0.2rem" }}>
                              {panel.leader.sub || panel.leader.party}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {(roleScope === "MP" && mpLoading) || (roleScope === "MLA" && mlaLoading) ? (
                  <LoadingState title={`Searching live ${roleScope} records...`} message="Fetching election & affidavit details from Perspective Prism API." />
                ) : leaderA && leaderB ? (
                  <>
                    <SectionHeading
                      kicker="Same-Office Side-by-Side Record"
                      title={`${leaderA.name} vs ${leaderB.name}`}
                      description={`Verified peer comparison inside ${roleScope} category (${ROLE_SCOPES.find((s) => s.id === roleScope)?.label}).`}
                    />

                    <div className="civiq-table-wrap">
                      <table className="civiq-table">
                        <thead>
                          <tr>
                            <th style={{ width: "26%" }}>Attribute</th>
                            <th style={{ width: "37%", color: "var(--civiq-red)" }}>{leaderA.name}</th>
                            <th style={{ width: "37%", color: "#8A5D0B" }}>{leaderB.name}</th>
                          </tr>
                        </thead>
                        <tbody>
                          {leaderComparisonRows.map((row) => (
                            <tr key={row.label}>
                              <td><strong style={{ color: "var(--civiq-charcoal)" }}>{row.label}</strong></td>
                              <td>{row.valA}</td>
                              <td>{row.valB}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </>
                ) : (
                  <div className="civiq-card" style={{ textAlign: "center", color: "var(--civiq-text-muted)" }}>
                    Select or search two {roleScope} leaders above to compare them side by side.
                  </div>
                )}
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
