"use client";

import React, { memo } from "react";
import { BookOpenIcon } from "@/components/Icons";

/** Dignified Ashoka Lion Capital & Chakra pedestal illustration in antique bronze-gold */
export function AshokaEmblem() {
  return (
    <svg width="58" height="62" viewBox="0 0 64 68" fill="none" aria-hidden="true">
      {/* Standing lions silhouette */}
      <g stroke="#8E6420" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round">
        {/* Center Lion */}
        <path d="M26 24 C25 18 27 11 32 10 C37 11 39 18 38 24 L37 36 L27 36 Z" fill="#D4AA5A" />
        <circle cx="32" cy="15.5" r="2.2" fill="#FFF7E2" />
        {/* Left Lion */}
        <path d="M26 25 C21 20 18 14 21 12 C24 11 27 15 27 21 L27 36 L22 36 Z" fill="#C49642" />
        {/* Right Lion */}
        <path d="M38 25 C43 20 46 14 43 12 C40 11 37 15 37 21 L37 36 L42 36 Z" fill="#C49642" />
        {/* Abacus */}
        <rect x="19" y="36" width="26" height="9" rx="1.8" fill="#E6C37A" />
        {/* Abacus Ashoka Chakra */}
        <circle cx="32" cy="40.5" r="3.4" fill="#FFF8E8" stroke="#8E6420" strokeWidth="1.2" />
        <path d="M32 37.3V43.7M28.8 40.5H35.2M29.8 38.3L34.2 42.7M34.2 38.3L29.8 42.7" stroke="#8E6420" strokeWidth="0.85" />
        {/* Inverted Lotus Base */}
        <path d="M18 45 C20 53 25 56 32 56 C39 56 44 53 46 45 Z" fill="#C89B49" />
        <path d="M24 45.5 L25 54.5 M32 45.5 L32 56 M40 45.5 L39 54.5" stroke="#8E6420" strokeWidth="1" />
        <line x1="15" y1="58" x2="49" y2="58" stroke="#8E6420" strokeWidth="1.6" />
      </g>
    </svg>
  );
}

/** Traditional red-and-antique-gold ornamental page corner filigree */
export function CornerOrnament({ className }) {
  return (
    <svg className={className} viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <path d="M3 33V12C3 6.5 6.5 3 12 3H33" stroke="#E0A526" strokeWidth="1.4" />
      <path d="M7 27C7 16 16 7 27 7" stroke="#D7141E" strokeWidth="1.2" />
      <path d="M4 17C8 15 11 11 10 6" stroke="#D7141E" strokeWidth="1.15" strokeLinecap="round" />
      <path d="M17 4C15 8 11 11 6 10" stroke="#D7141E" strokeWidth="1.15" strokeLinecap="round" />
      <circle cx="9.5" cy="9.5" r="2.4" fill="#D7141E" stroke="#E0A526" strokeWidth="0.9" />
      <circle cx="15.5" cy="6.5" r="1.1" fill="#E0A526" />
      <circle cx="6.5" cy="15.5" r="1.1" fill="#E0A526" />
    </svg>
  );
}

export function SpeakerIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
      <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
      <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
    </svg>
  );
}

export const LeftFolioContent = memo(function LeftFolioContent({ entry }) {
  const isOmitted = entry.status === "omitted";

  return (
    <div className="cbook-folio cbook-folio-left">
      <div className="cbook-paper-grain" aria-hidden="true" />
      <div className="cbook-ornate-frame cbook-left-frame">
        <CornerOrnament className="cbook-corner cbook-corner-tl" />
        <CornerOrnament className="cbook-corner cbook-corner-tr" />
        <CornerOrnament className="cbook-corner cbook-corner-bl" />
        <CornerOrnament className="cbook-corner cbook-corner-br" />

        <div className="cbook-emblem-block">
          <AshokaEmblem />
          <span className="cbook-motto">सत्यमेव जयते</span>
        </div>

        <div className="cbook-cover-title-block">
          <h2 className="cbook-main-title">
            Constitution
            <br />
            of India
          </h2>
          <div className="cbook-part-subtitle">
            {entry.partLabel} &mdash; {entry.partTitle}
          </div>
          <div className="cbook-small-divider" aria-hidden="true">
            <span />
            <i>&#10022;</i>
            <span />
          </div>
        </div>

        <div className={`cbook-edition-box ${isOmitted ? "is-omitted" : ""}`}>
          <div className="cbook-edition-label">
            {isOmitted ? "Historical Status • Omitted" : "Source Edition Reference"}
          </div>
          <p className="cbook-edition-text">
            {isOmitted
              ? "Marked omitted in the official Constitution of India edition; retained strictly for historical constitutional continuity."
              : "Article-by-Article Constitution Guide (edition as on 10 Sept 2026, updated up to the 106th Amendment Act, 2023)."}
          </p>
        </div>
      </div>
    </div>
  );
});

export const RightFolioContent = memo(function RightFolioContent({ entry, showMobilePart = false }) {
  const isOmitted = entry.status === "omitted";
  const totalChars = (entry.point1?.length || 0) + (entry.point2?.length || 0);
  const densityClass = totalChars > 660 ? "is-very-dense" : totalChars > 460 ? "is-dense" : "";

  return (
    <div className={`cbook-folio cbook-folio-right ${densityClass}`}>
      <div className="cbook-paper-grain" aria-hidden="true" />
      <div className="cbook-ornate-frame cbook-right-frame">
        <CornerOrnament className="cbook-corner cbook-corner-tl" />
        <CornerOrnament className="cbook-corner cbook-corner-tr" />
        <CornerOrnament className="cbook-corner cbook-corner-bl" />
        <CornerOrnament className="cbook-corner cbook-corner-br" />

        <div className="cbook-right-header">
          {showMobilePart && (
            <div className="cbook-mobile-part-kicker">
              {entry.partLabel} &bull; {entry.partTitle}
            </div>
          )}

          <div className={`cbook-article-ribbon ${isOmitted ? "is-omitted" : ""}`}>
            <span className="cbook-ribbon-diamond" aria-hidden="true" />
            <span>
              {entry.number}
              {isOmitted ? " • OMITTED" : ""}
            </span>
            <span className="cbook-ribbon-diamond" aria-hidden="true" />
          </div>

          <h3 className="cbook-article-title">{entry.title}</h3>

          <div className="cbook-ornament-rule" aria-hidden="true">
            <span />
            <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
              <path d="M8 1L10.5 6L8 11L5.5 6L8 1Z" fill="#E0A526" stroke="#D7141E" strokeWidth="0.9" />
              <circle cx="2.5" cy="6" r="1.2" fill="#E0A526" />
              <circle cx="13.5" cy="6" r="1.2" fill="#E0A526" />
            </svg>
            <span />
          </div>
        </div>

        <div className="cbook-article-body">
          <p className="cbook-point-main">{entry.point1}</p>

          <div className={`cbook-context-box ${isOmitted ? "is-omitted" : ""}`}>
            <span className="cbook-context-icon" aria-hidden="true">
              <BookOpenIcon size={15} />
            </span>
            <p className="cbook-context-copy">
              <strong>{isOmitted ? "Editorial Note: " : "Context & Meaning: "}</strong>
              {entry.point2}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
});
