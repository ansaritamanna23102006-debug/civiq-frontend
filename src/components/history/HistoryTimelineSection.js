"use client";

import React, { useState } from "react";
import { HISTORICAL_ERAS } from "@/data/historyData";
import { ArchivalPhotoCard, SourceReferenceSection } from "./HistoryShared";

const DETAIL_GROUPS = [
  { key: "governance", label: "Politics & Laws" },
  { key: "economy", label: "Economy & Society" },
  { key: "science", label: "Defence, Science & Infra" },
  { key: "balance", label: "Achievements & Challenges" },
];

export default function HistoryTimelineSection() {
  const [selectedId, setSelectedId] = useState(HISTORICAL_ERAS[0].id);
  const [detailTab, setDetailTab] = useState("governance");

  const activeEra = HISTORICAL_ERAS.find((e) => e.id === selectedId) || HISTORICAL_ERAS[0];

  return (
    <section id="india-through-decades" className="hist-section">
      <div className="hist-sec-heading">
        <div>
          <div className="civiq-kicker">Interactive Historical Archive &bull; 9 Eras</div>
          <h2 className="civiq-h2">India Through the Decades</h2>
          <p className="civiq-lead" style={{ fontSize: "0.95rem", marginTop: "0.35rem" }}>
            Select an era to examine governments, constitutional legislation, economic development, education, health, security, and scientific milestones.
          </p>
        </div>
      </div>

      {/* Clickable 9-Era Year Bar */}
      <div className="hist-era-selector" role="tablist" aria-label="Historical eras 1947 to 2026">
        {HISTORICAL_ERAS.map((era, idx) => {
          const active = era.id === activeEra.id;
          return (
            <button
              key={era.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedId(era.id)}
              className={`hist-era-pill ${active ? "active" : ""}`}
            >
              <span className="hist-era-num">Era {idx + 1}</span>
              <strong className="hist-era-range">{era.range}</strong>
              <span className="hist-era-short">{era.title}</span>
            </button>
          );
        })}
      </div>

      {/* Era Dossier Card */}
      <div className="hist-era-dossier">
        <div className="hist-era-top-grid">
          <div className="hist-era-summary">
            <span className="civiq-badge civiq-badge-red" style={{ alignSelf: "flex-start" }}>
              {activeEra.range}
            </span>
            <h3 className="civiq-h2" style={{ fontSize: "clamp(1.3rem, 2.2vw, 1.65rem)" }}>
              {activeEra.title}
            </h3>
            <p className="hist-era-overview">{activeEra.overview}</p>

            <div>
              <div className="hist-mini-label">Prime Ministers &amp; Governments</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }}>
                {activeEra.primeMinisters.map((pm) => (
                  <span key={pm} className="civiq-badge civiq-badge-navy">
                    {pm}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Era Historical Photographs */}
          <div className="hist-era-photos">
            {activeEra.imageKeys.map((key) => (
              <ArchivalPhotoCard key={key} imageKey={key} fallbackLabel={`${activeEra.range} Archive`} compact />
            ))}
          </div>
        </div>

        {/* Era Dossier Aspect Switcher */}
        <div className="hist-era-subtabs" role="tablist" aria-label="Era aspects">
          {DETAIL_GROUPS.map((g) => (
            <button
              key={g.key}
              type="button"
              role="tab"
              aria-selected={detailTab === g.key}
              className={`civiq-tab ${detailTab === g.key ? "active" : ""}`}
              onClick={() => setDetailTab(g.key)}
            >
              {g.label}
            </button>
          ))}
        </div>

        {detailTab === "governance" && (
          <div className="hist-aspect-grid">
            <div className="hist-aspect-card">
              <h4>Major Political Developments</h4>
              <p>{activeEra.politicalDevelopments}</p>
            </div>
            <div className="hist-aspect-card">
              <h4>Elections &amp; Political Transitions</h4>
              <p>{activeEra.electionsAndChanges}</p>
            </div>
            <div className="hist-aspect-card">
              <h4>Laws &amp; Constitutional Amendments</h4>
              <p>{activeEra.lawsAndAmendments}</p>
            </div>
            <div className="hist-aspect-card">
              <h4>Geographical &amp; Administrative Changes</h4>
              <p>{activeEra.geographicalChanges}</p>
            </div>
          </div>
        )}

        {detailTab === "economy" && (
          <div className="hist-aspect-grid">
            <div className="hist-aspect-card">
              <h4>GDP &amp; Economic Developments</h4>
              <p>{activeEra.economicDevelopments}</p>
            </div>
            <div className="hist-aspect-card">
              <h4>Education &amp; Literacy</h4>
              <p>{activeEra.educationAndLiteracy}</p>
            </div>
            <div className="hist-aspect-card">
              <h4>Population Context</h4>
              <p>{activeEra.populationNote}</p>
            </div>
            <div className="hist-aspect-card">
              <h4>Healthcare &amp; Social Development</h4>
              <p>{activeEra.healthcare} {activeEra.socialDevelopment}</p>
            </div>
          </div>
        )}

        {detailTab === "science" && (
          <div className="hist-aspect-grid">
            <div className="hist-aspect-card">
              <h4>Defence &amp; International Relations</h4>
              <p>{activeEra.defenceAndRelations}</p>
            </div>
            <div className="hist-aspect-card">
              <h4>Science &amp; Technology</h4>
              <p>{activeEra.scienceAndTech}</p>
            </div>
            <div className="hist-aspect-card" style={{ gridColumn: "1 / -1" }}>
              <h4>Infrastructure Expansion</h4>
              <p>{activeEra.infrastructure}</p>
            </div>
          </div>
        )}

        {detailTab === "balance" && (
          <div className="hist-aspect-grid">
            <div className="hist-aspect-card">
              <h4>Major Achievements</h4>
              <ul className="hist-bullet-list">
                {activeEra.achievements.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="hist-aspect-card">
              <h4>Major Challenges</h4>
              <ul className="hist-bullet-list">
                {activeEra.challenges.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        )}

        <SourceReferenceSection sourceIds={activeEra.sourceIds} title={`Sources & References (${activeEra.range})`} />
      </div>
    </section>
  );
}
