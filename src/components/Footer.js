"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CiviqLogo, CloseIcon } from "./Icons";

const MODAL_CONTENT = {
  contact: {
    title: "Contact CIVIQ Editorial & Research Desk",
    body: "CIVIQ is an independent civic intelligence prototype focused on neutral, fact-first public data presentation. For dataset corrections, academic collaborations, or civic education inquiries, reach our editorial desk at research@civiq.in (illustrative contact).",
  },
  privacy: {
    title: "Privacy Policy (Prototype Notice)",
    body: "This CIVIQ frontend demonstration does not collect, store, or transmit personal data to any external server or database. Form interactions on Login, Signup, and CIVIQ Assistant run strictly in your local browser session for demonstration purposes.",
  },
  terms: {
    title: "Terms & Conditions",
    body: "All figures, leader profiles, promise tracking indicators, and rankings presented on this frontend platform include illustrative mock data alongside public civic frameworks. Always verify official statistics with primary Government of India publications such as MoSPI, ECI, and RBI.",
  },
};

export default function Footer() {
  const [activePolicy, setActivePolicy] = useState(null);

  return (
    <>
      <footer className="civiq-footer">
        <div className="civiq-container">
          <div className="footer-grid">
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "0.7rem", marginBottom: "0.9rem" }}>
                <CiviqLogo size={38} />
                <div>
                  <div style={{ fontSize: "1.35rem", fontWeight: 900, color: "#FFFFFF", letterSpacing: "-0.02em", lineHeight: 1.05 }}>
                    CIVIQ
                  </div>
                  <div style={{ fontSize: "0.72rem", color: "rgba(255,255,255,0.68)", fontWeight: 600 }}>
                    Understand India. Decide Better.
                  </div>
                </div>
              </div>
              <p style={{ fontSize: "0.9rem", color: "rgba(255,255,255,0.74)", maxWidth: "330px", lineHeight: 1.6, marginBottom: "1rem" }}>
                India&apos;s independent civic intelligence and national data research interface built for neutral, accessible democratic literacy.
              </p>
              <span
                style={{
                  display: "inline-block",
                  padding: "0.35rem 0.85rem",
                  borderRadius: "999px",
                  background: "rgba(212, 160, 23, 0.16)",
                  border: "1px solid rgba(212, 160, 23, 0.4)",
                  color: "#F3CE68",
                  fontSize: "0.82rem",
                  fontWeight: 800,
                  fontStyle: "italic",
                }}
              >
                Facts. Not Opinions.
              </span>
            </div>

            <div>
              <div className="footer-heading">Explore</div>
              <ul className="footer-links">
                <li><Link href="/dashboard">National Dashboard</Link></li>
                <li><Link href="/explore">Explore India</Link></li>
                <li><Link href="/map">Interactive India Map</Link></li>
                <li><Link href="/ranking">Global Rankings</Link></li>
                <li><Link href="/history">History (1947–2026)</Link></li>
                <li><Link href="/assistant">CIVIQ Assistant</Link></li>
              </ul>
            </div>

            <div>
              <div className="footer-heading">Politics &amp; Law</div>
              <ul className="footer-links">
                <li><Link href="/constitution">Constitution Overview</Link></li>
                <li><Link href="/constitution-book">Constitution Book</Link></li>
                <li><Link href="/ruling-pm">Current Government</Link></li>
                <li><Link href="/politics">Political Parties</Link></li>
                <li><Link href="/comparison">Politician Comparison</Link></li>
                <li><Link href="/manifesto">Manifestos</Link></li>
                <li><Link href="/promises">Promises Tracker</Link></li>
              </ul>
            </div>

            <div>
              <div className="footer-heading">Platform &amp; Governance</div>
              <ul className="footer-links">
                <li><Link href="/about">About CIVIQ</Link></li>
                <li><Link href="/sources">Data Sources</Link></li>
                <li><Link href="/faq">FAQ</Link></li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActivePolicy("contact")}
                    style={{ background: "none", border: "none", padding: 0, color: "rgba(255,255,255,0.78)", cursor: "pointer", textAlign: "left" }}
                  >
                    Contact
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActivePolicy("privacy")}
                    style={{ background: "none", border: "none", padding: 0, color: "rgba(255,255,255,0.78)", cursor: "pointer", textAlign: "left" }}
                  >
                    Privacy Policy
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActivePolicy("terms")}
                    style={{ background: "none", border: "none", padding: 0, color: "rgba(255,255,255,0.78)", cursor: "pointer", textAlign: "left" }}
                  >
                    Terms &amp; Conditions
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <div>© {new Date().getFullYear()} CIVIQ Civic Intelligence Platform. Non-partisan educational UI.</div>
            <div>
              <strong style={{ color: "#F3CE68" }}>Facts. Not Opinions.</strong> &bull; Illustrative mock data clearly marked for frontend demonstration.
            </div>
          </div>
        </div>
      </footer>

      {activePolicy && (
        <div className="civiq-modal-backdrop" onClick={() => setActivePolicy(null)} role="dialog" aria-modal="true">
          <div className="civiq-modal-box" onClick={(e) => e.stopPropagation()} style={{ padding: "1.75rem", maxWidth: "520px" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "0.9rem" }}>
              <h3 className="civiq-h3">{MODAL_CONTENT[activePolicy].title}</h3>
              <button
                type="button"
                onClick={() => setActivePolicy(null)}
                aria-label="Close"
                style={{
                  border: "1px solid var(--civiq-border)",
                  background: "var(--civiq-cream)",
                  borderRadius: "8px",
                  width: 34,
                  height: 34,
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                }}
              >
                <CloseIcon size={16} />
              </button>
            </div>
            <p style={{ color: "var(--civiq-text-muted)", fontSize: "0.95rem", lineHeight: 1.65 }}>
              {MODAL_CONTENT[activePolicy].body}
            </p>
            <div style={{ marginTop: "1.35rem", display: "flex", justifyContent: "flex-end" }}>
              <button type="button" className="btn-primary btn-sm" onClick={() => setActivePolicy(null)}>
                Understood
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
