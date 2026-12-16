"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CheckCircleIcon, CiviqLogo } from "@/components/Icons";
import { ErrorState, LoadingState } from "@/components/DataStates";
import { useAuth } from "@/context/AuthContext";
import { sanitizeNextPath, validateEmail, validatePassword } from "@/lib/authValidation";

export default function LoginPage() {
  const router = useRouter();
  const { isAuthenticated, isLoading, login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState("");
  const [errorDetails, setErrorDetails] = useState(null);
  const [errorStatus, setErrorStatus] = useState(null);
  const [notice, setNotice] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [nextPath, setNextPath] = useState("/explore");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    setNextPath(sanitizeNextPath(params.get("next"), "/explore"));
    if (params.get("registered") === "1") {
      setNotice("Account registered. Sign in with your email and password.");
    } else if (params.get("passwordChanged") === "1") {
      setNotice("Password updated successfully. Please sign in with your new password.");
    }
  }, []);

  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      router.replace(nextPath);
    }
  }, [isAuthenticated, isLoading, nextPath, router]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setErrorDetails(null);
    setErrorStatus(null);
    setNotice("");

    const emailErr = validateEmail(email);
    if (emailErr) {
      setError(emailErr);
      return;
    }
    const passErr = validatePassword(password, "Password");
    if (passErr) {
      setError(passErr);
      return;
    }

    setSubmitting(true);
    try {
      await login({ email, password, remember });
      router.replace(nextPath);
    } catch (err) {
      setError(err?.message || "Unable to sign in. Please verify your credentials.");
      setErrorDetails(err?.details || null);
      setErrorStatus(err?.status || null);
    } finally {
      setSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div style={{ width: "100%", maxWidth: 440 }}>
        <LoadingState
          compact
          title="Checking existing session..."
          message="Please wait while we restore your login status."
        />
      </div>
    );
  }

  return (
    <div className="civiq-card" style={{ width: "100%", maxWidth: 440, padding: "2rem" }}>
      <div style={{ textAlign: "center", marginBottom: "1.5rem" }}>
        <div style={{ display: "inline-flex", marginBottom: "0.65rem" }}>
          <CiviqLogo size={42} />
        </div>
        <h1 className="civiq-h2" style={{ fontSize: "1.65rem" }}>
          Sign In to CIVIQ
        </h1>
        <p style={{ fontSize: "0.88rem", color: "var(--civiq-text-muted)", marginTop: "0.25rem" }}>
          Sign in with your CIVIQ account credentials.
        </p>
      </div>

      {notice && (
        <div
          style={{
            padding: "0.8rem 0.95rem",
            borderRadius: 10,
            background: "var(--civiq-green-soft)",
            color: "#0e6606",
            fontSize: "0.85rem",
            fontWeight: 600,
            marginBottom: "1rem",
            border: "1px solid #c2e2c0",
            display: "flex",
            gap: "0.5rem",
            alignItems: "flex-start",
          }}
        >
          <span style={{ marginTop: 2, flexShrink: 0 }}>
            <CheckCircleIcon size={16} />
          </span>
          <span>{notice}</span>
        </div>
      )}

      {error && (
        <div style={{ marginBottom: "1rem" }}>
          <ErrorState
            compact
            title="Sign in failed"
            message={error}
            details={errorDetails}
            status={errorStatus}
          />
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        <div>
          <label
            htmlFor="login-email"
            style={{ display: "block", fontSize: "0.82rem", fontWeight: 700, color: "var(--civiq-navy)", marginBottom: "0.35rem" }}
          >
            Email Address
          </label>
          <input
            id="login-email"
            type="email"
            autoComplete="email"
            className="civiq-input"
            placeholder="citizen@civiq.in"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={submitting}
            required
          />
        </div>

        <div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "0.35rem" }}>
            <label
              htmlFor="login-pass"
              style={{ fontSize: "0.82rem", fontWeight: 700, color: "var(--civiq-navy)" }}
            >
              Password
            </label>
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              style={{ background: "none", border: "none", fontSize: "0.78rem", fontWeight: 700, color: "var(--civiq-red)", cursor: "pointer" }}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
          <input
            id="login-pass"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            className="civiq-input"
            placeholder="Minimum 8 characters"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={submitting}
            required
          />
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.75rem", flexWrap: "wrap", fontSize: "0.84rem" }}>
          <label style={{ display: "inline-flex", alignItems: "center", gap: "0.45rem", cursor: "pointer", color: "var(--civiq-text-muted)" }}>
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
              disabled={submitting}
            />
            <span>Remember me</span>
          </label>
          <span style={{ fontSize: "0.78rem", color: "var(--civiq-text-muted)" }}>
            Password recovery is not yet available
          </span>
        </div>

        <button
          type="submit"
          className="btn-primary"
          disabled={submitting}
          style={{ width: "100%", marginTop: "0.25rem", opacity: submitting ? 0.75 : 1 }}
        >
          {submitting ? "Signing in..." : "Login"}
        </button>
      </form>

      <div style={{ marginTop: "1.35rem", paddingTop: "1.1rem", borderTop: "1px solid var(--civiq-border)", textAlign: "center", fontSize: "0.88rem", color: "var(--civiq-text-muted)" }}>
        New to CIVIQ?{" "}
        <Link href="/register" style={{ color: "var(--civiq-red)", fontWeight: 700 }}>
          Create account
        </Link>
      </div>
    </div>
  );
}
