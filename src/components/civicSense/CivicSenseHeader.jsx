"use client";

import React, { useEffect, useRef, useState } from "react";
import { CivicSenseIcon } from "./CivicSenseIcon";

export default function CivicSenseHeader({
  isAvailable,
  responseDepth,
  onToggleDepth,
  onNewConversation,
  onClose,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuWrapRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return;
    const handleOutside = (e) => {
      if (menuWrapRef.current && !menuWrapRef.current.contains(e.target)) setMenuOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, [menuOpen]);

  return (
    <header className="cs-header">
      <div className="cs-header-left">
        <span className="cs-header-avatar">
          <CivicSenseIcon size={40} />
          <span className={`cs-status-dot ${isAvailable ? "is-online" : ""}`} aria-hidden="true" />
        </span>
        <div className="cs-header-titles">
          <h2 className="cs-header-title">Civic Sense</h2>
          <p className="cs-header-subtitle">
            {isAvailable ? "Online · I bring receipts" : "Offline · even I need a break"}
          </p>
        </div>
      </div>

      <div className="cs-header-actions">
        <div className="cs-menu-wrap" ref={menuWrapRef}>
          <button
            type="button"
            className="cs-menu-trigger"
            aria-label="Civic Sense options"
            aria-haspopup="menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <circle cx="5.5" cy="12" r="1.8" />
              <circle cx="12" cy="12" r="1.8" />
              <circle cx="18.5" cy="12" r="1.8" />
            </svg>
          </button>

          {menuOpen && (
            <div className="cs-menu-dropdown" role="menu">
              <button
                type="button"
                className="cs-menu-item"
                role="menuitem"
                onClick={() => {
                  setMenuOpen(false);
                  onNewConversation();
                }}
              >
                Start over
              </button>
              <button
                type="button"
                className="cs-menu-item"
                role="menuitem"
                onClick={() => {
                  onToggleDepth();
                  setMenuOpen(false);
                }}
              >
                {responseDepth === "concise" ? "Give me the long version" : "Give me the short version"}
              </button>
            </div>
          )}
        </div>

        {onClose && (
          <button type="button" className="cs-menu-trigger" aria-label="Close Civic Sense" onClick={onClose}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>
    </header>
  );
}
