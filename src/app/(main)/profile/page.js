"use client";

import React, { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import ProtectedRoute, { RoleGuard } from "@/components/ProtectedRoute";
import { ErrorState, LoadingState } from "@/components/DataStates";
import { PageHeader } from "@/components/UI";
import { CheckCircleIcon, UserIcon } from "@/components/Icons";
import { useAuth } from "@/context/AuthContext";
import { validateFullName, validatePassword } from "@/lib/authValidation";

function formatDate(iso) {
  if (!iso || Number.isNaN(Date.parse(iso))) return "Not recorded";
  return new Date(iso).toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

function ProfileContent() {
  const router = useRouter();
  const { user, refreshProfile, updateProfile, changePassword, logout } = useAuth();

  const [profileLoading, setProfileLoading] = useState(true);
  const [profileError, setProfileError] = useState(null);

  const [fullName, setFullName] = useState(user?.fullName || "");
  const [profileSaving, setProfileSaving] = useState(false);
  const [profileFeedback, setProfileFeedback] = useState("");
  const [profileSaveErr, setProfileSaveErr] = useState(null);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirmNew, setShowConfirmNew] = useState(false);
  const [passwordSaving, setPasswordSaving] = useState(false);
  const [passwordErr, setPasswordErr] = useState(null);

  const [loggingOut, setLoggingOut] = useState(false);

  const loadLatestProfile = useCallback(async () => {
    setProfileLoading(true);
    setProfileError(null);
    try {
      const fresh = await refreshProfile();
      if (fresh?.fullName) setFullName(fresh.fullName);
    } catch (err) {
      setProfileError({
        message: err?.message || "Failed to load profile.",
        details: err?.details || null,
        status: err?.status || null,
      });
    } finally {
      setProfileLoading(false);
    }
  }, [refreshProfile]);

  useEffect(() => {
    loadLatestProfile();
  }, [loadLatestProfile]);

  useEffect(() => {
    if (user?.fullName) setFullName(user.fullName);
  }, [user?.fullName]);

  const handleProfileSave = async (e) => {
    e.preventDefault();
    setProfileFeedback("");
    setProfileSaveErr(null);

    const nameErr = validateFullName(fullName);
    if (nameErr) {
      setProfileSaveErr({ message: nameErr });
      return;
    }

    setProfileSaving(true);
    try {
      const updated = await updateProfile({ fullName });
      setFullName(updated?.fullName || fullName.trim());
      setProfileFeedback("Profile updated successfully.");
    } catch (err) {
      setProfileSaveErr({
        message: err?.message || "Could not update profile.",
        details: err?.details || null,
        status: err?.status || null,
      });
    } finally {
      setProfileSaving(false);
    }
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    setPasswordErr(null);

    if (!currentPassword) {
      setPasswordErr({ message: "Current password is required." });
      return;
    }
    const newPassErr = validatePassword(newPassword, "New password");
    if (newPassErr) {
      setPasswordErr({ message: newPassErr });
      return;
    }
    if (!confirmNewPassword) {
      setPasswordErr({ message: "New password confirmation is required." });
      return;
    }
    if (newPassword !== confirmNewPassword) {
      setPasswordErr({ message: "New password and Confirm New Password do not match." });
      return;
    }

    setPasswordSaving(true);
    try {
      await changePassword({ currentPassword, newPassword, confirmNewPassword });
      router.replace("/login?passwordChanged=1");
    } catch (err) {
      setPasswordErr({
        message: err?.message || "Could not update password.",
        details: err?.details || null,
        status: err?.status || null,
      });
    } finally {
      setPasswordSaving(false);
    }
  };

  const handleLogout = async () => {
    setLoggingOut(true);
    await logout();
    router.replace("/login");
  };

  return (
    <div>
      <PageHeader
        kicker="Account & Security"
        title="My Perspective Prism Profile"
        description="Manage your registered profile name, inspect your account status, and update your password securely."
        badge={
          <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", alignItems: "center" }}>
            <span className="civiq-badge civiq-badge-navy">Role: {user?.role || "USER"}</span>
            <span className={`civiq-badge ${user?.isEmailVerified ? "civiq-badge-green" : "civiq-badge-gold"}`}>
              {user?.isEmailVerified ? "Email Verified" : "Email Unverified"}
            </span>
            <RoleGuard allowedRoles={["ADMIN"]}>
              <span className="civiq-badge civiq-badge-red">Administrator Access</span>
            </RoleGuard>
          </div>
        }
        actions={
          <button
            type="button"
            className="btn-secondary btn-sm"
            onClick={handleLogout}
            disabled={loggingOut}
          >
            {loggingOut ? "Signing out..." : "Logout"}
          </button>
        }
      />

      <div className="civiq-container" style={{ paddingTop: "2.25rem", paddingBottom: "4rem" }}>
        {profileLoading && !user ? (
          <LoadingState title="Loading profile..." message="Fetching your account from Perspective Prism." />
        ) : profileError && !user ? (
          <ErrorState
            title="Could not load profile"
            message={profileError.message}
            details={profileError.details}
            status={profileError.status}
            onRetry={loadLatestProfile}
          />
        ) : (
          <div className="grid-2" style={{ alignItems: "start" }}>
            {/* Account Details & Profile Edit */}
            <div className="civiq-card" style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: "12px",
                    background: "var(--civiq-red-soft)",
                    color: "var(--civiq-red)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <UserIcon size={20} />
                </div>
                <div>
                  <h2 className="civiq-h3">Account Details</h2>
                  <p style={{ fontSize: "0.84rem", color: "var(--civiq-text-muted)" }}>
                    Only verified backend profile fields are displayed below.
                  </p>
                </div>
              </div>

              {profileError && (
                <ErrorState
                  compact
                  title="Profile refresh failed"
                  message={profileError.message}
                  details={profileError.details}
                  status={profileError.status}
                  onRetry={loadLatestProfile}
                />
              )}

              <div className="grid-2" style={{ gap: "0.75rem" }}>
                <div style={{ padding: "0.75rem", borderRadius: 10, background: "var(--civiq-cream)" }}>
                  <div style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--civiq-text-muted)", textTransform: "uppercase" }}>
                    Email Address
                  </div>
                  <div style={{ fontSize: "0.9rem", fontWeight: 700, color: "var(--civiq-navy)", wordBreak: "break-word" }}>
                    {user?.email || "—"}
                  </div>
                </div>

                <div style={{ padding: "0.75rem", borderRadius: 10, background: "var(--civiq-cream)" }}>
                  <div style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--civiq-text-muted)", textTransform: "uppercase" }}>
                    Account Status
                  </div>
                  <div style={{ fontSize: "0.9rem", fontWeight: 700, color: "var(--civiq-navy)" }}>
                    {user?.isActive ? "Active" : "Inactive"} ({user?.role || "USER"})
                  </div>
                </div>

                <div style={{ padding: "0.75rem", borderRadius: 10, background: "var(--civiq-cream)" }}>
                  <div style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--civiq-text-muted)", textTransform: "uppercase" }}>
                    Last Login
                  </div>
                  <div style={{ fontSize: "0.84rem", fontWeight: 600, color: "var(--civiq-navy)" }}>
                    {formatDate(user?.lastLoginAt)}
                  </div>
                </div>

                <div style={{ padding: "0.75rem", borderRadius: 10, background: "var(--civiq-cream)" }}>
                  <div style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--civiq-text-muted)", textTransform: "uppercase" }}>
                    Member Since
                  </div>
                  <div style={{ fontSize: "0.84rem", fontWeight: 600, color: "var(--civiq-navy)" }}>
                    {formatDate(user?.createdAt)}
                  </div>
                </div>
              </div>

              {profileSaveErr && (
                <ErrorState
                  compact
                  title="Update failed"
                  message={profileSaveErr.message}
                  details={profileSaveErr.details}
                  status={profileSaveErr.status}
                />
              )}

              {profileFeedback && (
                <div
                  style={{
                    padding: "0.75rem 0.95rem",
                    borderRadius: 10,
                    background: "var(--civiq-green-soft)",
                    color: "#0e6606",
                    fontSize: "0.85rem",
                    fontWeight: 600,
                    border: "1px solid #c2e2c0",
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                  }}
                >
                  <CheckCircleIcon size={16} />
                  <span>{profileFeedback}</span>
                </div>
              )}

              <form onSubmit={handleProfileSave} noValidate style={{ display: "flex", flexDirection: "column", gap: "0.9rem" }}>
                <div>
                  <label
                    htmlFor="profile-fullname"
                    style={{ display: "block", fontSize: "0.82rem", fontWeight: 700, color: "var(--civiq-navy)", marginBottom: "0.35rem" }}
                  >
                    Full Name
                  </label>
                  <input
                    id="profile-fullname"
                    type="text"
                    className="civiq-input"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    disabled={profileSaving}
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="btn-primary btn-sm"
                  disabled={profileSaving || fullName.trim() === (user?.fullName || "").trim()}
                  style={{ alignSelf: "flex-start" }}
                >
                  {profileSaving ? "Saving..." : "Save Profile"}
                </button>
              </form>
            </div>

            {/* Password Change */}
            <div className="civiq-card" style={{ display: "flex", flexDirection: "column", gap: "1.1rem" }}>
              <div>
                <h2 className="civiq-h3">Change Password</h2>
                <p style={{ fontSize: "0.84rem", color: "var(--civiq-text-muted)", marginTop: "0.2rem" }}>
                  Changing your password revokes your current session token and requires signing in again. Last changed:{" "}
                  <strong>{formatDate(user?.passwordChangedAt)}</strong>.
                </p>
              </div>

              {passwordErr && (
                <ErrorState
                  compact
                  title="Password change failed"
                  message={passwordErr.message}
                  details={passwordErr.details}
                  status={passwordErr.status}
                />
              )}

              <form onSubmit={handlePasswordChange} noValidate style={{ display: "flex", flexDirection: "column", gap: "0.95rem" }}>
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.35rem" }}>
                    <label
                      htmlFor="profile-cur-pass"
                      style={{ fontSize: "0.82rem", fontWeight: 700, color: "var(--civiq-navy)" }}
                    >
                      Current Password
                    </label>
                    <button
                      type="button"
                      onClick={() => setShowCurrent((p) => !p)}
                      style={{ background: "none", border: "none", fontSize: "0.78rem", fontWeight: 700, color: "var(--civiq-red)", cursor: "pointer" }}
                    >
                      {showCurrent ? "Hide" : "Show"}
                    </button>
                  </div>
                  <input
                    id="profile-cur-pass"
                    type={showCurrent ? "text" : "password"}
                    autoComplete="current-password"
                    className="civiq-input"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    disabled={passwordSaving}
                    required
                  />
                </div>

                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.35rem" }}>
                    <label
                      htmlFor="profile-new-pass"
                      style={{ fontSize: "0.82rem", fontWeight: 700, color: "var(--civiq-navy)" }}
                    >
                      New Password
                    </label>
                    <button
                      type="button"
                      onClick={() => setShowNew((p) => !p)}
                      style={{ background: "none", border: "none", fontSize: "0.78rem", fontWeight: 700, color: "var(--civiq-red)", cursor: "pointer" }}
                    >
                      {showNew ? "Hide" : "Show"}
                    </button>
                  </div>
                  <input
                    id="profile-new-pass"
                    type={showNew ? "text" : "password"}
                    autoComplete="new-password"
                    className="civiq-input"
                    placeholder="8 to 72 UTF-8 bytes"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    disabled={passwordSaving}
                    required
                  />
                </div>

                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.35rem" }}>
                    <label
                      htmlFor="profile-confirm-new-pass"
                      style={{ fontSize: "0.82rem", fontWeight: 700, color: "var(--civiq-navy)" }}
                    >
                      Confirm New Password
                    </label>
                    <button
                      type="button"
                      onClick={() => setShowConfirmNew((p) => !p)}
                      style={{ background: "none", border: "none", fontSize: "0.78rem", fontWeight: 700, color: "var(--civiq-red)", cursor: "pointer" }}
                    >
                      {showConfirmNew ? "Hide" : "Show"}
                    </button>
                  </div>
                  <input
                    id="profile-confirm-new-pass"
                    type={showConfirmNew ? "text" : "password"}
                    autoComplete="new-password"
                    className="civiq-input"
                    value={confirmNewPassword}
                    onChange={(e) => setConfirmNewPassword(e.target.value)}
                    disabled={passwordSaving}
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="btn-primary btn-sm"
                  disabled={passwordSaving}
                  style={{ alignSelf: "flex-start" }}
                >
                  {passwordSaving ? "Updating password..." : "Update Password"}
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function ProfilePage() {
  return (
    <ProtectedRoute>
      <ProfileContent />
    </ProtectedRoute>
  );
}
