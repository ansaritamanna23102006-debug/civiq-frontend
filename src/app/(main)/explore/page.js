import { FeatureCard, PageHeader, SectionHeading } from "@/components/UI";
import {
  BookOpenIcon,
  CheckCircleIcon,
  GlobeIcon,
  MapPinIcon,
  ParliamentIcon,
  ScalesIcon,
  SparklesIcon,
  TrendUpIcon,
  UsersIcon,
} from "@/components/Icons";

export default function ExplorePage() {
  return (
    <div>
      <PageHeader
        kicker="CIVIQ Directory"
        title="Explore India's Civic Portals"
        description="Navigate every analytical dashboard, educational archive, political directory, and accountability tracker inside CIVIQ."
      />

      <div className="civiq-container" style={{ paddingTop: "2.25rem", paddingBottom: "4rem" }}>
        <SectionHeading kicker="All Modules" title="16+ Civic Intelligence Modules" />
        <div className="grid-3">
          <FeatureCard icon={<TrendUpIcon size={22} />} title="National Dashboard" description="KPIs, GDP growth, population trends, sector mix & state comparison." href="/dashboard" tag="Analytics" />
          <FeatureCard icon={<MapPinIcon size={22} />} title="Interactive India Map" description="Inspect all states & UTs: CM, Governor, GSDP, literacy & seats." href="/map" tag="Geography" />
          <FeatureCard icon={<ScalesIcon size={22} />} title="Constitution Overview" description="Preamble, Fundamental Rights, Duties, DPSP & Amendments." href="/constitution" tag="Law" />
          <FeatureCard icon={<BookOpenIcon size={22} />} title="Constitution Book" description="Digital reader with Articles, Schedules, Search & Bookmarks." href="/constitution-book" tag="Reader" />
          <FeatureCard icon={<BookOpenIcon size={22} />} title="History (1947–2026)" description="Nine historical eras of independent India with milestone filters." href="/history" tag="Timeline" />
          <FeatureCard icon={<ParliamentIcon size={22} />} title="Current Government" description="Prime Minister, Union Cabinet, Opposition & Parliament seats." href="/ruling-pm" tag="Executive" />
          <FeatureCard icon={<UsersIcon size={22} />} title="Political Parties" description="Equal-treatment directory of National & Regional parties." href="/politics" tag="Directory" />
          <FeatureCard icon={<UsersIcon size={22} />} title="Politician Comparison" description="Side-by-side records: education, assets, attendance & questions." href="/comparison" tag="Compare" />
          <FeatureCard icon={<CheckCircleIcon size={22} />} title="Manifestos & Promises" description="Search party manifestos and track promise delivery status." href="/promises" tag="Accountability" />
          <FeatureCard icon={<GlobeIcon size={22} />} title="Global Rankings" description="Where India stands across 10 international indices & sources." href="/ranking" tag="Rankings" />
          <FeatureCard icon={<SparklesIcon size={22} />} title="CIVIQ Assistant" description="Interactive civic Q&A interface with mock knowledge briefs." href="/assistant" tag="Interactive" />
          <FeatureCard icon={<BookOpenIcon size={22} />} title="FAQ & Methodology" description="Clear answers on data neutrality, sources & platform usage." href="/faq" tag="Help" />
        </div>
      </div>
    </div>
  );
}
