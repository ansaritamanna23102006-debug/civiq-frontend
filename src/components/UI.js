import React from "react";
import Link from "next/link";
import { ArrowRightIcon } from "./Icons";
import { SourceAttribution } from "./DataStates";

export function PageHeader({ kicker, title, description, badge, actions }) {
  return (
    <section
      style={{
        background: "var(--civiq-ivory)",
        borderBottom: "1px solid var(--civiq-border)",
        padding: "1.65rem 0 1.45rem",
      }}
    >
      <div className="civiq-container">
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "1.25rem" }}>
          <div style={{ maxWidth: "740px" }}>
            {kicker && (
              <div className="civiq-kicker" style={{ marginBottom: "0.45rem" }}>
                <span style={{ width: 16, height: 2.5, background: "var(--civiq-red)", borderRadius: 99 }} />
                <span>{kicker}</span>
                <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--civiq-gold)" }} />
              </div>
            )}
            <h1 className="civiq-h1" style={{ marginBottom: "0.55rem" }}>
              {title}
            </h1>
            {description && (
              <p className="civiq-lead" style={{ maxWidth: "660px", fontSize: "0.96rem" }}>
                {description}
              </p>
            )}
            {badge && <div style={{ marginTop: "0.85rem" }}>{badge}</div>}
          </div>
          {actions && <div style={{ display: "flex", flexWrap: "wrap", gap: "0.65rem" }}>{actions}</div>}
        </div>
      </div>
    </section>
  );
}

export function SectionHeading({ kicker, title, description, actionHref, actionLabel }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "1rem", marginBottom: "2rem" }}>
      <div style={{ maxWidth: "660px" }}>
        {kicker && (
          <div className="civiq-kicker" style={{ marginBottom: "0.4rem" }}>
            {kicker}
          </div>
        )}
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          <span style={{ width: 4, height: 26, borderRadius: 99, background: "var(--civiq-red)", flexShrink: 0 }} />
          <h2 className="civiq-h2">{title}</h2>
        </div>
        {description && (
          <p className="civiq-lead" style={{ marginTop: "0.55rem", fontSize: "0.98rem" }}>
            {description}
          </p>
        )}
      </div>
      {actionHref && actionLabel && (
        <Link href={actionHref} className="btn-secondary btn-sm">
          <span>{actionLabel}</span>
          <ArrowRightIcon size={14} />
        </Link>
      )}
    </div>
  );
}

export function StatCard({ icon, value, label, meta, tone = "red" }) {
  const toneColors = {
    red: { bg: "var(--civiq-red-soft)", fg: "var(--civiq-red)" },
    gold: { bg: "var(--civiq-gold-soft)", fg: "#9A6A0F" },
    navy: { bg: "var(--civiq-cream)", fg: "var(--civiq-charcoal)" },
    green: { bg: "var(--civiq-green-soft)", fg: "#116631" },
  };
  const c = toneColors[tone] || toneColors.red;

  return (
    <div className="civiq-card civiq-card-hover" style={{ padding: "1.25rem" }}>
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "0.75rem", marginBottom: "0.75rem" }}>
        <div
          style={{
            width: 42,
            height: 42,
            borderRadius: "10px",
            background: c.bg,
            color: c.fg,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {icon}
        </div>
        {meta && (
          <span className="civiq-badge civiq-badge-muted" style={{ fontSize: "0.7rem", padding: "0.18rem 0.55rem" }}>
            {meta}
          </span>
        )}
      </div>
      <div style={{ fontSize: "1.55rem", fontWeight: 800, color: "var(--civiq-navy)", lineHeight: 1.15 }}>
        {value}
      </div>
      <div style={{ fontSize: "0.84rem", fontWeight: 600, color: "var(--civiq-text-muted)", marginTop: "0.25rem" }}>
        {label}
      </div>
    </div>
  );
}

export function ChartCard({
  title,
  subtitle,
  source,
  sourceUrl = null,
  verificationStatus = null,
  verifiedAt = null,
  sourceNote = undefined,
  controls,
  children,
}) {
  const hasRealAttribution = Boolean(sourceUrl || verificationStatus || sourceNote !== undefined);
  return (
    <div className="civiq-card" style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-start", justifyContent: "space-between", gap: "0.75rem" }}>
        <div>
          <h3 className="civiq-h3">{title}</h3>
          {subtitle && (
            <p style={{ fontSize: "0.84rem", color: "var(--civiq-text-muted)", marginTop: "0.2rem" }}>
              {subtitle}
            </p>
          )}
        </div>
        {controls && <div>{controls}</div>}
      </div>
      <div style={{ flex: 1 }}>{children}</div>
      {hasRealAttribution ? (
        <div style={{ borderTop: "1px solid #F1ECE4", paddingTop: "0.65rem" }}>
          <SourceAttribution
            sourceName={source}
            sourceUrl={sourceUrl}
            verificationStatus={verificationStatus}
            verifiedAt={verifiedAt}
            note={sourceNote}
          />
        </div>
      ) : source ? (
        <div style={{ borderTop: "1px solid #F1ECE4", paddingTop: "0.65rem", fontSize: "0.75rem", color: "var(--civiq-text-muted)", display: "flex", justifyContent: "space-between", gap: "0.5rem", flexWrap: "wrap" }}>
          <span>Source / Reference: {source}</span>
          <span style={{ color: "#8A6405", fontWeight: 600 }}>Illustrative UI Dataset</span>
        </div>
      ) : null}
    </div>
  );
}

export function StatusBadge({ status }) {
  const styles = {
    Completed: "civiq-badge-green",
    "Partially Completed": "civiq-badge-gold",
    "In Progress": "civiq-badge-navy",
    "Not Completed": "civiq-badge-red",
    "Insufficient Evidence": "civiq-badge-muted",
  };
  return <span className={`civiq-badge ${styles[status] || "civiq-badge-muted"}`}>{status}</span>;
}

export function FeatureCard({ icon, title, description, href, tag }) {
  return (
    <Link href={href} className="civiq-card civiq-card-hover" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "1rem" }}>
      <div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "0.9rem" }}>
          <div
            style={{
              width: 46,
              height: 46,
              borderRadius: "12px",
              background: "var(--civiq-cream)",
              border: "1px solid var(--civiq-border)",
              color: "var(--civiq-red)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {icon}
          </div>
          {tag && <span className="civiq-badge civiq-badge-muted">{tag}</span>}
        </div>
        <h3 className="civiq-h3" style={{ marginBottom: "0.4rem" }}>
          {title}
        </h3>
        <p style={{ fontSize: "0.9rem", color: "var(--civiq-text-muted)", lineHeight: 1.55 }}>{description}</p>
      </div>
      <div style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", fontSize: "0.86rem", fontWeight: 700, color: "var(--civiq-red)" }}>
        <span>Explore</span>
        <ArrowRightIcon size={14} />
      </div>
    </Link>
  );
}
