"use client";

import React, { useState } from "react";
import { HISTORICAL_SOURCES, HISTORY_IMAGES } from "@/data/historyMedia";

export function SourceReferenceSection({ sourceIds = [], customSources = [], title = "Sources & References" }) {
  const [expandedId, setExpandedId] = useState(null);

  const resolved = [
    ...sourceIds.map((id) => HISTORICAL_SOURCES.find((s) => s.id === id)).filter(Boolean),
    ...customSources.map((s, idx) => ({
      id: `custom-${idx}-${s.institution}`,
      institution: s.institution,
      title: s.title,
      year: s.year || "Archive Record",
      supports: s.supports || "Primary institutional reference supporting historical event/statistic.",
      url: s.url,
    })),
  ];

  // Deduplicate by institution + title
  const seen = new Set();
  const sources = resolved.filter((s) => {
    const key = `${s.institution}|${s.title}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });

  if (sources.length === 0) return null;

  return (
    <div className="hist-source-panel">
      <div className="hist-source-header">
        <span className="hist-source-kicker">{title}</span>
        <span className="hist-source-count">{sources.length} Official Reference{sources.length > 1 ? "s" : ""}</span>
      </div>

      <div className="hist-source-grid">
        {sources.map((src) => {
          const isOpen = expandedId === src.id;
          return (
            <div key={src.id} className="hist-source-card">
              <div className="hist-source-top">
                <div>
                  <div className="hist-source-inst">{src.institution}</div>
                  <div className="hist-source-title">{src.title}</div>
                  {src.year && <span className="hist-source-year">Reference Year: {src.year}</span>}
                </div>
              </div>

              <div className="hist-source-actions">
                <button
                  type="button"
                  className="hist-source-toggle"
                  aria-expanded={isOpen}
                  onClick={() => setExpandedId(isOpen ? null : src.id)}
                >
                  {isOpen ? "Hide Details" : "What This Supports"}
                </button>
                {src.url && (
                  <a
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hist-source-link"
                  >
                    <span>View Source</span>
                    <span aria-hidden="true">&#8599;</span>
                  </a>
                )}
              </div>

              {isOpen && <p className="hist-source-explain">{src.supports}</p>}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function ArchivalPhotoCard({ imageKey, fallbackLabel = "Archival photograph", compact = false }) {
  const media = imageKey ? HISTORY_IMAGES[imageKey] : null;

  if (!media) {
    return (
      <figure className={`hist-photo-card is-placeholder ${compact ? "is-compact" : ""}`}>
        <div className="hist-photo-placeholder">
          <span className="hist-photo-ph-tag">Neutral Archive Placeholder</span>
          <strong className="hist-photo-ph-title">{fallbackLabel}</strong>
          <span className="hist-photo-ph-sub">
            No open-licensed photograph retained in archive to preserve strict copyright compliance.
          </span>
        </div>
      </figure>
    );
  }

  return (
    <figure className={`hist-photo-card ${compact ? "is-compact" : ""}`}>
      <div className="hist-photo-frame">
        <img
          src={media.src}
          alt={media.caption}
          className="hist-photo-img"
        />
      </div>
      <figcaption className="hist-photo-caption">
        <p className="hist-photo-desc">{media.caption}</p>
        <div className="hist-photo-meta">
          <span>
            <strong>Credit:</strong> {media.creator} &bull; <strong>License:</strong> {media.license}
          </span>
          <a
            href={media.originalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hist-photo-link"
          >
            {media.sourceName} &#8599;
          </a>
        </div>
      </figcaption>
    </figure>
  );
}
