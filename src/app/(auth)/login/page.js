"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRightIcon, CheckCircleIcon } from "@/components/Icons";
import { EyeIcon, LockOutlineIcon, MailOutlineIcon } from "@/components/AuthSplitScene";
import { ErrorState, LoadingState } from "@/components/DataStates";
import { useAuth } from "@/context/AuthContext";
import { validateEmail, validatePassword } from "@/lib/authValidation";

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

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    if (params.get("registered") === "1") {
      setNotice("Account registered. Sign in with your email and password.");
    } else if (params.get("passwordChanged") === "1") {
      setNotice("Password updated successfully. Please sign in with your new password.");
    }
  }, []);

  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      router.replace("/dashboard");
    }
  }, [isAuthenticated, isLoading, router]);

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
      router.replace("/dashboard");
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
      <h1 id="login-heading" className="civiq-sr-only">
        Sign in
      </h1>
      <p className="civiq-login-subtitle">Use the email you registered with.</p>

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
          <span>{submitting ? "Signing in..." : "Sign in"}</span>
          {!submitting && <ArrowRightIcon size={17} />}
        </button>
      </form>
    </>
  );
}
