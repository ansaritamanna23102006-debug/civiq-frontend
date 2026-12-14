import Link from "next/link";
import { PageHeader, SectionHeading, StatCard } from "@/components/UI";
import { ArrowRightIcon, GlobeIcon, ShieldIcon, SparklesIcon, TrendUpIcon } from "@/components/Icons";

export default function TechnologyPage() {
  return (
    <div>
      <PageHeader
        kicker="Digital Public Infrastructure"
        title="India's Technology & Innovation Ecosystem"
        description="Explore India's digital public infrastructure (DPI), real-time payments, space milestones, and semiconductor & AI readiness."
        badge={<span className="illustrative-note">Illustrative technology benchmarks</span>}
        actions={
          <Link href="/ranking" className="btn-primary btn-sm">
            <span>Global Tech Rankings</span>
            <ArrowRightIcon size={14} />
          </Link>
        }
      />

      <div className="civiq-container" style={{ paddingTop: "2.25rem", paddingBottom: "4rem" }}>
        <div className="grid-4" style={{ marginBottom: "2.5rem" }}>
          <StatCard icon={<TrendUpIcon size={20} />} value="140B+" label="Annual Real-Time UPI Txns (Est.)" meta="#1 Globally" tone="red" />
          <StatCard icon={<GlobeIcon size={20} />} value="#39" label="Global Innovation Index" meta="WIPO 2024" tone="navy" />
          <StatCard icon={<SparklesIcon size={20} />} value="200+ GW" label="Non-Fossil Power Capacity" meta="Clean Grid" tone="green" />
          <StatCard icon={<ShieldIcon size={20} />} value="1.3B+" label="Digital Identity Reach (Aadhaar)" meta="DPI Backbone" tone="gold" />
        </div>

        <SectionHeading kicker="Infrastructure Pillars" title="Key National Technology Initiatives" />
        <div className="grid-2">
          <div className="civiq-card" style={{ padding: 0, overflow: "hidden" }}>
            <img src="/images/cat-technology.jpg" alt="Indian technology and aerospace campus" style={{ width: "100%", height: 220, objectFit: "cover" }} />
            <div style={{ padding: "1.35rem" }}>
              <h3 className="civiq-h3" style={{ marginBottom: "0.45rem" }}>India Stack &amp; Digital Public Goods</h3>
              <p style={{ fontSize: "0.9rem", color: "var(--civiq-text-muted)", lineHeight: 1.6 }}>
                Open, interoperable protocols including Aadhaar, UPI, DigiLocker, and ONDC have lowered transaction friction across banking, welfare transfers, and small-business commerce.
              </p>
            </div>
          </div>
          <div className="civiq-card" style={{ padding: 0, overflow: "hidden" }}>
            <img src="/images/cat-development.jpg" alt="Modern Indian infrastructure" style={{ width: "100%", height: 220, objectFit: "cover" }} />
            <div style={{ padding: "1.35rem" }}>
              <h3 className="civiq-h3" style={{ marginBottom: "0.45rem" }}>Space, Semiconductors &amp; Clean Transit</h3>
              <p style={{ fontSize: "0.9rem", color: "var(--civiq-text-muted)", lineHeight: 1.6 }}>
                Following Chandrayaan-3 and Aditya-L1, India is expanding private launch ecosystems, domestic semiconductor fabrication units, and electrified high-speed rail corridors.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
