import { PageHeader, SectionHeading } from "@/components/UI";

const SOURCES_LIST = [
  { name: "Constitution of India & Legislative Department", scope: "Constitutional Articles, Schedules & Amendments framework", domain: "Law & Governance" },
  { name: "Election Commission of India (ECI)", scope: "Party classifications, election history & candidate affidavit structures", domain: "Elections" },
  { name: "Parliament of India (Lok Sabha & Rajya Sabha Secretariats)", scope: "Chamber strengths, attendance, questions & legislative business structure", domain: "Parliament" },
  { name: "Ministry of Statistics & Programme Implementation (MoSPI)", scope: "GDP, CPI inflation, PLFS labour & state domestic product frameworks", domain: "Economy" },
  { name: "Reserve Bank of India (RBI) & NPCI", scope: "Macroeconomic indicators and digital payment volume benchmarks", domain: "Finance & Tech" },
  { name: "IMF / World Bank / UNDP / WIPO", scope: "International rankings, HDI, GII & competitiveness methodologies", domain: "Global Rankings" },
];

export default function SourcesPage() {
  return (
    <div>
      <PageHeader
        kicker="Citations & Transparency"
        title="Data Sources & Methodology"
        description="Perspective Prism distinguishes clearly between verified institutional frameworks and illustrative frontend mock values."
        badge={<span className="illustrative-note">Frontend Prototype &bull; No live API connections</span>}
      />

      <div className="civiq-container" style={{ paddingTop: "2.25rem", paddingBottom: "4rem" }}>
        <SectionHeading kicker="Reference Registries" title="Institutional Benchmarks Modeled in Perspective Prism" />
        <div className="civiq-table-wrap">
          <table className="civiq-table">
            <thead>
              <tr>
                <th>Institution / Registry</th>
                <th>Domain</th>
                <th>Civic Scope</th>
              </tr>
            </thead>
            <tbody>
              {SOURCES_LIST.map((src) => (
                <tr key={src.name}>
                  <td><strong style={{ color: "var(--civiq-navy)" }}>{src.name}</strong></td>
                  <td><span className="civiq-badge civiq-badge-gold">{src.domain}</span></td>
                  <td style={{ color: "var(--civiq-text-muted)" }}>{src.scope}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
