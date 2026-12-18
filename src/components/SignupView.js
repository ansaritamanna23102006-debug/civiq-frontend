"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRightIcon, CheckCircleIcon, UserIcon } from "@/components/Icons";
import { EyeIcon, LockOutlineIcon, MailOutlineIcon } from "@/components/AuthSplitScene";
import { ErrorState } from "@/components/DataStates";
import { useAuth } from "@/context/AuthContext";
import { validateEmail, validateFullName, validatePassword } from "@/lib/authValidation";

export default function SignupView() {
  const router = useRouter();
  const { isAuthenticated, isLoading, register, login } = useAuth();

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
      router.replace("/dashboard");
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
      try {
        await login({ email, password, remember: true });
        router.replace("/dashboard");
        return;
      } catch {
        const created = res?.user || { fullName: fullName.trim(), email: email.trim().toLowerCase() };
        setRegisteredUser(created);
        setPassword("");
        setConfirmPassword("");
      }
    } catch (err) {
      setError(err?.message || "Registration failed. Please check your details.");
      setErrorDetails(err?.details || null);
      setErrorStatus(err?.status || null);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <h1 id="signup-heading" className="civiq-login-title">
        Create an account
      </h1>
      <p className="civiq-login-subtitle" style={{ marginBottom: "1.15rem" }}>
        It&rsquo;s free. The dashboard, state map and manifesto tracker open once you&rsquo;re in.
      </p>

      {error && (
        <div style={{ marginBottom: "0.85rem" }}>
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
          role="status"
          style={{
            padding: "0.75rem 0.85rem",
            borderRadius: 10,
            background: "var(--civiq-green-soft)",
            color: "#0e6606",
            fontSize: "0.82rem",
            fontWeight: 600,
            marginBottom: "0.9rem",
            border: "1px solid #c2e2c0",
            display: "flex",
            flexDirection: "column",
            gap: "0.45rem",
          }}
        >
          <div style={{ display: "flex", gap: "0.45rem", alignItems: "flex-start" }}>
            <span style={{ marginTop: 1, flexShrink: 0 }}>
              <CheckCircleIcon size={15} />
            </span>
            <span>
              Account created for {registeredUser.fullName} ({registeredUser.email}) with role{" "}
              {registeredUser.role || "USER"}.
            </span>
          </div>
          <Link href="/login?registered=1" style={{ color: "#9E0D16", fontWeight: 700, textDecoration: "none" }}>
            Continue to Login &rarr;
          </Link>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
        <div className="civiq-login-field">
          <span className="civiq-login-field-icon">
            <UserIcon size={17} />
          </span>
          <input
            id="signup-name"
            type="text"
            autoComplete="name"
            aria-label="Full Name"
            className="civiq-login-input"
            placeholder="Full Name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            disabled={submitting}
            required
          />
        </div>

        <div className="civiq-login-field">
          <span className="civiq-login-field-icon">
            <MailOutlineIcon />
          </span>
          <input
            id="signup-email"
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
            id="signup-pass"
            type={showPassword ? "text" : "password"}
            autoComplete="new-password"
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

        <div className="civiq-login-field">
          <span className="civiq-login-field-icon">
            <LockOutlineIcon />
          </span>
          <input
            id="signup-confirm"
            type={showConfirm ? "text" : "password"}
            autoComplete="new-password"
            aria-label="Confirm Password"
            className="civiq-login-input"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            disabled={submitting}
            required
          />
          <button
            type="button"
            className="civiq-login-eye"
            onClick={() => setShowConfirm((prev) => !prev)}
            aria-label={showConfirm ? "Hide confirm password" : "Show confirm password"}
          >
            <EyeIcon hidden={!showConfirm} />
          </button>
        </div>

        <button
          type="submit"
          className="civiq-login-submit"
          disabled={submitting}
          style={{ marginTop: "0.35rem", opacity: submitting ? 0.78 : 1 }}
        >
          <span>{submitting ? "Creating account..." : "Create account"}</span>
          {!submitting && <ArrowRightIcon size={17} />}
        </button>
      </form>

      <div style={{ marginTop: "1.15rem", textAlign: "center", fontSize: "0.86rem", color: "#2D2A27" }}>
        Already have an account?{" "}
        <Link href="/login" style={{ color: "#9E0D16", fontWeight: 700, textDecoration: "none" }}>
          Sign in
        </Link>
      </div>
    </>
  );
}
