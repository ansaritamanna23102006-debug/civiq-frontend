import React from "react";
import Link from "next/link";
import { CheckCircleIcon, ShieldIcon } from "./Icons";

const STATUS_STYLE_MAP = {
  VERIFIED: { badge: "civiq-badge-green", label: "Verified" },
  PUBLISHED: { badge: "civiq-badge-green", label: "Published" },
  ACTIVE: { badge: "civiq-badge-green", label: "Active" },
  PENDING: { badge: "civiq-badge-gold", label: "Pending Verification" },
  UNDER_REVIEW: { badge: "civiq-badge-gold", label: "Under Review" },
  UNVERIFIED: { badge: "civiq-badge-muted", label: "Unverified" },
  DRAFT: { badge: "civiq-badge-muted", label: "Draft" },
  DISPUTED: { badge: "civiq-badge-red", label: "Disputed" },
  REJECTED: { badge: "civiq-badge-red", label: "Rejected" },
  ARCHIVED: { badge: "civiq-badge-navy", label: "Archived" },
};

function isSafeHttpUrl(url) {
  if (typeof url !== "string" || !url.trim()) return false;
  try {
    const parsed = new URL(url.trim());
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

export function LoadingState({
  title = "Loading Perspective Prism data...",
  message = "Fetching verified records from the backend.",
  compact = false,
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="civiq-card"
      style={{
        padding: compact ? "1.1rem 1.25rem" : "2rem 1.5rem",
        textAlign: "center",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "0.55rem",
      }}
    >
      <span
        aria-hidden="true"
        style={{
          width: compact ? 22 : 28,
          height: compact ? 22 : 28,
          borderRadius: "50%",
          border: "3px solid var(--civiq-border)",
          borderTopColor: "var(--civiq-red)",
          display: "inline-block",
          animation: "civiqSpin 0.8s linear infinite",
        }}
      />
      <div style={{ fontWeight: 700, fontSize: compact ? "0.9rem" : "0.98rem", color: "var(--civiq-navy)" }}>
        {title}
      </div>
      {message && (
        <p style={{ fontSize: "0.84rem", color: "var(--civiq-text-muted)", maxWidth: 460 }}>{message}</p>
      )}
      <style>{`@keyframes civiqSpin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

export function ErrorState({
  title = "Unable to load data",
  message = "An error occurred while communicating with the Perspective Prism API.",
  details = null,
  status = null,
  onRetry = null,
  compact = false,
}) {
  const detailItems = Array.isArray(details) ? details.filter(Boolean) : [];

  return (
    <div
      role="alert"
      className="civiq-card"
      style={{
        padding: compact ? "1rem 1.15rem" : "1.5rem",
        background: "var(--civiq-red-soft)",
        borderColor: "#f2c7ca",
        display: "flex",
        flexDirection: "column",
        gap: "0.65rem",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.75rem", flexWrap: "wrap" }}>
        <strong style={{ color: "var(--civiq-red-deep)", fontSize: compact ? "0.92rem" : "1rem" }}>
          {title}
        </strong>
        {status ? (
          <span className="civiq-badge civiq-badge-red" style={{ fontSize: "0.72rem" }}>
            HTTP {status}
          </span>
        ) : null}
      </div>

      <p style={{ fontSize: "0.88rem", color: "#5e151a", lineHeight: 1.55 }}>{message}</p>

      {detailItems.length > 0 && (
        <ul style={{ paddingLeft: "1.15rem", fontSize: "0.82rem", color: "#5e151a", display: "flex", flexDirection: "column", gap: "0.2rem" }}>
          {detailItems.map((d, idx) => (
            <li key={`${idx}-${String(d)}`}>{String(d)}</li>
          ))}
        </ul>
      )}

      {onRetry && (
        <div style={{ marginTop: "0.25rem" }}>
          <button type="button" onClick={onRetry} className="btn-secondary btn-sm">
            Try Again
          </button>
        </div>
      )}
    </div>
  );
}

export function EmptyState({
  title = "No verified records available",
  message = "No matching verified data was returned for this query.",
  actionHref = null,
  actionLabel = null,
  onAction = null,
}) {
  return (
    <div
      className="civiq-card-cream"
      style={{
        padding: "2rem 1.5rem",
        textAlign: "center",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "0.6rem",
      }}
    >
      <div
        aria-hidden="true"
        style={{
          width: 42,
          height: 42,
          borderRadius: "12px",
          background: "var(--civiq-white)",
          border: "1px solid var(--civiq-border)",
          color: "var(--civiq-navy)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <ShieldIcon size={20} />
      </div>
      <div className="civiq-h3" style={{ fontSize: "1.05rem" }}>
        {title}
      </div>
      {message && (
        <p style={{ fontSize: "0.88rem", color: "var(--civiq-text-muted)", maxWidth: 480 }}>{message}</p>
      )}
      {actionHref && actionLabel ? (
        <Link href={actionHref} className="btn-secondary btn-sm" style={{ marginTop: "0.35rem" }}>
          {actionLabel}
        </Link>
      ) : onAction && actionLabel ? (
        <button type="button" onClick={onAction} className="btn-secondary btn-sm" style={{ marginTop: "0.35rem" }}>
          {actionLabel}
        </button>
      ) : null}
    </div>
  );
}

export function VerificationBadge({ status, verifiedAt = null }) {
  if (!status) return null;
  const key = String(status).trim().toUpperCase();
  if (key === "PENDING" || key === "UNDER_REVIEW" || key === "UNVERIFIED") return null;
  const cfg = STATUS_STYLE_MAP[key] || { badge: "civiq-badge-muted", label: String(status) };
  const dateSuffix =
    verifiedAt && !Number.isNaN(Date.parse(verifiedAt))
      ? ` • ${new Date(verifiedAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}`
      : "";

  return (
    <span className={`civiq-badge ${cfg.badge}`} style={{ gap: "0.35rem", fontSize: "0.74rem" }}>
      {key === "VERIFIED" && <CheckCircleIcon size={13} />}
      <span>
        {cfg.label}
        {dateSuffix}
      </span>
    </span>
  );
}

export function SourceBadge({ sourceName, sourceUrl = null }) {
  if (!sourceName && !sourceUrl) return null;
  const label = sourceName || "Primary Source";
  const safeUrl = isSafeHttpUrl(sourceUrl) ? sourceUrl.trim() : null;

  if (safeUrl) {
    return (
      <a
        href={safeUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="civiq-badge civiq-badge-navy"
        style={{ fontSize: "0.74rem", textDecoration: "underline" }}
      >
        {label} ↗
      </a>
    );
  }
  return (
    <span className="civiq-badge civiq-badge-muted" style={{ fontSize: "0.74rem" }}>
      {label}
    </span>
  );
}

export function SourceAttribution({
  sourceName,
  sourceUrl = null,
  additionalSources = [],
  verificationStatus = null,
  verifiedAt = null,
  note = null,
}) {
  const extras = Array.isArray(additionalSources)
    ? additionalSources.filter((s) => s && (s.sourceName || s.sourceUrl))
    : [];

  if (!sourceName && !sourceUrl && extras.length === 0 && !verificationStatus && !note) {
    return null;
  }

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "0.65rem",
        flexWrap: "wrap",
        fontSize: "0.76rem",
        color: "var(--civiq-text-muted)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "0.45rem", flexWrap: "wrap" }}>
        <span>Source:</span>
        <SourceBadge sourceName={sourceName} sourceUrl={sourceUrl} />
        {extras.map((item, idx) => (
          <SourceBadge
            key={`${idx}-${item.sourceName || item.sourceUrl}`}
            sourceName={item.sourceName}
            sourceUrl={item.sourceUrl}
          />
        ))}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", flexWrap: "wrap" }}>
        {verificationStatus && <VerificationBadge status={verificationStatus} verifiedAt={verifiedAt} />}
        {note && <span style={{ fontWeight: 600 }}>{note}</span>}
      </div>
    </div>
  );
}
