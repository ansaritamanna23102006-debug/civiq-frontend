"use client";

import React from "react";
import Link from "next/link";

export function CiviqOctagonMark({ size = 34 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <polygon points="13,2 27,2 38,13 38,27 27,38 13,38 2,27 2,13" fill="#9A0E17" />
      <circle cx="20" cy="20" r="8.2" stroke="#FFFFFF" strokeWidth="3.6" fill="none" />
    </svg>
  );
}

export function MailOutlineIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}

export function LockOutlineIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="5" y="11" width="14" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </svg>
  );
}

export function EyeIcon({ hidden }) {
  return hidden ? (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
      <path d="M14.12 14.12a3 3 0 1 1-4.24-4.24" />
      <line x1="2" y1="2" x2="22" y2="22" />
    </svg>
  ) : (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

export default function AuthSplitScene({ children, headingId = "auth-heading" }) {
  return (
    <div className="civiq-login-page">
      <svg
        className="civiq-login-bg-svg"
        viewBox="0 0 1024 576"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <clipPath id="civiqRightSceneClip">
            <polygon points="565,0 1024,0 1024,576 248,576" />
          </clipPath>
          <linearGradient id="civiqLoginSaffron" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F5A645" />
            <stop offset="100%" stopColor="#E48828" />
          </linearGradient>
          <linearGradient id="civiqLoginRed" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8A070E" />
            <stop offset="50%" stopColor="#A60F18" />
            <stop offset="100%" stopColor="#BD1E14" />
          </linearGradient>
        </defs>

        <polygon points="-800,-120 165,576 -800,576" fill="#FCE2C4" opacity="0.5" />
        <polygon points="-800,0 95,576 -800,576" fill="#F9D5AE" opacity="0.38" />

        <image
          href="/images/civiq-login-parliament.jpg"
          x="0"
          y="0"
          width="1024"
          height="576"
          preserveAspectRatio="none"
          clipPath="url(#civiqRightSceneClip)"
        />

        <polygon points="478,0 487,0 179,576 171,576" fill="#FFFDF9" />
        <polygon points="447,0 478,0 171,576 151,576" fill="url(#civiqLoginSaffron)" />
        <polygon points="487,0 566,0 249,576 179,576" fill="url(#civiqLoginRed)" />
      </svg>

      <div className="civiq-login-foreground">
        <Link href="/" className="civiq-login-brand" aria-label="CIVIQ Home" style={{ background: "#FFFFFF", padding: "0.35rem 0.75rem", borderRadius: 10, boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
          <img
            src="/images/civiq-logo.png"
            alt="CIVIQ — Understand India. Decide Better."
            style={{ height: 48, width: "auto", objectFit: "contain", display: "block" }}
          />
        </Link>

        <main className="civiq-login-stage">
          <section className="civiq-login-card" aria-labelledby={headingId}>
            {children}
          </section>

          <div className="civiq-login-mobile-strip">
            <svg viewBox="420 30 604 440" preserveAspectRatio="xMidYMid slice" style={{ width: "100%", height: "100%", display: "block" }} aria-label="Indian Parliament House illustration">
              <image href="/images/civiq-login-parliament.jpg" x="0" y="0" width="1024" height="576" preserveAspectRatio="none" />
              <polygon points="447,0 478,0 171,576 151,576" fill="#EC9634" />
              <polygon points="487,0 566,0 249,576 179,576" fill="#A60F18" />
            </svg>
          </div>
        </main>
      </div>
    </div>
  );
}
