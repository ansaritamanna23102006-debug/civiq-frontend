"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CheckCircleIcon, CiviqLogo } from "@/components/Icons";
import { ErrorState } from "@/components/DataStates";
import { useAuth } from "@/context/AuthContext";
import { validateEmail, validateFullName, validatePassword } from "@/lib/authValidation";

export default function SignupView() {
  const router = useRouter();
  const { isAuthenticated, isLoading, register } = useAuth();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [error, setError] = useState("");
  const [errorDetails, setErrorDetails] = useState(null);
  const [errorStatus, setErrorStatus] = useState(null);
  const [registeredUser, setRegisteredUser] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      router.replace("/profile");
    }
  }, [isAuthenticated, isLoading, router]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setErrorDetails(null);
    setErrorStatus(null);
    setRegisteredUser(null);

    const nameErr = validateFullName(fullName);
    if (nameErr) {
      setError(nameErr);
      return;
    }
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
    if (!confirmPassword) {
      setError("Password confirmation is required.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Password and Confirm Password do not match.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await register({ fullName, email, password, confirmPassword });
      const created = res?.user || { fullName: fullName.trim(), email: email.trim().toLowerCase() };
      setRegisteredUser(created);
      setPassword("");
      setConfirmPassword("");
    } catch (err) {
      setError(err?.message || "Registration failed. Please check your details.");
      setErrorDetails(err?.details || null);
      setErrorStatus(err?.status || null);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="civiq-card" style={{ width: "100%", maxWidth: 460, padding: "2rem" }}>
      <div style={{ textAlign: "center", marginBottom: "1.5rem" }}>
        <div style={{ display: "inline-flex", marginBottom: "0.65rem" }}>
          <CiviqLogo size={42} />
        </div>
        <h1 className="civiq-h2" style={{ fontSize: "1.65rem" }}>
          Create CIVIQ Account
        </h1>
        <p style={{ fontSize: "0.88rem", color: "var(--civiq-text-muted)", marginTop: "0.25rem" }}>
          Register for a standard citizen account on CIVIQ.
        </p>
      </div>

      {error && (
        <div style={{ marginBottom: "1rem" }}>
          <ErrorState
            compact
            title="Registration failed"
            message={error}
            details={errorDetails}
            status={errorStatus}
          />
        </div>
      )}

      {registeredUser && (
        <div
          style={{
            padding: "0.9rem 1rem",
            borderRadius: 10,
            background: "var(--civiq-green-soft)",
            color: "#0e6606",
            fontSize: "0.85rem",
            fontWeight: 600,
            marginBottom: "1rem",
            border: "1px solid #c2e2c0",
            display: "flex",
            flexDirection: "column",
            gap: "0.55rem",
          }}
        >
          <div style={{ display: "flex", gap: "0.5rem", alignItems: "flex-start" }}>
            <span style={{ marginTop: 2, flexShrink: 0 }}>
              <CheckCircleIcon size={16} />
            </span>
            <span>
              Account created for {registeredUser.fullName} ({registeredUser.email}) with role{" "}
              {registeredUser.role || "USER"}. Email verification is pending.
            </span>
          </div>
          <Link href="/login?registered=1" className="btn-primary btn-sm" style={{ alignSelf: "flex-start" }}>
            Continue to Login &rarr;
          </Link>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate style={{ display: "flex", flexDirection: "column", gap: "0.95rem" }}>
        <div>
          <label
            htmlFor="signup-name"
            style={{ display: "block", fontSize: "0.82rem", fontWeight: 700, color: "var(--civiq-navy)", marginBottom: "0.35rem" }}
          >
            Full Name
          </label>
          <input
            id="signup-name"
            type="text"
            autoComplete="name"
            className="civiq-input"
            placeholder="Aarav Sharma"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            disabled={submitting}
            required
          />
        </div>

        <div>
          <label
            htmlFor="signup-email"
            style={{ display: "block", fontSize: "0.82rem", fontWeight: 700, color: "var(--civiq-navy)", marginBottom: "0.35rem" }}
          >
            Email Address
          </label>
          <input
            id="signup-email"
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
              htmlFor="signup-pass"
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
            id="signup-pass"
            type={showPassword ? "text" : "password"}
            autoComplete="new-password"
            className="civiq-input"
            placeholder="8 to 72 UTF-8 bytes"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={submitting}
            required
          />
        </div>

        <div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "0.35rem" }}>
            <label
              htmlFor="signup-confirm"
              style={{ fontSize: "0.82rem", fontWeight: 700, color: "var(--civiq-navy)" }}
            >
              Confirm Password
            </label>
            <button
              type="button"
              onClick={() => setShowConfirm((prev) => !prev)}
              aria-label={showConfirm ? "Hide confirm password" : "Show confirm password"}
              style={{ background: "none", border: "none", fontSize: "0.78rem", fontWeight: 700, color: "var(--civiq-red)", cursor: "pointer" }}
            >
              {showConfirm ? "Hide" : "Show"}
            </button>
          </div>
          <input
            id="signup-confirm"
            type={showConfirm ? "text" : "password"}
            autoComplete="new-password"
            className="civiq-input"
            placeholder="Re-enter your password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            disabled={submitting}
            required
          />
        </div>

        <button
          type="submit"
          className="btn-primary"
          disabled={submitting}
          style={{ width: "100%", marginTop: "0.25rem", opacity: submitting ? 0.75 : 1 }}
        >
          {submitting ? "Creating account..." : "Create Account"}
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
