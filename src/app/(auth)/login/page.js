"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircleIcon, CiviqLogo } from "@/components/Icons";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState("");
  const [statusMsg, setStatusMsg] = useState("");
  const [forgotOpen, setForgotOpen] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setStatusMsg("");

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setStatusMsg(
      `Validation passed for ${email}. Note: CIVIQ is a frontend-only prototype with no backend authentication.`
    );
  };

  return (
    <div className="civiq-card" style={{ width: "100%", maxWidth: 440, padding: "2rem" }}>
      <div style={{ textAlign: "center", marginBottom: "1.5rem" }}>
        <div style={{ display: "inline-flex", marginBottom: "0.65rem" }}>
          <CiviqLogo size={42} />
        </div>
        <h1 className="civiq-h2" style={{ fontSize: "1.65rem" }}>Sign In to CIVIQ</h1>
        <p style={{ fontSize: "0.88rem", color: "var(--civiq-text-muted)", marginTop: "0.25rem" }}>
          Access your saved civic bookmarks &amp; comparison presets (Frontend UI Demo).
        </p>
      </div>

      {error && (
        <div style={{ padding: "0.75rem 0.95rem", borderRadius: 10, background: "var(--civiq-red-soft)", color: "var(--civiq-red-deep)", fontSize: "0.85rem", fontWeight: 600, marginBottom: "1rem", border: "1px solid #f2c7ca" }}>
          {error}
        </div>
      )}

      {statusMsg && (
        <div style={{ padding: "0.85rem 0.95rem", borderRadius: 10, background: "var(--civiq-green-soft)", color: "#0e6606", fontSize: "0.85rem", fontWeight: 600, marginBottom: "1rem", border: "1px solid #c2e2c0", display: "flex", flexDirection: "column", gap: "0.55rem" }}>
          <div style={{ display: "flex", gap: "0.5rem", alignItems: "flex-start" }}>
            <span style={{ marginTop: 2, flexShrink: 0 }}><CheckCircleIcon size={16} /></span>
            <span>{statusMsg}</span>
          </div>
          <Link href="/explore" className="btn-primary btn-sm" style={{ alignSelf: "flex-start" }}>
            Continue to Explore &rarr;
          </Link>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        <div>
          <label htmlFor="login-email" style={{ display: "block", fontSize: "0.82rem", fontWeight: 700, color: "var(--civiq-navy)", marginBottom: "0.35rem" }}>
            Email Address
          </label>
          <input
            id="login-email"
            type="email"
            className="civiq-input"
            placeholder="citizen@civiq.in"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div>
          <label htmlFor="login-pass" style={{ display: "block", fontSize: "0.82rem", fontWeight: 700, color: "var(--civiq-navy)", marginBottom: "0.35rem" }}>
            Password
          </label>
          <input
            id="login-pass"
            type="password"
            className="civiq-input"
            placeholder="Enter password (min. 6 chars)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: "0.84rem" }}>
          <label style={{ display: "inline-flex", alignItems: "center", gap: "0.45rem", cursor: "pointer", color: "var(--civiq-text-muted)" }}>
            <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
            <span>Remember me</span>
          </label>

          <button
            type="button"
            onClick={() => setForgotOpen((prev) => !prev)}
            style={{ background: "none", border: "none", color: "var(--civiq-red)", fontWeight: 700, cursor: "pointer" }}
          >
            Forgot password?
          </button>
        </div>

        {forgotOpen && (
          <div className="civiq-card-cream" style={{ padding: "0.8rem", fontSize: "0.82rem", color: "var(--civiq-text-muted)" }}>
            Password recovery is disabled in this frontend-only demonstration. Simply enter any valid email and 6+ character password to test client-side validation.
          </div>
        )}

        <button type="submit" className="btn-primary" style={{ width: "100%", marginTop: "0.25rem" }}>
          Login
        </button>
      </form>

      <div style={{ marginTop: "1.35rem", paddingTop: "1.1rem", borderTop: "1px solid var(--civiq-border)", textAlign: "center", fontSize: "0.88rem", color: "var(--civiq-text-muted)" }}>
        New to CIVIQ?{" "}
        <Link href="/signup" style={{ color: "var(--civiq-red)", fontWeight: 700 }}>
          Create account
        </Link>
      </div>
    </div>
  );
}
