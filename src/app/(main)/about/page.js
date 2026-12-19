import Link from "next/link";
import { FeatureCard, PageHeader, SectionHeading } from "@/components/UI";
import { BookOpenIcon, GlobeIcon, ParliamentIcon, ScalesIcon, ShieldIcon, TrendUpIcon } from "@/components/Icons";

export default function AboutPage() {
  return (
    <div>
      <PageHeader
        kicker="Platform Mission"
        title="About Perspective Prism"
        description="Perspective Prism is an independent Indian Civic Intelligence Platform built around a single editorial principle: Facts. Not Opinions."
        badge={<span className="civiq-badge civiq-badge-gold">Understand India. Decide Better.</span>}
      />

      <div className="civiq-container" style={{ paddingTop: "2.25rem", paddingBottom: "4rem" }}>
        <div className="grid-2" style={{ marginBottom: "2.5rem" }}>
          <div className="civiq-card">
            <h2 className="civiq-h3" style={{ marginBottom: "0.6rem" }}>Why Perspective Prism Exists</h2>
            <p style={{ fontSize: "0.94rem", color: "var(--civiq-text-muted)", lineHeight: 1.7 }}>
              Public discourse is often fragmented across opinionated headlines. Perspective Prism brings together constitutional education, macroeconomic indicators, state-level governance data, party records, manifestos, and international benchmarks in one structured, non-partisan workspace.
            </p>
          </div>
          <div className="civiq-card">
            <h2 className="civiq-h3" style={{ marginBottom: "0.6rem" }}>Editorial Neutrality Charter</h2>
            <p style={{ fontSize: "0.94rem", color: "var(--civiq-text-muted)", lineHeight: 1.7 }}>
              Every political party, coalition, and elected representative is presented with equal visual weight, standardized metrics, and explicit differentiation between verified institutional frameworks and illustrative UI mock datasets.
            </p>
          </div>
        </div>

        <SectionHeading kicker="Core Pillars" title="Explore the Platform" />
        <div className="grid-3">
          <FeatureCard icon={<TrendUpIcon size={22} />} title="National Dashboard" description="Economic growth, CPI inflation, literacy, healthcare & state GDP." href="/dashboard" tag="Analytics" />
          <FeatureCard icon={<ScalesIcon size={22} />} title="Constitution & Book" description="Read constitutional articles alongside simplified citizen explanations." href="/constitution" tag="Civic Law" />
          <FeatureCard icon={<ParliamentIcon size={22} />} title="Politics & Accountability" description="Compare representatives, party manifestos, and election promises." href="/comparison" tag="Transparency" />
          <FeatureCard icon={<GlobeIcon size={22} />} title="Global Rankings" description="Benchmark India across 10 international development & economic indices." href="/ranking" tag="Global" />
          <FeatureCard icon={<BookOpenIcon size={22} />} title="History Since 1947" description="Interactive 1947–2026 timeline of democracy, laws & science." href="/history" tag="Timeline" />
          <FeatureCard icon={<ShieldIcon size={22} />} title="Data Sources & FAQ" description="Review our citation framework and methodology notes." href="/sources" tag="Methodology" />
        </div>
      </div>
    </div>
  );
}
