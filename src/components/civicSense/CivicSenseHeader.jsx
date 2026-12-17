"use client";

import React, { useEffect, useRef, useState } from "react";
import { CivicSenseIcon } from "./CivicSenseIcon";

export default function CivicSenseHeader({
  isAvailable,
  responseDepth,
  onToggleDepth,
  onNewConversation,
  onClearConversation,
  onClose,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuWrapRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return;
    const handleOutside = (e) => {
      if (menuWrapRef.current && !menuWrapRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, [menuOpen]);

  return (
    <header className="cs-header">
      <div className="cs-header-left">
        <CivicSenseIcon size={40} variant="badge" className="cs-header-logo" />
        <div className="cs-header-titles">
          <h2 className="cs-header-title">CIVIC SENSE</h2>
          <div className="cs-header-subrow">
            <span className="cs-header-subtitle">Your AI Guide to Understanding India.</span>
            {isAvailable && (
              <span
                className="cs-status-dot"
                title="Civic Sense AI service is available"
                aria-label="Service available"
              />
            )}
          </div>
        </div>
      </div>

      <div className="cs-menu-wrap" ref={menuWrapRef}>
        <button
          type="button"
          className="cs-menu-trigger"
          aria-label="Civic Sense menu"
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
              New conversation
            </button>
            <button
              type="button"
              className="cs-menu-item"
              role="menuitem"
              onClick={() => {
                setMenuOpen(false);
                onClearConversation();
              }}
            >
              Clear conversation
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
              {responseDepth === "concise"
                ? "Switch to Detailed answers"
                : "Switch to Concise answers"}
            </button>
            <div className="cs-menu-divider" />
            <button
              type="button"
              className="cs-menu-item cs-menu-item-danger"
              role="menuitem"
              onClick={() => {
                setMenuOpen(false);
                onClose();
              }}
            >
              Close chatbot
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
