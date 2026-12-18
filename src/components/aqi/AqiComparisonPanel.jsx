"use client";

import React, { useCallback, useEffect, useState } from "react";
import { SectionHeading } from "@/components/UI";
import { compareCitiesAqi } from "@/services/aqiService";

const DEFAULT_COMPARE_CITIES = [
  { city: "Mumbai", state: "MH" },
  { city: "Delhi", state: "DL" },
  { city: "Jaipur", state: "RJ" },
  { city: "Bengaluru", state: "KA" },
];

export default function AqiComparisonPanel({ allCities = [], getTierStyle }) {
  const [selectedList, setSelectedList] = useState(DEFAULT_COMPARE_CITIES);
  const [addCityId, setAddCityId] = useState("");
  const [comparison, setComparison] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadComparison = useCallback(async (citiesToLoad, signal) => {
    if (!citiesToLoad || citiesToLoad.length < 2) return;
    setLoading(true);
    setError(null);
    try {
      const data = await compareCitiesAqi(citiesToLoad, { signal });
      setComparison(data);
    } catch (err) {
      if (signal?.aborted || err?.name === "AbortError" || err?.code === "ABORTED") return;
      setError(err);
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    loadComparison(selectedList, controller.signal);
    return () => controller.abort();
  }, [selectedList, loadComparison]);

  const handleAddCity = () => {
    if (!addCityId || selectedList.length >= 5) return;
    const match = allCities.find((c) => c.id === addCityId);
    if (!match) return;
    const exists = selectedList.some(
      (s) => s.city.toLowerCase() === match.city.toLowerCase() && s.state === match.stateCode
    );
    if (!exists) {
      setSelectedList((prev) => [...prev, { city: match.city, state: match.stateCode }]);
    }
    setAddCityId("");
  };

  const handleRemoveCity = (idx) => {
    if (selectedList.length <= 2) return;
    setSelectedList((prev) => prev.filter((_, i) => i !== idx));
  };

  return (
    <section aria-labelledby="aqi-compare-heading">
      <SectionHeading
        kicker="Cross-City Comparison"
        title="Compare Air Quality Across Indian Cities"
        description="Side-by-side CPCB National AQI (0–500) observations across multiple states. Select 2 to 5 cities."
      />

      <div
        className="civiq-card"
        style={{ display: "flex", flexDirection: "column", gap: "1rem", borderTop: "3px solid #D69A24" }}
      >
        <div
          id="aqi-compare-heading"
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "0.75rem",
          }}
        >
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }}>
            {selectedList.map((item, idx) => (
              <span
                key={`${item.city}-${item.state}-${idx}`}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.4rem",
                  background: "#FFF9F1",
                  border: "1px solid #E8DED2",
                  borderRadius: 9999,
                  padding: "4px 11px",
                  fontSize: "0.8rem",
                  fontWeight: 600,
                  color: "#171717",
                }}
              >
                <span>
                  {item.city} ({item.state})
                </span>
                {selectedList.length > 2 && (
                  <button
                    type="button"
                    aria-label={`Remove ${item.city} from comparison`}
                    onClick={() => handleRemoveCity(idx)}
                    style={{
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      color: "#A80F19",
                      fontWeight: 800,
                      lineHeight: 1,
                    }}
                  >
                    &times;
                  </button>
                )}
              </span>
            ))}
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", flexWrap: "wrap" }}>
            <select
              className="civiq-input"
              style={{ maxWidth: 230, fontSize: "0.83rem" }}
              aria-label="Add city to AQI comparison"
              value={addCityId}
              disabled={selectedList.length >= 5}
              onChange={(e) => setAddCityId(e.target.value)}
            >
              <option value="">
                {selectedList.length >= 5 ? "Max 5 cities reached" : "Add another Indian city..."}
              </option>
              {allCities.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.city}, {c.state} {c.providerSupported ? "" : c.secondaryProviderId ? "(CAMS Model)" : "(Unsupported)"}
                </option>
              ))}
            </select>
            <button
              type="button"
              className="btn-secondary btn-sm"
              disabled={!addCityId || selectedList.length >= 5}
              onClick={handleAddCity}
            >
              Add City
            </button>
            <button
              type="button"
              className="btn-secondary btn-sm"
              onClick={() => setSelectedList(DEFAULT_COMPARE_CITIES)}
            >
              Reset
            </button>
          </div>
        </div>

        {loading ? (
          <div style={{ padding: "1.25rem", color: "#71685F", fontSize: "0.88rem" }}>
            Loading compatible CPCB observations for comparison...
          </div>
        ) : error ? (
          <div style={{ padding: "1rem", background: "#F9E9E7", borderRadius: 10, color: "#8A0B14", fontSize: "0.85rem" }}>
            {error.message || "Unable to load city comparison right now."}
          </div>
        ) : (
          <>
            {comparison?.mixedScales && (
              <div
                style={{
                  padding: "0.75rem 0.9rem",
                  background: "#FBF1D9",
                  border: "1px solid #D69A24",
                  borderRadius: 10,
                  fontSize: "0.8rem",
                  color: "#8A5C00",
                  lineHeight: 1.5,
                }}
              >
                <strong>Scale Separation Notice:</strong> Selected entries combine official CPCB ground-station NAQI (sub-index) and Copernicus CAMS atmospheric model US EPA AQI (&mu;g/m&sup3;). Compare methodologies separately rather than treating them as identical station metrics.
              </div>
            )}

            <div className="civiq-table-wrap">
              <table className="civiq-table">
                <thead>
                  <tr>
                    <th>City &amp; State/UT</th>
                    <th>Source &amp; Freshness</th>
                    <th>AQI Score</th>
                    <th>Category</th>
                    <th>PM2.5</th>
                    <th>PM10</th>
                    <th>NO2</th>
                    <th>O3</th>
                    <th>Observed At</th>
                  </tr>
                </thead>
                <tbody>
                  {(comparison?.cities || []).map((row, idx) => {
                    const aqiVal = row.summary?.aqi;
                    const tier = getTierStyle(row.summary?.category);
                    const isModel = row.providerType === "ATMOSPHERIC_MODEL";
                    const formatPollutant = (p) => {
                      if (!p || p.avg === null || p.avg === undefined) return "—";
                      return p.unit === "µg/m³" ? `${p.avg} µg/m³` : `${p.avg}`;
                    };
                    return (
                      <tr key={`${row.requestedCity}-${idx}`}>
                        <td>
                          <strong style={{ color: "#171717" }}>
                            {row.location?.city || row.requestedCity}
                          </strong>
                          <div style={{ fontSize: "0.75rem", color: "#71685F" }}>
                            {row.location?.state || "India"}
                          </div>
                        </td>
                        <td>
                          <div style={{ fontSize: "0.75rem", fontWeight: 700, color: isModel ? "#8A5C00" : "#171717" }}>
                            {row.locationStatus === "SUPPORTED"
                              ? isModel
                                ? "CAMS Model (US EPA)"
                                : "CPCB Station (NAQI)"
                              : row.locationStatus === "NOT_SUPPORTED"
                                ? "Not Supported"
                                : "Unavailable"}
                          </div>
                          {row.locationStatus === "SUPPORTED" && (
                            <div style={{ fontSize: "0.7rem", color: row.isStale ? "#B45309" : "#71685F", fontWeight: row.isStale ? 700 : 500 }}>
                              {row.isStale ? "Stale Cache" : row.freshness === "CACHED_FRESH" ? "Cached (Fresh)" : "Live"}
                            </div>
                          )}
                        </td>
                        <td>
                          <strong style={{ fontSize: "1.05rem", color: typeof aqiVal === "number" ? "#A80F19" : "#71685F" }}>
                            {typeof aqiVal === "number" ? aqiVal : "Unavailable"}
                          </strong>
                          <div style={{ fontSize: "0.68rem", color: "#71685F" }}>
                            {isModel ? "US EPA AQI" : "CPCB NAQI"}
                          </div>
                        </td>
                        <td>
                          <span
                            className="civiq-badge"
                            style={{ background: tier.bg, color: tier.fg, borderColor: tier.border }}
                          >
                            {row.summary?.category || "Unavailable"}
                          </span>
                        </td>
                        <td>{formatPollutant(row.pollutants?.["PM2.5"])}</td>
                        <td>{formatPollutant(row.pollutants?.PM10)}</td>
                        <td>{formatPollutant(row.pollutants?.NO2)}</td>
                        <td>{formatPollutant(row.pollutants?.O3)}</td>
                        <td style={{ fontSize: "0.78rem", color: "#71685F", whiteSpace: "nowrap" }}>
                          {row.summary?.updatedAt || "—"}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {comparison?.caveats?.length > 0 && (
              <div
                style={{
                  background: "#FFF9F1",
                  border: "1px solid #E8DED2",
                  borderRadius: 10,
                  padding: "0.75rem 0.95rem",
                  fontSize: "0.79rem",
                  color: "#71685F",
                  lineHeight: 1.5,
                }}
              >
                <strong style={{ color: "#171717" }}>Comparison Method &amp; Limitations:</strong>{" "}
                {comparison.caveats.join(" ")}
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
