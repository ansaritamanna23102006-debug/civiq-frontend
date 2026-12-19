"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  EmptyState,
  ErrorState,
  LoadingState,
  SourceAttribution,
} from "@/components/DataStates";
import AqiComparisonPanel from "@/components/aqi/AqiComparisonPanel";
import { MapPinIcon, SearchIcon, WindIcon } from "@/components/Icons";
import IndiaSvgMap from "@/components/IndiaSvgMap";
import { PageHeader, SectionHeading } from "@/components/UI";
import { fetchAqiLocations, fetchAqiOverview, fetchCityAqi } from "@/services/aqiService";

const CPCB_AQI_SCALE = [
  { band: "Good", map: "#3F9A5C", range: "0 – 50", impact: "Minimal respiratory impact.", bg: "#EAF6EE", fg: "#116631", border: "#BFE0CA" },
  { band: "Satisfactory", map: "#A3C653", range: "51 – 100", impact: "Minor breathing discomfort to sensitive individuals.", bg: "#F4F8E6", fg: "#4B6E14", border: "#D3E2AC" },
  { band: "Moderate", map: "#F2C94C", range: "101 – 200", impact: "Breathing discomfort to asthma, lung, and heart patients.", bg: "#FBF1D9", fg: "#8A5D0B", border: "#ECD39C" },
  { band: "Poor", map: "#EE8A3A", range: "201 – 300", impact: "Breathing discomfort on prolonged exposure.", bg: "#FCE9DD", fg: "#9C4212", border: "#F0C3A8" },
  { band: "Very Poor", map: "#D7141E", range: "301 – 400", impact: "Respiratory illness risk on prolonged exposure.", bg: "#F9E9E7", fg: "#D7141E", border: "#EAC4C0" },
  { band: "Severe", map: "#6F0812", range: "401 – 500", impact: "Affects healthy people and seriously impacts existing conditions.", bg: "#EFE1E4", fg: "#6F0812", border: "#D7B4BC" },
];

const POLLUTANT_DEFS = [
  { code: "PM2.5", label: "Fine Particulate (<2.5 µm)" },
  { code: "PM10", label: "Coarse Particulate (<10 µm)" },
  { code: "NO2", label: "Nitrogen Dioxide" },
  { code: "SO2", label: "Sulphur Dioxide" },
  { code: "CO", label: "Carbon Monoxide" },
  { code: "O3", label: "Ground-Level Ozone" },
];

function getTierStyle(category) {
  const norm = String(category || "").trim().toLowerCase();
  const match = CPCB_AQI_SCALE.find((t) => t.band.toLowerCase() === norm);
  if (match) return match;
  if (norm === "unhealthy for sensitive groups") return CPCB_AQI_SCALE[2];
  if (norm === "unhealthy") return CPCB_AQI_SCALE[3];
  if (norm === "very unhealthy") return CPCB_AQI_SCALE[4];
  if (norm === "hazardous") return CPCB_AQI_SCALE[5];
  return { bg: "#F5EFE6", fg: "#71685F", border: "#E8DED2" };
}

const NO_READING_FILL = "#E6DFD4";
const DARK_MAP_FILLS = new Set(["#3F9A5C", "#D7141E", "#6F0812"]);

export default function AQIMonitorPage() {
  const [catalogue, setCatalogue] = useState({
    statesAndUts: [],
    cities: [],
    coverageSummary: {
      totalStatesAndUts: 36,
      coveredStatesAndUts: 0,
      totalCatalogueCities: 0,
      supportedCitiesCount: 0,
    },
  });
  const [locLoading, setLocLoading] = useState(true);
  const [locError, setLocError] = useState(null);

  const [selectedStateCode, setSelectedStateCode] = useState("MH");
  const [selectedCityName, setSelectedCityName] = useState("Mumbai");
  const [globalSearch, setGlobalSearch] = useState("");
  const [hoveredStateId, setHoveredStateId] = useState(null);

  const [cityData, setCityData] = useState(null);
  const [cityLoading, setCityLoading] = useState(true);
  const [cityError, setCityError] = useState(null);
  const [reloadTick, setReloadTick] = useState(0);
  const [stateAqi, setStateAqi] = useState({});

  // State colours: one cached CPCB overview call, averaged per state on the server
  useEffect(() => {
    const controller = new AbortController();
    fetchAqiOverview({ signal: controller.signal })
      .then((res) => {
        const rows = Array.isArray(res?.stateAverages) ? res.stateAverages : [];
        setStateAqi(Object.fromEntries(rows.map((r) => [r.code, r])));
      })
      .catch(() => {}); // map stays neutral grey; city readings still work
    return () => controller.abort();
  }, []);

  // Load official all-India states/UTs & city catalogue from backend
  useEffect(() => {
    const controller = new AbortController();
    setLocLoading(true);
    fetchAqiLocations({}, { signal: controller.signal })
      .then((res) => {
        if (res && Array.isArray(res.statesAndUts) && Array.isArray(res.cities)) {
          setCatalogue(res);
        }
      })
      .catch((err) => {
        if (controller.signal.aborted || err?.name === "AbortError" || err?.code === "ABORTED") return;
        setLocError(err);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLocLoading(false);
      });

    return () => controller.abort();
  }, []);

  // Load AQI telemetry whenever selected city/state changes
  const loadSelectedCityAqi = useCallback(async (city, stateCode, signal) => {
    if (!city) return;
    setCityLoading(true);
    setCityError(null);
    try {
      const data = await fetchCityAqi({ city, state: stateCode }, { signal });
      setCityData(data);
    } catch (err) {
      if (signal?.aborted || err?.name === "AbortError" || err?.code === "ABORTED") return;
      setCityError(err);
      setCityData(null);
    } finally {
      if (!signal?.aborted) setCityLoading(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    loadSelectedCityAqi(selectedCityName, selectedStateCode, controller.signal);
    return () => controller.abort();
  }, [selectedCityName, selectedStateCode, reloadTick, loadSelectedCityAqi]);

  const selectedStateObj = useMemo(
    () => catalogue.statesAndUts.find((s) => s.code === selectedStateCode) || null,
    [catalogue.statesAndUts, selectedStateCode]
  );

  const stateCities = useMemo(() => {
    const inState = catalogue.cities.filter((c) => c.stateCode === selectedStateCode);
    const q = globalSearch.trim().toLowerCase();
    if (!q) return inState;
    const matchedInState = inState.filter((c) => c.city.toLowerCase().includes(q));
    return matchedInState.length > 0 ? matchedInState : inState;
  }, [catalogue.cities, selectedStateCode, globalSearch]);

  const globalMatches = useMemo(() => {
    const q = globalSearch.trim().toLowerCase();
    if (!q) return [];
    return catalogue.cities
      .filter(
        (c) =>
          c.city.toLowerCase().includes(q) ||
          c.state.toLowerCase().includes(q) ||
          (c.providerCity && c.providerCity.toLowerCase().includes(q))
      )
      .slice(0, 14);
  }, [catalogue.cities, globalSearch]);

  const handleSelectState = (stateCode) => {
    setSelectedStateCode(stateCode);
    const citiesInState = catalogue.cities.filter((c) => c.stateCode === stateCode);
    const firstSupported = citiesInState.find((c) => c.providerSupported) || citiesInState[0];
    if (firstSupported) {
      setSelectedCityName(firstSupported.city);
    }
  };

  const handleSelectCityEntry = (entry) => {
    setSelectedStateCode(entry.stateCode);
    setSelectedCityName(entry.city);
  };

  const coverage = catalogue.coverageSummary;
  const activeTier = getTierStyle(cityData?.summary?.category);

  return (
    <div>
      <PageHeader
        kicker="National Environmental Telemetry"
        title={
          <>
            INDIA AIR QUALITY <span style={{ color: "#D7141E" }}>MONITOR</span>
          </>
        }
        description="Explore air quality and pollution indicators across Indian cities. Powered by official CPCB monitoring stations published via data.gov.in under India's Open Data License."
        actions={
          <Link href="/dashboard" className="btn-secondary btn-sm">
            Back to Dashboard
          </Link>
        }
      />

      <div
        className="civiq-container"
        style={{
          paddingTop: "1.75rem",
          paddingBottom: "4rem",
          display: "flex",
          flexDirection: "column",
          gap: "2.25rem",
        }}
      >
        {/* Location Selector + Interactive State/City Explorer */}
        <section aria-labelledby="aqi-selector-heading">
          <SectionHeading
            kicker="All-India Selector"
            title="Select Indian State/UT & City"
            description="Choose a state or Union Territory to filter its cities, or search any Indian city directly. A city's reading never represents an entire state."
          />

          <div
            className="civiq-card"
            style={{
              marginBottom: "1.5rem",
              display: "flex",
              flexDirection: "column",
              gap: "1rem",
              background: "#FFFFFF",
              borderTop: "4px solid #D7141E",
            }}
          >
            <div
              id="aqi-selector-heading"
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(min(240px, 100%), 1fr))",
                gap: "1rem",
              }}
            >
              {/* Search across all states & cities */}
              <div>
                <label
                  htmlFor="aqi-global-search"
                  style={{ display: "block", fontSize: "0.75rem", fontWeight: 700, color: "#71685F", textTransform: "uppercase", marginBottom: "0.35rem" }}
                >
                  Search City, State or UT
                </label>
                <div style={{ position: "relative" }}>
                  <span style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", color: "#71685F" }}>
                    <SearchIcon size={15} />
                  </span>
                  <input
                    id="aqi-global-search"
                    type="text"
                    className="civiq-input"
                    style={{ paddingLeft: "2.1rem" }}
                    placeholder="e.g. Jaipur, Thane, Bengaluru, Srinagar..."
                    value={globalSearch}
                    onChange={(e) => setGlobalSearch(e.target.value)}
                  />
                </div>
              </div>

              {/* State / UT Selector */}
              <div>
                <label
                  htmlFor="aqi-state-select"
                  style={{ display: "block", fontSize: "0.75rem", fontWeight: 700, color: "#71685F", textTransform: "uppercase", marginBottom: "0.35rem" }}
                >
                  State / Union Territory ({catalogue.statesAndUts.length || 36})
                </label>
                <select
                  id="aqi-state-select"
                  className="civiq-input"
                  value={selectedStateCode}
                  disabled={locLoading}
                  onChange={(e) => handleSelectState(e.target.value)}
                >
                  {catalogue.statesAndUts.map((st) => (
                    <option key={st.code} value={st.code}>
                      {st.name}{" "}
                      {st.supportedCities > 0
                        ? `(${st.supportedCities} CPCB ${st.supportedCities === 1 ? "city" : "cities"})`
                        : st.modelSupportedCities > 0
                          ? `(${st.modelSupportedCities} CAMS model)`
                          : "(0 live cities)"}
                    </option>
                  ))}
                </select>
              </div>

              {/* City Selector inside Selected State */}
              <div>
                <label
                  htmlFor="aqi-city-select"
                  style={{ display: "block", fontSize: "0.75rem", fontWeight: 700, color: "#71685F", textTransform: "uppercase", marginBottom: "0.35rem" }}
                >
                  City in {selectedStateObj?.name || selectedStateCode} ({stateCities.length})
                </label>
                <select
                  id="aqi-city-select"
                  className="civiq-input"
                  value={selectedCityName}
                  disabled={locLoading || stateCities.length === 0}
                  onChange={(e) => setSelectedCityName(e.target.value)}
                >
                  {stateCities.map((c) => (
                    <option key={c.id} value={c.city}>
                      {c.city}{" "}
                      {c.providerSupported
                        ? `(${c.verifiedStationCount} CPCB stn)`
                        : c.secondaryProviderId === "OPEN_METEO_CAMS"
                          ? "(CAMS Model — no CPCB stn)"
                          : "(Not supported)"}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {globalMatches.length > 0 && (
              <div style={{ paddingTop: "0.65rem", borderTop: "1px solid #E8DED2" }}>
                <div style={{ fontSize: "0.72rem", fontWeight: 700, color: "#71685F", textTransform: "uppercase", marginBottom: "0.45rem" }}>
                  Matching Cities Across India
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                  {globalMatches.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => {
                        handleSelectCityEntry(m);
                        setGlobalSearch("");
                      }}
                      className={`civiq-badge ${
                        m.city === selectedCityName && m.stateCode === selectedStateCode
                          ? "civiq-badge-red"
                          : "civiq-badge-muted"
                      }`}
                      style={{ cursor: "pointer" }}
                    >
                      {m.city}, {m.stateCode}
                      {!m.providerSupported
                        ? m.secondaryProviderId === "OPEN_METEO_CAMS"
                          ? " (CAMS Model)"
                          : " (Unavailable)"
                        : ""}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {locError && (
              <div style={{ fontSize: "0.84rem", color: "#D7141E" }}>
                Could not load location catalogue: {locError.message}
              </div>
            )}
          </div>

          {/* Map + City Telemetry Side-by-Side */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(340px, 100%), 1fr))",
              gap: "1.75rem",
              alignItems: "start",
            }}
          >
            {/* Interactive India Map */}
            <div className="civiq-card" style={{ padding: "1.25rem", background: "linear-gradient(180deg, #FFFFFF 0%, #FFF9F1 100%)" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "0.75rem", gap: "0.5rem" }}>
                <div>
                  <h3 className="civiq-h3">Live Air Quality by State</h3>
                  <span style={{ fontSize: "0.78rem", color: "#71685F" }}>
                    Average CPCB AQI of each state&apos;s reporting cities. Grey means no station is reporting.
                  </span>
                </div>
              </div>

              {/* badge floats over the map so hovering never shifts layout */}
              <div style={{ position: "relative" }}>
                {hoveredStateId && (
                  <span
                    className="civiq-badge civiq-badge-gold"
                    style={{ position: "absolute", top: 0, right: 0, zIndex: 1, pointerEvents: "none" }}
                  >
                    {catalogue.statesAndUts.find((s) => s.code === hoveredStateId)?.name || hoveredStateId}
                    {stateAqi[hoveredStateId] ? ` · AQI ${stateAqi[hoveredStateId].aqi} (${stateAqi[hoveredStateId].category})` : " · No reading"}
                  </span>
                )}
                <IndiaSvgMap
                  selectedId={selectedStateCode}
                  hoveredId={hoveredStateId}
                  onSelect={handleSelectState}
                  onHover={setHoveredStateId}
                  maxHeight={520}
                  getFill={(st) => {
                    const reading = stateAqi[st.id];
                    return reading ? getTierStyle(reading.category).map || NO_READING_FILL : NO_READING_FILL;
                  }}
                  isDarkFill={(fill) => DARK_MAP_FILLS.has(fill)}
                />
              </div>

              <ul
                aria-label="AQI colour legend"
                style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem 0.9rem", listStyle: "none", padding: 0, margin: "0.75rem 0 0", fontSize: "0.74rem", color: "#4A433C" }}
              >
                {[...CPCB_AQI_SCALE, { band: "No reading", map: NO_READING_FILL }].map((t) => (
                  <li key={t.band} style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem" }}>
                    <span aria-hidden="true" style={{ width: 12, height: 12, borderRadius: 3, background: t.map, border: "1px solid rgba(23,23,23,0.12)" }} />
                    {t.band}
                    {t.range ? <span style={{ color: "#71685F" }}>{t.range}</span> : null}
                  </li>
                ))}
              </ul>

              <p style={{ marginTop: "0.75rem", fontSize: "0.78rem", color: "#71685F", lineHeight: 1.5 }}>
                Click any state or UT on the map to browse its cities. Readings shown on the right belong strictly to the selected <strong>city</strong>, never the entire state.
              </p>
            </div>

            {/* Selected City Live Telemetry Card */}
            <aside className="civiq-card" style={{ borderTop: "4px solid #D7141E", display: "flex", flexDirection: "column", gap: "1rem" }}>
              {cityLoading ? (
                <LoadingState
                  title={`Fetching live AQI for ${selectedCityName}...`}
                  message="Querying Perspective Prism's cached CPCB station telemetry service."
                />
              ) : cityError ? (
                <ErrorState
                  title={`Temporarily unable to load AQI for ${selectedCityName}`}
                  message={cityError.message}
                  details={cityError.details}
                  status={cityError.status}
                  onRetry={() => setReloadTick((t) => t + 1)}
                />
              ) : cityData?.locationStatus === "NOT_SUPPORTED" ? (
                <div style={{ display: "flex", flexDirection: "column", gap: "0.9rem" }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "0.5rem" }}>
                    <div>
                      <span style={{ fontSize: "0.74rem", fontWeight: 700, textTransform: "uppercase", color: "#8A5C00" }}>
                        {cityData.location?.state} &bull; {cityData.location?.stateType === "UNION_TERRITORY" ? "Union Territory" : "State"}
                      </span>
                      <h3 className="civiq-h2" style={{ fontSize: "1.55rem", marginTop: "0.15rem" }}>
                        {cityData.location?.city}
                      </h3>
                    </div>
                    <span
                      className="civiq-badge"
                      style={{ background: "#FBF1D9", color: "#8A5C00", borderColor: "#ECD39C" }}
                    >
                      Not Supported
                    </span>
                  </div>

                  <div
                    style={{
                      background: "#FFF9F1",
                      border: "1px solid #E0A526",
                      borderRadius: 12,
                      padding: "1rem",
                      fontSize: "0.9rem",
                      color: "#171717",
                      lineHeight: 1.55,
                    }}
                  >
                    <strong>{cityData.message}</strong>
                    <p style={{ marginTop: "0.35rem", fontSize: "0.82rem", color: "#71685F", marginBottom: 0 }}>
                      {cityData.summary?.guidance}
                    </p>
                  </div>

                  {cityData.sameStateCities?.length > 0 && (
                    <div>
                      <div style={{ fontSize: "0.75rem", fontWeight: 700, color: "#71685F", textTransform: "uppercase", marginBottom: "0.45rem" }}>
                        Supported Cities in {cityData.location?.state}
                      </div>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }}>
                        {cityData.sameStateCities.map((alt) => (
                          <button
                            key={alt.id}
                            type="button"
                            className="btn-secondary btn-sm"
                            onClick={() => handleSelectCityEntry(alt)}
                          >
                            {alt.city} ({alt.verifiedStationCount} stn)
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : cityData ? (
                <>
                  {/* City Title + Status & Freshness */}
                  <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: "0.75rem" }}>
                    <div>
                      <div style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", fontSize: "0.74rem", fontWeight: 800, textTransform: "uppercase", color: "#D7141E" }}>
                        <MapPinIcon size={14} />
                        <span>
                          {cityData.location.state} &bull;{" "}
                          {cityData.location.stateType === "UNION_TERRITORY" ? "Union Territory" : "State"}
                        </span>
                      </div>
                      <h3 className="civiq-h2" style={{ fontSize: "1.6rem", marginTop: "0.15rem" }}>
                        {cityData.location.city}
                      </h3>
                    </div>

                    <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap", justifyContent: "flex-end" }}>
                      <span
                        className="civiq-badge"
                        style={{
                          background: cityData.providerType === "ATMOSPHERIC_MODEL" ? "#FBF1D9" : "#F3F4F6",
                          color: cityData.providerType === "ATMOSPHERIC_MODEL" ? "#8A5C00" : "#171717",
                          borderColor: cityData.providerType === "ATMOSPHERIC_MODEL" ? "#ECD39C" : "#D1D5DB",
                        }}
                      >
                        {cityData.providerType === "ATMOSPHERIC_MODEL"
                          ? "Atmospheric Model (CAMS)"
                          : "CPCB Ground Station"}
                      </span>
                      <span
                        className="civiq-badge"
                        style={{
                          background: cityData.isStale ? "#FBF1D9" : "#EAF6EE",
                          color: cityData.isStale ? "#8A5C00" : "#157F3D",
                          borderColor: cityData.isStale ? "#ECD39C" : "#BFE0CA",
                        }}
                      >
                        {cityData.isStale
                          ? "Stale Cache (Outage Fallback)"
                          : cityData.freshness === "CACHED_FRESH"
                            ? "Cached (Fresh)"
                            : "Live Reading"}
                      </span>
                    </div>
                  </div>

                  {cityData.location.aliasNote && (
                    <div
                      style={{
                        background: "#FFF9F1",
                        border: "1px solid #E8DED2",
                        borderRadius: 8,
                        padding: "0.55rem 0.75rem",
                        fontSize: "0.79rem",
                        color: "#71685F",
                      }}
                    >
                      {cityData.location.aliasNote}
                    </div>
                  )}

                  {cityData.isStale && (
                    <div
                      style={{
                        background: "#FBF1D9",
                        border: "1px solid #E0A526",
                        borderRadius: 8,
                        padding: "0.55rem 0.75rem",
                        fontSize: "0.79rem",
                        color: "#8A5C00",
                      }}
                    >
                      Serving previously cached reading after upstream timeout/error ({cityData.staleReason}).
                    </div>
                  )}

                  {/* Main AQI Score Box */}
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "auto 1fr",
                      gap: "1.1rem",
                      alignItems: "center",
                      padding: "1rem 1.15rem",
                      background: "#FFF9F1",
                      border: "1px solid #E8DED2",
                      borderRadius: 14,
                    }}
                  >
                    <div style={{ textAlign: "center", minWidth: 96 }}>
                      <div style={{ fontSize: "0.68rem", fontWeight: 700, textTransform: "uppercase", color: "#71685F" }}>
                        {cityData.providerType === "ATMOSPHERIC_MODEL" ? "US EPA AQI" : "CPCB AQI"}
                      </div>
                      <div style={{ fontSize: "2.45rem", fontWeight: 900, color: typeof cityData.summary.aqi === "number" ? "#D7141E" : "#71685F", lineHeight: 1.05 }}>
                        {typeof cityData.summary.aqi === "number" ? cityData.summary.aqi : "N/A"}
                      </div>
                      <span
                        className="civiq-badge"
                        style={{
                          marginTop: "0.35rem",
                          background: activeTier.bg,
                          color: activeTier.fg,
                          borderColor: activeTier.border,
                        }}
                      >
                        {cityData.summary.category}
                      </span>
                      {typeof cityData.summary.europeanAqi === "number" && (
                        <div style={{ fontSize: "0.68rem", color: "#71685F", marginTop: "0.3rem" }}>
                          EAQI: {cityData.summary.europeanAqi}
                        </div>
                      )}
                    </div>

                    <div style={{ fontSize: "0.84rem", color: "#171717", lineHeight: 1.55 }}>
                      <div>
                        <strong>Health Guidance:</strong> {cityData.summary.guidance}
                      </div>
                      <div style={{ marginTop: "0.45rem", fontSize: "0.78rem", color: "#71685F" }}>
                        <strong>Primary Pollutant:</strong> {cityData.summary.mainPollutant || "Not reported"} &bull;{" "}
                        <strong>Observation:</strong> {cityData.summary.updatedAt || "Unavailable"} IST
                      </div>
                      <div style={{ marginTop: "0.2rem", fontSize: "0.76rem", color: "#71685F" }}>
                        <strong>Source Identity:</strong> {cityData.summary.representativeStation || "Multiple CPCB stations"}
                        {cityData.providerType !== "ATMOSPHERIC_MODEL" &&
                          ` (${cityData.summary.reportingStationCount}/${cityData.summary.stationCount} reporting)`}
                      </div>
                      <div style={{ marginTop: "0.2rem", fontSize: "0.74rem", color: "#71685F" }}>
                        <strong>Scale:</strong> {cityData.summary.scaleLabel || "CPCB NAQI (0–500)"} &bull;{" "}
                        <strong>Cached At:</strong>{" "}
                        {cityData.cachedAt ? new Date(cityData.cachedAt).toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }) + " IST" : "Live"}
                      </div>
                    </div>
                  </div>

                  {/* Pollutant Breakdown (Sub-Index Values or Concentrations) */}
                  <div>
                    <div style={{ fontSize: "0.74rem", fontWeight: 800, textTransform: "uppercase", color: "#71685F", marginBottom: "0.5rem" }}>
                      {cityData.providerType === "ATMOSPHERIC_MODEL"
                        ? "Modeled Surface Concentrations (µg/m³ • Copernicus CAMS)"
                        : "Pollutant Breakdown (CPCB Sub-Index Avg / Range)"}
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "0.55rem" }}>
                      {POLLUTANT_DEFS.map((p) => {
                        const reading = cityData.pollutants?.[p.code];
                        const hasVal = reading && typeof reading.avg === "number";
                        return (
                          <div
                            key={p.code}
                            style={{
                              padding: "0.65rem 0.75rem",
                              borderRadius: 10,
                              border: "1px solid #E8DED2",
                              background: "#FFFFFF",
                            }}
                          >
                            <div style={{ fontSize: "0.78rem", fontWeight: 800, color: "#D7141E" }}>{p.code}</div>
                            <div style={{ fontSize: "1.12rem", fontWeight: 800, color: hasVal ? "#171717" : "#71685F", marginTop: "0.15rem" }}>
                              {hasVal ? `${reading.avg}${reading.unit === "µg/m³" ? " µg/m³" : ""}` : "Unavailable"}
                            </div>
                            <div style={{ fontSize: "0.7rem", color: "#71685F", marginTop: "0.1rem" }}>
                              {hasVal && reading.min !== null && reading.max !== null
                                ? `Range ${reading.min}–${reading.max}`
                                : reading?.unit === "µg/m³"
                                  ? `${p.label} (Model)`
                                  : p.label}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Source Attribution */}
                  <div style={{ borderTop: "1px solid #E8DED2", paddingTop: "0.75rem", fontSize: "0.78rem", color: "#71685F" }}>
                    <SourceAttribution
                      sourceName={cityData.source?.name}
                      sourceUrl={cityData.source?.url}
                      verificationStatus={cityData.isStale ? null : "VERIFIED"}
                      verifiedAt={cityData.isStale ? null : cityData.source?.retrievedAt}
                      note={cityData.isStale ? "Stale Cache — Upstream Unavailable" : cityData.source?.licence || null}
                    />
                    <p style={{ marginTop: "0.35rem", marginBottom: 0 }}>
                      {cityData.source?.pollutantUnitNote} {cityData.historicalNote}
                    </p>
                  </div>
                </>
              ) : null}
            </aside>
          </div>
        </section>

        {/* Monitoring Stations Breakdown Table (for currently selected city) */}
        {cityData?.locationStatus === "SUPPORTED" && cityData.stations?.length > 0 && (
          <section aria-labelledby="aqi-stations-heading">
            <SectionHeading
              kicker="Station-Level Telemetry"
              title={`Monitoring Stations in ${cityData.location.city}, ${cityData.location.state} (${cityData.stations.length})`}
              description={cityData.summary.aggregationNote}
            />
            <div id="aqi-stations-heading" className="civiq-table-wrap" style={{ maxHeight: 360, overflowY: "auto" }}>
              <table className="civiq-table">
                <thead>
                  <tr>
                    <th>Monitoring Station</th>
                    <th>AQI</th>
                    <th>Category</th>
                    <th>Main Pollutant</th>
                    <th>PM2.5</th>
                    <th>PM10</th>
                    <th>NO2</th>
                    <th>Updated</th>
                  </tr>
                </thead>
                <tbody>
                  {cityData.stations.map((st, idx) => {
                    const tier = getTierStyle(st.category);
                    return (
                      <tr key={`${st.station}-${idx}`}>
                        <td><strong style={{ color: "#171717" }}>{st.station}</strong></td>
                        <td>
                          <strong style={{ color: typeof st.aqi === "number" ? "#D7141E" : "#71685F" }}>
                            {typeof st.aqi === "number" ? st.aqi : "Unavailable"}
                          </strong>
                        </td>
                        <td>
                          <span className="civiq-badge" style={{ background: tier.bg, color: tier.fg, borderColor: tier.border }}>
                            {st.category}
                          </span>
                        </td>
                        <td>{st.mainPollutant || "—"}</td>
                        <td>{st.pollutants?.["PM2.5"]?.avg ?? "—"}</td>
                        <td>{st.pollutants?.PM10?.avg ?? "—"}</td>
                        <td>{st.pollutants?.NO2?.avg ?? "—"}</td>
                        <td style={{ fontSize: "0.78rem", color: "#71685F", whiteSpace: "nowrap" }}>
                          {st.updatedAt || "—"}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* City-to-City Comparison Panel */}
        <AqiComparisonPanel allCities={catalogue.cities} getTierStyle={getTierStyle} />

        {/* Official CPCB AQI Scale + Health Advisories */}
        <section>
          <SectionHeading
            kicker="CPCB National Standard"
            title="AQI Severity Scale & Health Advisories"
            description="Official Central Pollution Control Board (CPCB) six-band National Air Quality Index classification used for ground-station cities. CAMS atmospheric model locations display US EPA AQI (0–500) separately."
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
                  <strong style={{ fontSize: "0.95rem", color: "#171717" }}>
                    AQI {tier.range}
                  </strong>
                </div>
                <p style={{ fontSize: "0.86rem", color: "#71685F", lineHeight: 1.55 }}>
                  {tier.impact}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
