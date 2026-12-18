"use client";

import React, { useEffect, useState } from "react";
import { CivicSenseIcon } from "./CivicSenseIcon";

const JABS = [
  "Got a forward? Check it first.",
  "Read the affidavit, not the forward.",
  "Ask before you share.",
  "Your uncle's forward, fact-checked.",
  "Skipped civics class? Ask me.",
];

export default function CivicSenseLauncher({ isOpen, onToggle }) {
  // first line on the server, a random one after mount (no hydration mismatch)
  const [jab, setJab] = useState(JABS[0]);
  useEffect(() => {
    setJab(JABS[Math.floor(Math.random() * JABS.length)]);
  }, []);

  return (
    <div className={`cs-launcher-row ${isOpen ? "is-open" : ""}`}>
      <button
        type="button"
        className="cs-launcher-circle"
        aria-expanded={isOpen}
        aria-label={isOpen ? "Close Civic Sense" : `Open Civic Sense. ${jab}`}
        onClick={onToggle}
      >
        {isOpen ? (
          <span className="cs-launcher-x" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </span>
        ) : (
          <>
            <CivicSenseIcon size={40} />
            <span className="cs-launcher-label" aria-hidden="true">
              <strong>Civic Sense</strong>
              <span>{jab}</span>
            </span>
          </>
        )}
      </button>
    </div>
  );
}
