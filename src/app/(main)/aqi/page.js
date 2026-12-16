"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  EmptyState,
  ErrorState,
  LoadingState,
  SourceAttribution,
} from "@/components/DataStates";
import { ArrowRightIcon, MapPinIcon, SearchIcon, ShieldIcon, TrendUpIcon, WindIcon } from "@/components/Icons";
import IndiaSvgMap from "@/components/IndiaSvgMap";
import { PageHeader, SectionHeading, StatCard } from "@/components/UI";
import { STATES_DATA } from "@/data/statesData";
import { fetchIndicators, formatIndicatorValue } from "@/services/indicatorService";

const CPCB_AQI_SCALE = [
  { band: "Good", range: "0 – 50", impact: "Minimal respiratory impact.", bg: "#EAF6EE", fg: "#116631", border: "#BFE0CA" },
  { band: "Satisfactory", range: "51 – 100", impact: "Minor breathing discomfort to sensitive individuals.", bg: "#F4F8E6", fg: "#4B6E14", border: "#D3E2AC" },
  { band: "Moderate", range: "101 – 200", impact: "Breathing discomfort to asthma, lung, and heart patients.", bg: "#FBF1D9", fg: "#8A5D0B", border: "#ECD39C" },
  { band: "Poor", range: "201 – 300", impact: "Breathing discomfort on prolonged exposure.", bg: "#FCE9DD", fg: "#9C4212", border: "#F0C3A8" },
  { band: "Very Poor", range: "301 – 400", impact: "Respiratory illness risk on prolonged exposure.", bg: "#F9E9E7", fg: "#A80F19", border: "#EAC4C0" },
  { band: "Severe", range: "401 – 500", impact: "Affects healthy people and seriously impacts existing conditions.", bg: "#EFE1E4", fg: "#6F0812", border: "#D7B4BC" },
];

const POLLUTANTS_REFERENCE = [
  { code: "PM2.5", name: "Fine Particulate Matter (< 2.5 µm)", limit24h: "60 µg/m³ (CPCB NAAQS)" },
  { code: "PM10", name: "Coarse Particulate Matter (< 10 µm)", limit24h: "100 µg/m³ (CPCB NAAQS)" },
  { code: "NO2", name: "Nitrogen Dioxide", limit24h: "80 µg/m³ (CPCB NAAQS)" },
  { code: "SO2", name: "Sulphur Dioxide", limit24h: "80 µg/m³ (CPCB NAAQS)" },
  { code: "CO", name: "Carbon Monoxide", limit24h: "2 mg/m³ (8-hour NAAQS)" },
  { code: "O3", name: "Ground-Level Ozone", limit24h: "100 µg/m³ (8-hour NAAQS)" },
];

export default function AQIMonitorPage() {
  const [indicators, setIndicators] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reloadTick, setReloadTick] = useState(0);

  const [selectedId, setSelectedId] = useState("DL");
  const [hoveredId, setHoveredId] = useState(null);
  const [stateSearch, setStateSearch] = useState("");

  const loadEnvIndicators = useCallback(async (signal) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetchIndicators({ category: "environment-climate", limit: 20 }, { signal });
      setIndicators(Array.isArray(res?.indicators) ? res.indicators : []);
    } catch (err) {
      if (signal?.aborted || err?.name === "AbortError" || err?.code === "ABORTED") return;
      setError(err);
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    loadEnvIndicators(controller.signal);
    return () => controller.abort();
  }, [loadEnvIndicators, reloadTick]);

  const selectedState = useMemo(
    () => STATES_DATA.find((s) => s.id === selectedId) || STATES_DATA[0],
    [selectedId]
  );

  const hoveredState = useMemo(
    () => STATES_DATA.find((s) => s.id === hoveredId) || null,
    [hoveredId]
  );

  const filteredStates = useMemo(() => {
    const q = stateSearch.trim().toLowerCase();
    if (!q) return STATES_DATA;
    return STATES_DATA.filter(
      (s) => s.name.toLowerCase().includes(q) || s.capital.toLowerCase().includes(q)
    );
  }, [stateSearch]);

  const matchedStateIndicators = useMemo(() => {
    const targetName = selectedState.name.replace(/\s*\([^)]*\)/g, "").toLowerCase();
    return indicators.filter((ind) => {
      const hay = `${ind.name || ""} ${ind.shortDescription || ""} ${ind.state || ""}`.toLowerCase();
      return hay.includes(targetName) || hay.includes(selectedState.capital.toLowerCase());
    });
  }, [indicators, selectedState]);

  return (
    <div>
      <PageHeader
        kicker="Environmental Intelligence"
        title={
          <>
            National Air Quality Index{" "}
            <span style={{ color: "var(--civiq-red)" }}>(AQI) Monitor</span>
          </>
        }
        description="Official CPCB AQI classification benchmarks, monitored NAAQS pollutants, interactive state selector, and verified environmental indicators from CIVIQ's backend."
        actions={
          <Link href="/explore" className="btn-secondary btn-sm">
            Explore Environmental Indicators
          </Link>
        }
      />

      <div className="civiq-container" style={{ paddingTop: "2rem", paddingBottom: "4rem", display: "flex", flexDirection: "column", gap: "2.25rem" }}>
        {/* Summary Stat Cards */}
        <div className="stat-grid">
          <StatCard
            icon={<WindIcon size={20} />}
            value={indicators.length}
            label="Verified Environment Indicators"
            meta="Live Backend"
            tone="red"
          />
          <StatCard
            icon={<ShieldIcon size={20} />}
            value="6 Bands"
            label="CPCB Statutory AQI Scale (0–500)"
            meta="Standard"
            tone="gold"
          />
          <StatCard
            icon={<TrendUpIcon size={20} />}
            value="6 Pollutants"
            label="PM2.5, PM10, NO2, SO2, CO, O3"
            meta="CPCB NAAQS"
            tone="navy"
          />
          <StatCard
            icon={<ShieldIcon size={20} />}
            value="No Estimates"
            label="Unverified Sensor Readings Excluded"
            meta="Integrity Rule"
            tone="green"
          />
        </div>

        {/* Interactive State & UT Air Quality Map */}
        <div>
          <SectionHeading
            kicker="Regional AQI Explorer"
            title="State & UT Air Quality Map"
            description="Select any state or union territory to highlight it and inspect verified environmental readings alongside CPCB monitoring benchmarks."
          />

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(340px, 100%), 1fr))", gap: "1.75rem", alignItems: "start" }}>
            <div className="civiq-card" style={{ padding: "1.25rem", background: "linear-gradient(180deg, #FFFFFF 0%, #FFF9F1 100%)" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "0.75rem", gap: "0.5rem" }}>
                <div>
                  <h3 className="civiq-h3">Select State or UT</h3>
                  <span style={{ fontSize: "0.78rem", color: "var(--civiq-text-muted)" }}>
                    Selected region turns <strong style={{ color: "var(--civiq-red)" }}>Civic Red</strong>
                  </span>
                </div>
                {hoveredState && (
                  <span style={{ fontSize: "0.82rem", fontWeight: 700, color: "var(--civiq-navy)" }}>
                    {hoveredState.name}
                  </span>
                )}
              </div>

              <IndiaSvgMap
                selectedId={selectedState.id}
                hoveredId={hoveredId}
                onSelect={setSelectedId}
                onHover={setHoveredId}
                maxHeight={540}
                getFill={(_st, { isSelected, isHovered }) =>
                  isSelected ? "#A80F19" : isHovered ? "#EAD5B5" : "#F5E7CE"
                }
                isDarkFill={(_fill, _st, { isSelected }) => isSelected}
              />

              <div style={{ marginTop: "0.9rem", paddingTop: "0.9rem", borderTop: "1px solid var(--civiq-border)" }}>
                <div style={{ position: "relative", marginBottom: "0.55rem" }}>
                  <span style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", color: "var(--civiq-text-muted)" }}>
                    <SearchIcon size={14} />
                  </span>
                  <input
                    type="text"
                    className="civiq-input"
                    style={{ paddingLeft: "2rem", fontSize: "0.84rem" }}
                    placeholder="Quick search state or capital..."
                    aria-label="Quick search state or capital"
                    value={stateSearch}
                    onChange={(e) => setStateSearch(e.target.value)}
                  />
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem", maxHeight: 96, overflowY: "auto" }}>
                  {filteredStates.map((st) => (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => setSelectedId(st.id)}
                      className={`civiq-badge ${st.id === selectedState.id ? "civiq-badge-red" : "civiq-badge-muted"}`}
                      style={{ cursor: "pointer", fontSize: "0.73rem" }}
                    >
                      {st.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <aside className="civiq-card" style={{ borderTop: "4px solid var(--civiq-red)", display: "flex", flexDirection: "column", gap: "1rem" }}>
              <div>
                <div style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", fontSize: "0.76rem", fontWeight: 800, textTransform: "uppercase", color: "var(--civiq-red)", marginBottom: "0.25rem" }}>
                  <MapPinIcon size={14} />
                  <span>State Air Quality Profile</span>
                </div>
                <h3 className="civiq-h2" style={{ fontSize: "1.55rem" }}>{selectedState.name}</h3>
                <p style={{ fontSize: "0.88rem", color: "var(--civiq-text-muted)", marginTop: "0.15rem" }}>
                  Capital: <strong style={{ color: "var(--civiq-navy)" }}>{selectedState.capital}</strong> &bull; Est. Population:{" "}
                  <strong style={{ color: "var(--civiq-navy)" }}>{selectedState.populationM}M</strong>
                </p>
              </div>

              {matchedStateIndicators.length > 0 ? (
                <div style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}>
                  {matchedStateIndicators.map((ind) => (
                    <div key={ind._id || ind.slug} className="civiq-card-cream" style={{ padding: "0.85rem" }}>
                      <div style={{ fontSize: "0.78rem", fontWeight: 700, color: "var(--civiq-navy)" }}>{ind.name}</div>
                      <div style={{ fontSize: "1.2rem", fontWeight: 800, color: "var(--civiq-red)", marginTop: "0.2rem" }}>
                        {formatIndicatorValue(ind.value, ind.unit)}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="civiq-card-cream" style={{ padding: "1rem", borderLeft: "3px solid var(--civiq-gold)" }}>
                  <strong style={{ display: "block", fontSize: "0.88rem", color: "var(--civiq-charcoal)", marginBottom: "0.3rem" }}>
                    No verified state AQI station telemetry published yet
                  </strong>
                  <p style={{ fontSize: "0.83rem", color: "var(--civiq-text-muted)", lineHeight: 1.55, margin: 0 }}>
                    CIVIQ does not invent live AQI values for {selectedState.name}. Once verified CPCB monitoring observations for {selectedState.capital} or {selectedState.name} are recorded in the backend, they appear here automatically.
                  </p>
                </div>
              )}

              <div>
                <div style={{ fontSize: "0.74rem", fontWeight: 800, textTransform: "uppercase", color: "var(--civiq-text-muted)", marginBottom: "0.5rem" }}>
                  CPCB Monitored Benchmarks Applicable to {selectedState.name}
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "0.5rem" }}>
                  {POLLUTANTS_REFERENCE.map((p) => (
                    <div key={p.code} style={{ padding: "0.6rem 0.75rem", borderRadius: 8, border: "1px solid var(--civiq-border)", background: "var(--civiq-white)" }}>
                      <strong style={{ fontSize: "0.84rem", color: "var(--civiq-red)" }}>{p.code}</strong>
                      <div style={{ fontSize: "0.74rem", color: "var(--civiq-text-muted)", marginTop: "0.1rem" }}>{p.limit24h}</div>
                    </div>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>

        {/* Verified Environmental / AQI Readings from Backend */}
        <div>
          <SectionHeading
            kicker="Live Backend Feed"
            title="Verified Air Quality & Environment Observations"
            description="Only verified observations recorded in the CIVIQ Environment & Climate dataset are shown here."
          />

          {loading ? (
            <LoadingState
              title="Checking verified environment indicators..."
              message="Querying /api/v1/indicators for verified environment and air quality series."
            />
          ) : error ? (
            <ErrorState
              title="Unable to load environmental indicators"
              message={error.message}
              details={error.details}
              status={error.status}
              onRetry={() => setReloadTick((t) => t + 1)}
            />
          ) : indicators.length === 0 ? (
            <EmptyState
              title="No verified city AQI observations published yet"
              message="CIVIQ never displays simulated air quality readings as live telemetry. Once verified CPCB/environment observations are ingested in the backend, they appear here automatically."
              actionHref="/dashboard"
              actionLabel="Back to National Dashboard"
            />
          ) : (
            <div className="grid-3">
              {indicators.map((ind) => (
                <article
                  key={ind._id || ind.slug}
                  className="civiq-card civiq-card-hover"
                  style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "0.85rem" }}
                >
                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", gap: "0.45rem", marginBottom: "0.55rem" }}>
                      <span className="civiq-badge civiq-badge-muted">{ind.category?.name || "Environment"}</span>
                      <span className="civiq-badge civiq-badge-navy">{ind.periodLabel || ind.reportingYear || "Latest"}</span>
                    </div>
                    <h3 className="civiq-h3" style={{ marginBottom: "0.4rem" }}>
                      <Link href={`/indicators/${ind.slug}`}>{ind.name}</Link>
                    </h3>
                    <div style={{ fontSize: "1.55rem", fontWeight: 800, color: "var(--civiq-red)", marginBottom: "0.35rem" }}>
                      {formatIndicatorValue(ind.value, ind.unit)}
                    </div>
                    {ind.shortDescription && (
                      <p style={{ fontSize: "0.86rem", color: "var(--civiq-text-muted)", lineHeight: 1.55 }}>
                        {ind.shortDescription}
                      </p>
                    )}
                  </div>
                  <div style={{ borderTop: "1px solid var(--civiq-border)", paddingTop: "0.7rem", display: "flex", flexDirection: "column", gap: "0.55rem" }}>
                    <SourceAttribution
                      sourceName={ind.sourceName || ind.sourceOrganization}
                      sourceUrl={ind.sourceUrl}
                      verificationStatus={ind.verificationStatus}
                      verifiedAt={ind.verifiedAt}
                    />
                    <Link
                      href={`/indicators/${ind.slug}`}
                      style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem", fontSize: "0.84rem", fontWeight: 700, color: "var(--civiq-red)" }}
                    >
                      <span>Inspect Full Series</span>
                      <ArrowRightIcon size={14} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>

        {/* Official CPCB AQI Scale + Health Advisories */}
        <div>
          <SectionHeading
            kicker="CPCB National Standard"
            title="AQI Severity Scale & Health Advisories"
            description="Official Central Pollution Control Board (CPCB) six-band National Air Quality Index classification."
          />
          <div className="grid-3">
            {CPCB_AQI_SCALE.map((tier) => (
              <div
                key={tier.band}
                className="civiq-card"
                style={{ borderTop: `4px solid ${tier.fg}`, display: "flex", flexDirection: "column", gap: "0.5rem" }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.5rem" }}>
                  <span
                    className="civiq-badge"
                    style={{ background: tier.bg, color: tier.fg, borderColor: tier.border }}
                  >
                    {tier.band}
                  </span>
                  <strong style={{ fontSize: "0.95rem", color: "var(--civiq-charcoal)" }}>
                    AQI {tier.range}
                  </strong>
                </div>
                <p style={{ fontSize: "0.86rem", color: "var(--civiq-text-muted)", lineHeight: 1.55 }}>
                  {tier.impact}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
