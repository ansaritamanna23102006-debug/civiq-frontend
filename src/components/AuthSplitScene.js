"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Wordmark } from "./Navbar";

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
      <div className="civiq-login-foreground">
        <Wordmark />
        <main className="civiq-login-stage">
          <section className="civiq-login-card" aria-labelledby={headingId}>
            {children}
          </section>
        </main>
        <p className="civiq-login-foot">
          <Link href="/">Back to the home page</Link>
        </p>
      </div>

      <div className="civiq-login-photo">
        <Image
          src="/images/history/ev-parliament-new.jpg"
          alt="Aerial view of the new Sansad Bhavan in New Delhi"
          fill
          priority
          sizes="50vw"
        />
      </div>
    </div>
  );
}
