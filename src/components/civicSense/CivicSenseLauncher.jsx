"use client";

import React, { useEffect, useState } from "react";
import { CivicSenseIcon } from "./CivicSenseIcon";

const JABS = [
  "Got a forward? Check it with me first.",
  "Read the affidavit, not the forward.",
  "Ask before you share.",
  "Your uncle's forward, fact-checked.",
  "Skipped civics class? Ask me.",
];

export default function CivicSenseLauncher({ isOpen, onToggle }) {
  // first line on the server, a random one after mount (no hydration mismatch)
  const [jab, setJab] = useState(JABS[0]);
  const [peekClosed, setPeekClosed] = useState(false);
  useEffect(() => {
    setJab(JABS[Math.floor(Math.random() * JABS.length)]);
  }, []);

  return (
    <div className={`cs-launcher-row ${isOpen ? "is-open" : ""}`}>
      {!isOpen && !peekClosed && (
        <div className="cs-peek">
          <button type="button" className="cs-peek-body" onClick={onToggle}>
            <span className="cs-peek-name">Civic Sense</span>
            <span>{jab}</span>
          </button>
          <button
            type="button"
            className="cs-peek-dismiss"
            aria-label="Hide message"
            onClick={() => setPeekClosed(true)}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>
      )}
      <button
        type="button"
        className="cs-launcher-circle"
        aria-expanded={isOpen}
        aria-label={isOpen ? "Close Civic Sense chat" : "Chat with Civic Sense"}
        onClick={onToggle}
      >
        {isOpen ? (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        ) : (
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 4v-4h0A1.5 1.5 0 0 1 4 14.5z" />
            <path d="M9 9.5h6M9 12.5h3.5" strokeLinecap="round" />
          </svg>
        )}
        {!isOpen && <CivicSenseIcon size={20} className="cs-launcher-badge" />}
      </button>
    </div>
  );
}
