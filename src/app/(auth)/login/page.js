"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRightIcon, CheckCircleIcon } from "@/components/Icons";
import { EyeIcon, LockOutlineIcon, MailOutlineIcon } from "@/components/AuthSplitScene";
import { ErrorState, LoadingState } from "@/components/DataStates";
import { useAuth } from "@/context/AuthContext";
import { sanitizeNextPath, validateEmail, validatePassword } from "@/lib/authValidation";

function GoogleLogoIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#EA4335" d="M12 10.2v3.92h5.45c-.24 1.26-.96 2.33-2.04 3.04l3.3 2.56c1.92-1.77 3.03-4.38 3.03-7.48 0-.71-.06-1.39-.18-2.04H12z" />
      <path fill="#4285F4" d="M12 22c2.7 0 4.97-.9 6.62-2.44l-3.3-2.56c-.9.6-2.06.96-3.32.96-2.55 0-4.71-1.72-5.48-4.04H3.1v2.64C4.74 19.81 8.11 22 12 22z" />
      <path fill="#FBBC05" d="M6.52 13.92a6 6 0 0 1 0-3.84V7.44H3.1a10 10 0 0 0 0 9.12l3.42-2.64z" />
      <path fill="#34A853" d="M12 6.04c1.47 0 2.78.5 3.82 1.5l2.86-2.86C16.96 3.08 14.7 2 12 2 8.11 2 4.74 4.19 3.1 7.44l3.42 2.64c.77-2.32 2.93-4.04 5.48-4.04z" />
    </svg>
  );
}

function GitHubLogoIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="#171717" aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.59 2 12.25c0 4.53 2.86 8.37 6.84 9.73.5.1.68-.22.68-.49 0-.24-.01-1.04-.01-1.88-2.78.62-3.37-1.21-3.37-1.21-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.89 1.57 2.34 1.12 2.91.85.09-.66.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.38 9.38 0 0 1 12 6.95c.85 0 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.59.69.49A10.26 10.26 0 0 0 22 12.25C22 6.59 17.52 2 12 2z" />
    </svg>
  );
}

export default function LoginPage() {
  const router = useRouter();
  const { isAuthenticated, isLoading, login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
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

  const handleInfoNotice = (message) => {
    setError("");
    setErrorDetails(null);
    setErrorStatus(null);
    setNotice(message);
  };

  if (isLoading) {
    return (
      <LoadingState
        compact
        title="Checking existing session..."
        message="Please wait while we restore your login status."
      />
    );
  }

  return (
    <>
      <h1 id="login-heading" className="civiq-login-title">
        Welcome <span>Back</span>
      </h1>
      <p className="civiq-login-subtitle">Sign in to continue to CIVIQ</p>

      {notice && (
        <div
          role="status"
          style={{
            padding: "0.7rem 0.85rem",
            borderRadius: 10,
            background: "var(--civiq-green-soft)",
            color: "#0e6606",
            fontSize: "0.82rem",
            fontWeight: 600,
            marginBottom: "1rem",
            border: "1px solid #c2e2c0",
            display: "flex",
            gap: "0.45rem",
            alignItems: "flex-start",
          }}
        >
          <span style={{ marginTop: 1, flexShrink: 0 }}>
            <CheckCircleIcon size={15} />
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

      <form onSubmit={handleSubmit} noValidate style={{ display: "flex", flexDirection: "column", gap: "0.9rem" }}>
        <div className="civiq-login-field">
          <span className="civiq-login-field-icon">
            <MailOutlineIcon />
          </span>
          <input
            id="login-email"
            type="email"
            autoComplete="email"
            aria-label="Email address"
            className="civiq-login-input"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={submitting}
            required
          />
        </div>

        <div className="civiq-login-field">
          <span className="civiq-login-field-icon">
            <LockOutlineIcon />
          </span>
          <input
            id="login-pass"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            aria-label="Password"
            className="civiq-login-input"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={submitting}
            required
          />
          <button
            type="button"
            className="civiq-login-eye"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            <EyeIcon hidden={!showPassword} />
          </button>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "0.5rem",
            margin: "0.1rem 0 0.25rem",
            fontSize: "0.84rem",
          }}
        >
          <label style={{ display: "inline-flex", alignItems: "center", gap: "0.45rem", cursor: "pointer", fontWeight: 600, color: "#1E1E1E" }}>
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
              disabled={submitting}
              style={{ width: 15, height: 15, accentColor: "#9E0D16", cursor: "pointer" }}
            />
            <span>Remember me</span>
          </label>

          <button
            type="button"
            onClick={() =>
              handleInfoNotice(
                "Self-service password reset is not yet configured. Contact an administrator or create a new account."
              )
            }
            style={{
              background: "none",
              border: "none",
              padding: 0,
              fontSize: "0.84rem",
              fontWeight: 600,
              color: "#9E0D16",
              cursor: "pointer",
            }}
          >
            Forgot password?
          </button>
        </div>

        <button
          type="submit"
          className="civiq-login-submit"
          disabled={submitting}
          style={{ opacity: submitting ? 0.78 : 1 }}
        >
          <span>{submitting ? "Signing in..." : "Log In"}</span>
          {!submitting && <ArrowRightIcon size={17} />}
        </button>
      </form>

      <div className="civiq-login-divider">or continue with</div>

      <div className="civiq-login-oauth-row">
        <button
          type="button"
          className="civiq-login-oauth-btn"
          aria-label="Continue with Google"
          onClick={() =>
            handleInfoNotice("Google sign-in is not yet connected. Please sign in with your CIVIQ email and password.")
          }
        >
          <GoogleLogoIcon />
        </button>
        <button
          type="button"
          className="civiq-login-oauth-btn"
          aria-label="Continue with GitHub"
          onClick={() =>
            handleInfoNotice("GitHub sign-in is not yet connected. Please sign in with your CIVIQ email and password.")
          }
        >
          <GitHubLogoIcon />
        </button>
      </div>

      <div style={{ marginTop: "1.3rem", textAlign: "center", fontSize: "0.86rem", color: "#2D2A27" }}>
        Don&apos;t have an account?{" "}
        <Link href="/register" style={{ color: "#9E0D16", fontWeight: 700, textDecoration: "none" }}>
          Create Account
        </Link>
      </div>
    </>
  );
}
