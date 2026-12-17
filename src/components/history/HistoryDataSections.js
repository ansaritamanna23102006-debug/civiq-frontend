"use client";

import React, { useMemo, useState } from "react";
import {
  DEFENCE_MILESTONES,
  ECONOMIC_CHARTS,
  ECONOMIC_ERAS,
  EDUCATION_MILESTONES,
  HEALTHCARE_CHARTS,
  INFRASTRUCTURE_CHARTS,
  LITERACY_SERIES,
  MAJOR_NATIONAL_EVENTS,
  POPULATION_CHARTS,
  SCIENCE_TECH_TIMELINE,
  SOCIAL_DEV_HIGHLIGHTS,
} from "@/data/historyStatsData";
import InteractiveHistoryChart from "./HistoryCharts";
import { ArchivalPhotoCard, SourceReferenceSection } from "./HistoryShared";

const ARCHIVE_CATEGORIES = [
  "All",
  "Politics",
  "Democracy",
  "Geography",
  "Economy",
  "Constitution",
  "Defence",
  "Education",
  "Healthcare",
  "Science",
  "Technology",
  "Infrastructure",
  "International Relations",
];

const ARCHIVE_DECADES = ["All", "1940s", "1950s", "1960s", "1970s", "1980s", "1990s", "2000s", "2010s", "2020s"];

export function EconomySection() {
  const [selectedChartId, setSelectedChartId] = useState(ECONOMIC_CHARTS[0].id);
  const [selectedEcoEra, setSelectedEcoEra] = useState(ECONOMIC_ERAS[0].range);

  const activeChart = ECONOMIC_CHARTS.find((c) => c.id === selectedChartId) || ECONOMIC_CHARTS[0];
  const activeEra = ECONOMIC_ERAS.find((e) => e.range === selectedEcoEra) || ECONOMIC_ERAS[0];

  return (
    <section id="economic-history" className="hist-section">
      <div className="hist-sec-heading">
        <div>
          <div className="civiq-kicker">Section 9 &bull; Planning to Digital Scale</div>
          <h2 className="civiq-h2">India&rsquo;s Economic Transformation</h2>
          <p className="civiq-lead" style={{ fontSize: "0.95rem", marginTop: "0.35rem" }}>
            Nominal USD size and constant-price Real GDP growth are presented separately with base-year methodology notes.
          </p>
        </div>
      </div>

      {/* 7 Economic Era Tabs */}
      <div className="hist-era-subtabs" role="tablist" aria-label="Economic transformation phases">
        {ECONOMIC_ERAS.map((era) => (
          <button
            key={era.range}
            type="button"
            role="tab"
            aria-selected={selectedEcoEra === era.range}
            className={`civiq-tab ${selectedEcoEra === era.range ? "active" : ""}`}
            onClick={() => setSelectedEcoEra(era.range)}
          >
            {era.range}
          </button>
        ))}
      </div>

      <div className="hist-eco-grid">
        <div className="civiq-card-cream">
          <span className="civiq-badge civiq-badge-gold" style={{ marginBottom: "0.5rem" }}>
            {activeEra.range}
          </span>
          <h3 className="civiq-h3" style={{ marginBottom: "0.55rem" }}>{activeEra.title}</h3>
          <ul className="hist-bullet-list">
            {activeEra.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </div>

        <ArchivalPhotoCard imageKey="ev-rbi" fallbackLabel="Reserve Bank of India" compact />
      </div>

      {/* Interactive Economic Metric Switcher */}
      <div style={{ marginTop: "1.35rem" }}>
        <div className="hist-map-years" role="tablist" aria-label="Economic indicators">
          {ECONOMIC_CHARTS.map((c) => (
            <button
              key={c.id}
              type="button"
              role="tab"
              aria-selected={c.id === activeChart.id}
              onClick={() => setSelectedChartId(c.id)}
              className={`hist-year-chip ${c.id === activeChart.id ? "active" : ""}`}
            >
              {c.title.split("(")[0].trim()}
            </button>
          ))}
        </div>

        <InteractiveHistoryChart chart={activeChart} />
      </div>

      <SourceReferenceSection sourceIds={["mospi", "rbi", "worldbank-india", "finmin"]} />
    </section>
  );
}

export function EducationAndPopulationSection() {
  const [litChartIdx, setLitChartIdx] = useState(0);
  const [popChartIdx, setPopChartIdx] = useState(0);

  return (
    <>
      <section id="literacy-education" className="hist-section">
        <div className="hist-sec-heading">
          <div>
            <div className="civiq-kicker">Section 10 &bull; Official Census 1951–2011</div>
            <h2 className="civiq-h2">The Growth of Education in India</h2>
            <p className="civiq-lead" style={{ fontSize: "0.95rem", marginTop: "0.35rem" }}>
              Completed decadal Census literacy expanded fourfold from 18.33% (1951) to 74.04% (2011). No post-2011 Census figure exists yet.
            </p>
          </div>
        </div>

        <div className="hist-era-subtabs">
          {LITERACY_SERIES.map((c, idx) => (
            <button
              key={c.id}
              type="button"
              className={`civiq-tab ${litChartIdx === idx ? "active" : ""}`}
              onClick={() => setLitChartIdx(idx)}
            >
              {idx === 0 ? "Overall, Male & Female Literacy" : "Rural vs Urban Literacy"}
            </button>
          ))}
        </div>

        <InteractiveHistoryChart chart={LITERACY_SERIES[litChartIdx]} />

        <div className="hist-milestone-grid" style={{ marginTop: "1.25rem" }}>
          {EDUCATION_MILESTONES.map((m) => (
            <div key={m.title} className="hist-aspect-card">
              <strong style={{ color: "var(--civiq-red)", fontSize: "0.82rem" }}>{m.year}</strong>
              <h4 style={{ marginTop: "0.18rem" }}>{m.title}</h4>
              <p>{m.detail}</p>
            </div>
          ))}
        </div>

        <div style={{ marginTop: "1.15rem" }}>
          <ArchivalPhotoCard imageKey="ev-iit-kgp" fallbackLabel="IIT Kharagpur" />
        </div>
      </section>

      <section id="population-journey" className="hist-section">
        <div className="hist-sec-heading">
          <div>
            <div className="civiq-kicker">Section 11 &bull; Demographic Transition</div>
            <h2 className="civiq-h2">India&rsquo;s Population Journey</h2>
            <p className="civiq-lead" style={{ fontSize: "0.95rem", marginTop: "0.35rem" }}>
              Distinguishing completed Census headcounts (1951: 36.11 Cr to 2011: 121.09 Cr) from UN/WDI demographic estimates.
            </p>
          </div>
        </div>

        <div className="hist-era-subtabs">
          {POPULATION_CHARTS.map((c, idx) => (
            <button
              key={c.id}
              type="button"
              className={`civiq-tab ${popChartIdx === idx ? "active" : ""}`}
              onClick={() => setPopChartIdx(idx)}
            >
              {idx === 0 ? "Census Population (1951–2011)" : idx === 1 ? "Density & Sex Ratio" : "Fertility Decline (WDI)"}
            </button>
          ))}
        </div>

        <InteractiveHistoryChart chart={POPULATION_CHARTS[popChartIdx]} />
      </section>
    </>
  );
}

export function HealthcareDefenceScienceInfraSection() {
  const [healthIdx, setHealthIdx] = useState(0);
  const [infraIdx, setInfraIdx] = useState(0);

  return (
    <>
      <section id="healthcare-evolution" className="hist-section">
        <div className="hist-sec-heading">
          <div>
            <div className="civiq-kicker">Section 12 &bull; Public Health Outcomes</div>
            <h2 className="civiq-h2">India&rsquo;s Healthcare Evolution</h2>
            <p className="civiq-lead" style={{ fontSize: "0.95rem", marginTop: "0.35rem" }}>
              From Bhore Committee Primary Health Centres to polio eradication (2014), Ayushman Bharat, CoWIN COVID-19 vaccination, and eSanjeevani telemedicine.
            </p>
          </div>
        </div>

        <div className="hist-era-subtabs">
          {HEALTHCARE_CHARTS.map((c, idx) => (
            <button
              key={c.id}
              type="button"
              className={`civiq-tab ${healthIdx === idx ? "active" : ""}`}
              onClick={() => setHealthIdx(idx)}
            >
              {idx === 0 ? "Life Expectancy & Infant Mortality" : "Maternal Mortality & Immunisation"}
            </button>
          ))}
        </div>

        <InteractiveHistoryChart chart={HEALTHCARE_CHARTS[healthIdx]} />

        <div className="hist-aspect-grid" style={{ marginTop: "1.15rem" }}>
          <div className="hist-aspect-card">
            <h4>Public Health Architecture</h4>
            <p>
              Primary Health Centres scaled rural maternal care from the 1950s onward, accelerated via Universal Immunisation (1985), National Rural Health Mission (2005), WHO Polio-Free certification (2014), and Ayushman Bharat (2018).
            </p>
          </div>
          <ArchivalPhotoCard imageKey="ev-covid-vax" fallbackLabel="National COVID-19 Vaccination Drive" compact />
        </div>
      </section>

      <section id="defence-journey" className="hist-section">
        <div className="hist-sec-heading">
          <div>
            <div className="civiq-kicker">Section 13 &bull; Security &amp; Indigenous Capability</div>
            <h2 className="civiq-h2">India&rsquo;s Defence Journey</h2>
            <p className="civiq-lead" style={{ fontSize: "0.95rem", marginTop: "0.35rem" }}>
              Factual chronicle of territorial defence conflicts, strategic deterrence milestones, and domestic aerospace &amp; naval engineering.
            </p>
          </div>
        </div>

        <div className="hist-milestone-grid" style={{ marginBottom: "1.25rem" }}>
          {DEFENCE_MILESTONES.map((d) => (
            <div key={d.title} className="hist-aspect-card">
              <strong style={{ color: "var(--civiq-red)", fontSize: "0.82rem" }}>{d.year}</strong>
              <h4 style={{ marginTop: "0.18rem" }}>{d.title}</h4>
              <p>{d.detail}</p>
            </div>
          ))}
        </div>

        <div className="hist-photo-grid-4">
          <ArchivalPhotoCard imageKey="ev-1971-surrender" compact />
          <ArchivalPhotoCard imageKey="ev-kargil" compact />
          <ArchivalPhotoCard imageKey="ev-tejas" compact />
          <ArchivalPhotoCard imageKey="ev-ins-vikrant" compact />
        </div>

        <SourceReferenceSection sourceIds={["pib", "nai"]} />
      </section>

      <section id="science-technology" className="hist-section">
        <div className="hist-sec-heading">
          <div>
            <div className="civiq-kicker">Section 14 &bull; Space, Computing &amp; Digital Stack</div>
            <h2 className="civiq-h2">India&rsquo;s Scientific and Technological Journey</h2>
            <p className="civiq-lead" style={{ fontSize: "0.95rem", marginTop: "0.35rem" }}>
              Tracing India&rsquo;s scientific institutions from the 1948 Atomic Energy Commission to Chandrayaan-3, Aditya-L1, UPI, and Axiom Mission 4 (2025).
            </p>
          </div>
        </div>

        <div className="hist-photo-grid-4" style={{ marginBottom: "1.25rem" }}>
          <ArchivalPhotoCard imageKey="ev-aryabhata" compact />
          <ArchivalPhotoCard imageKey="ev-rakesh-sharma" compact />
          <ArchivalPhotoCard imageKey="ev-mangalyaan" compact />
          <ArchivalPhotoCard imageKey="ev-chandrayaan-3" compact />
          <ArchivalPhotoCard imageKey="ev-aditya-l1" compact />
          <ArchivalPhotoCard imageKey="ev-shukla-ax4" compact />
          <ArchivalPhotoCard imageKey="ev-chandrayaan-1" compact />
          <ArchivalPhotoCard imageKey="ev-upi" compact />
        </div>

        <div className="hist-timeline-rail">
          {SCIENCE_TECH_TIMELINE.map((st) => (
            <div key={`${st.year}-${st.title}`} className="hist-rail-item civiq-card">
              <strong style={{ color: "var(--civiq-red)", fontSize: "0.86rem" }}>{st.year}</strong>
              <h4 style={{ fontSize: "0.96rem", margin: "0.2rem 0 0.3rem", color: "var(--civiq-charcoal)" }}>{st.title}</h4>
              <p style={{ fontSize: "0.85rem", color: "var(--civiq-text-muted)", lineHeight: 1.55 }}>{st.detail}</p>
            </div>
          ))}
        </div>

        <SourceReferenceSection sourceIds={["isro", "pib"]} />
      </section>

      <section id="infrastructure-society" className="hist-section">
        <div className="hist-sec-heading">
          <div>
            <div className="civiq-kicker">Sections 15 &amp; 16 &bull; Physical Assets &amp; Human Progress</div>
            <h2 className="civiq-h2">Building Modern India &amp; Social Development</h2>
          </div>
        </div>

        <div className="hist-era-subtabs">
          {INFRASTRUCTURE_CHARTS.map((c, idx) => (
            <button
              key={c.id}
              type="button"
              className={`civiq-tab ${infraIdx === idx ? "active" : ""}`}
              onClick={() => setInfraIdx(idx)}
            >
              {idx === 0 ? "Highways & Rail Electrification" : "Renewable Energy Capacity"}
            </button>
          ))}
        </div>

        <InteractiveHistoryChart chart={INFRASTRUCTURE_CHARTS[infraIdx]} />

        <div className="hist-photo-grid-4" style={{ marginTop: "1.25rem", marginBottom: "1.25rem" }}>
          <ArchivalPhotoCard imageKey="ev-bhakra-dam" compact />
          <ArchivalPhotoCard imageKey="ev-golden-quad" compact />
          <ArchivalPhotoCard imageKey="ev-delhi-metro" compact />
          <ArchivalPhotoCard imageKey="ev-parliament-new" compact />
        </div>

        <h3 className="civiq-h3" style={{ marginBottom: "0.75rem" }}>The Development of Indian Society</h3>
        <div className="hist-milestone-grid">
          {SOCIAL_DEV_HIGHLIGHTS.map((item) => (
            <div key={item.topic} className="hist-aspect-card">
              <h4>{item.topic}</h4>
              <p>{item.detail}</p>
            </div>
          ))}
        </div>

        <SourceReferenceSection sourceIds={["niti", "census-india", "indiacode"]} />
      </section>
    </>
  );
}

export function MajorNationalEventsSection() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [decade, setDecade] = useState("All");

  const filteredEvents = useMemo(() => {
    const q = search.trim().toLowerCase();
    return MAJOR_NATIONAL_EVENTS.filter((ev) => {
      if (category !== "All" && ev.category !== category) return false;
      if (decade !== "All") {
        const startDecade = parseInt(decade, 10);
        if (ev.year < startDecade || ev.year >= startDecade + 10) return false;
      }
      if (!q) return true;
      return (
        String(ev.year).includes(q) ||
        ev.title.toLowerCase().includes(q) ||
        ev.description.toLowerCase().includes(q) ||
        ev.category.toLowerCase().includes(q)
      );
    });
  }, [search, category, decade]);

  // Event Category Distribution Chart Data
  const distributionChart = useMemo(() => {
    const counts = new Map();
    MAJOR_NATIONAL_EVENTS.forEach((ev) => counts.set(ev.category, (counts.get(ev.category) || 0) + 1));
    const entries = [...counts.entries()];
    return {
      id: "event-distribution",
      title: "Archive Event Distribution Across Constitutional, Scientific & Civic Domains",
      kind: "grouped-bar",
      description: "Count of documented historical events per civic category in this verified archive (1947–2025).",
      xLabel: "Category",
      yUnit: "Events",
      methodology: "Exact tally of verified historical archive records curated across 1947–2025 milestones.",
      sourceId: "nai",
      series: [
        {
          name: "Documented Events",
          color: "#A80F19",
          data: entries.map(([label, value]) => ({ label, value })),
        },
      ],
    };
  }, []);

  return (
    <section id="events-archive" className="hist-section">
      <div className="hist-sec-heading">
        <div>
          <div className="civiq-kicker">Section 17 &bull; Searchable Historical Registry (1947–2025)</div>
          <h2 className="civiq-h2">Major National Events Archive</h2>
          <p className="civiq-lead" style={{ fontSize: "0.95rem", marginTop: "0.35rem" }}>
            Search or filter historical milestones across year, decade, and category with direct institutional citations.
          </p>
        </div>
      </div>

      <InteractiveHistoryChart chart={distributionChart} />

      <div className="hist-filter-panel civiq-card" style={{ marginTop: "1.25rem", marginBottom: "1.25rem" }}>
        <div className="hist-filter-controls">
          <input
            type="search"
            aria-label="Search historical events by title, description, or year"
            className="civiq-input"
            placeholder="Search year or keyword (e.g. 1991, Chandrayaan, Constitution)"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ flex: "1 1 250px" }}
          />
          <select
            aria-label="Filter by decade"
            className="civiq-select"
            value={decade}
            onChange={(e) => setDecade(e.target.value)}
            style={{ width: "auto", minWidth: 140 }}
          >
            {ARCHIVE_DECADES.map((d) => (
              <option key={d} value={d}>
                {d === "All" ? "All Decades" : d}
              </option>
            ))}
          </select>
        </div>

        <div className="hist-map-years" style={{ marginTop: "0.75rem", marginBottom: 0 }}>
          {ARCHIVE_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`hist-year-chip ${category === cat ? "active" : ""}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {filteredEvents.length === 0 ? (
        <div className="civiq-card" style={{ textAlign: "center", padding: "2rem" }}>
          <p style={{ color: "var(--civiq-text-muted)" }}>No archived events match your current filters.</p>
          <button
            type="button"
            className="btn-secondary btn-sm"
            style={{ marginTop: "0.75rem" }}
            onClick={() => {
              setSearch("");
              setCategory("All");
              setDecade("All");
            }}
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="hist-events-grid">
          {filteredEvents.map((ev) => (
            <article key={`${ev.year}-${ev.title}`} className="hist-event-card civiq-card">
              <ArchivalPhotoCard imageKey={ev.imageKey} fallbackLabel={`${ev.date} • ${ev.title}`} compact />

              <div className="hist-event-body">
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.5rem", flexWrap: "wrap" }}>
                  <strong style={{ color: "var(--civiq-red)", fontSize: "0.92rem" }}>{ev.date}</strong>
                  <span className="civiq-badge civiq-badge-gold">{ev.category}</span>
                </div>
                <h3 className="civiq-h3" style={{ marginTop: "0.35rem" }}>{ev.title}</h3>
                <p style={{ fontSize: "0.86rem", color: "var(--civiq-charcoal)", lineHeight: 1.55, marginTop: "0.35rem" }}>
                  {ev.description}
                </p>
                <div className="hist-event-sig">
                  <strong>Historical Significance:</strong> {ev.significance}
                </div>
                <SourceReferenceSection customSources={ev.sources} title="Event Citation" />
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
