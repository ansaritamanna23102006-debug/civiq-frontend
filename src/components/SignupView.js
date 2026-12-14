"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircleIcon, CiviqLogo } from "@/components/Icons";

export default function SignupView() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setSuccessMsg("");

    if (fullName.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Password and Confirm Password do not match.");
      return;
    }

    setSuccessMsg(
      `Account form validated for ${fullName}. Note: No account was created on a server because CIVIQ is a frontend-only demonstration.`
    );
  };

  return (
    <div className="civiq-card" style={{ width: "100%", maxWidth: 460, padding: "2rem" }}>
      <div style={{ textAlign: "center", marginBottom: "1.5rem" }}>
        <div style={{ display: "inline-flex", marginBottom: "0.65rem" }}>
          <CiviqLogo size={42} />
        </div>
        <h1 className="civiq-h2" style={{ fontSize: "1.65rem" }}>Create CIVIQ Account</h1>
        <p style={{ fontSize: "0.88rem", color: "var(--civiq-text-muted)", marginTop: "0.25rem" }}>
          Join India&apos;s civic intelligence reading experience (Frontend Validation UI).
        </p>
      </div>

      {error && (
        <div style={{ padding: "0.75rem 0.95rem", borderRadius: 10, background: "var(--civiq-red-soft)", color: "var(--civiq-red-deep)", fontSize: "0.85rem", fontWeight: 600, marginBottom: "1rem", border: "1px solid #f2c7ca" }}>
          {error}
        </div>
      )}

      {successMsg && (
        <div style={{ padding: "0.85rem 0.95rem", borderRadius: 10, background: "var(--civiq-green-soft)", color: "#0e6606", fontSize: "0.85rem", fontWeight: 600, marginBottom: "1rem", border: "1px solid #c2e2c0", display: "flex", gap: "0.5rem", alignItems: "flex-start" }}>
          <span style={{ marginTop: 2, flexShrink: 0 }}><CheckCircleIcon size={16} /></span>
          <span>{successMsg}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate style={{ display: "flex", flexDirection: "column", gap: "0.95rem" }}>
        <div>
          <label htmlFor="signup-name" style={{ display: "block", fontSize: "0.82rem", fontWeight: 700, color: "var(--civiq-navy)", marginBottom: "0.35rem" }}>
            Full Name
          </label>
          <input
            id="signup-name"
            type="text"
            className="civiq-input"
            placeholder="Aarav Sharma"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
          />
        </div>

        <div>
          <label htmlFor="signup-email" style={{ display: "block", fontSize: "0.82rem", fontWeight: 700, color: "var(--civiq-navy)", marginBottom: "0.35rem" }}>
            Email Address
          </label>
          <input
            id="signup-email"
            type="email"
            className="civiq-input"
            placeholder="citizen@civiq.in"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div>
          <label htmlFor="signup-pass" style={{ display: "block", fontSize: "0.82rem", fontWeight: 700, color: "var(--civiq-navy)", marginBottom: "0.35rem" }}>
            Password
          </label>
          <input
            id="signup-pass"
            type="password"
            className="civiq-input"
            placeholder="Minimum 6 characters"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <div>
          <label htmlFor="signup-confirm" style={{ display: "block", fontSize: "0.82rem", fontWeight: 700, color: "var(--civiq-navy)", marginBottom: "0.35rem" }}>
            Confirm Password
          </label>
          <input
            id="signup-confirm"
            type="password"
            className="civiq-input"
            placeholder="Re-enter your password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="btn-primary" style={{ width: "100%", marginTop: "0.25rem" }}>
          Create Account
        </button>
      </form>

      <div style={{ marginTop: "1.35rem", paddingTop: "1.1rem", borderTop: "1px solid var(--civiq-border)", textAlign: "center", fontSize: "0.88rem", color: "var(--civiq-text-muted)" }}>
        Already have an account?{" "}
        <Link href="/login" style={{ color: "var(--civiq-red)", fontWeight: 700 }}>
          Login
        </Link>
      </div>
    </div>
  );
}
