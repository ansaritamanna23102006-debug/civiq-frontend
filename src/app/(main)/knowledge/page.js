import Link from "next/link";
import { FeatureCard, PageHeader, SectionHeading } from "@/components/UI";
import { ArrowRightIcon, BookOpenIcon, ParliamentIcon, ScalesIcon } from "@/components/Icons";

export default function KnowledgePage() {
  return (
    <div>
      <PageHeader
        kicker="Civic Literacy Hub"
        title="Perspective Prism Knowledge & Explainers"
        description="Foundational explainers on how India's Constitution, Union Parliament, Federalism, and Electoral System function."
        actions={
          <Link href="/constitution-book" className="btn-primary btn-sm">
            <span>Open Constitution Book</span>
            <ArrowRightIcon size={14} />
          </Link>
        }
      />

      <div className="civiq-container" style={{ paddingTop: "2.25rem", paddingBottom: "4rem" }}>
        <SectionHeading kicker="Guides" title="Essential Democratic Explainers" />
        <div className="grid-3">
          <FeatureCard
            icon={<ScalesIcon size={22} />}
            title="How Fundamental Rights Work"
            description="Understand Articles 12–35 and how citizens enforce rights through Supreme Court & High Court writs."
            href="/constitution"
            tag="Part III"
          />
          <FeatureCard
            icon={<ParliamentIcon size={22} />}
            title="Lok Sabha vs Rajya Sabha"
            description="Learn how bills pass both chambers, Money Bill rules, and coalition majority formation."
            href="/ruling-pm"
            tag="Parliament"
          />
          <FeatureCard
            icon={<BookOpenIcon size={22} />}
            title="75+ Years of Indian Reforms"
            description="Trace constitutional amendments, 1991 liberalisation, RTI, GST, and digital infrastructure."
            href="/history"
            tag="1947–2026"
          />
        </div>
      </div>
    </div>
  );
}
