import Link from "next/link";
import { PageHeader, SectionHeading } from "@/components/UI";
import { ArrowRightIcon } from "@/components/Icons";
import { LATEST_CIVIC_UPDATES } from "@/data/nationalData";

export default function NewsPage() {
  return (
    <div>
      <PageHeader
        kicker="Civic Bulletins"
        title="Information Updates & Briefings"
        description="CIVIQ is not a breaking-news feed — we publish structured civic data updates, legislative summaries, and indicator releases."
        badge={<span className="illustrative-note">Illustrative civic bulletins for frontend demonstration</span>}
      />

      <div className="civiq-container" style={{ paddingTop: "2.25rem", paddingBottom: "4rem" }}>
        <SectionHeading kicker="Recent Bulletins" title="National & Policy Briefings" />
        <div className="grid-3" style={{ marginBottom: "2.5rem" }}>
          {LATEST_CIVIC_UPDATES.map((item) => (
            <div key={item.title} className="civiq-card civiq-card-hover">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.75rem" }}>
                <span className="civiq-badge civiq-badge-red">{item.tag}</span>
                <span style={{ fontSize: "0.78rem", color: "var(--civiq-text-muted)", fontWeight: 600 }}>{item.date}</span>
              </div>
              <h3 className="civiq-h3" style={{ marginBottom: "0.45rem" }}>{item.title}</h3>
              <p style={{ fontSize: "0.88rem", color: "var(--civiq-text-muted)", lineHeight: 1.6 }}>{item.summary}</p>
            </div>
          ))}
        </div>

        <div className="civiq-card-cream" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "1rem" }}>
          <div>
            <h3 className="civiq-h3">Looking for Live-Style Data Visualizations?</h3>
            <p style={{ fontSize: "0.9rem", color: "var(--civiq-text-muted)" }}>
              Explore interactive charts and indicators inside the National Intelligence Dashboard.
            </p>
          </div>
          <Link href="/dashboard" className="btn-primary btn-sm">
            <span>Open Dashboard</span>
            <ArrowRightIcon size={14} />
          </Link>
        </div>
      </div>
    </div>
  );
}
