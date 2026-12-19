"use client";

import Image from "next/image";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import Navbar from "./Navbar";
import Footer from "./Footer";
import "./landing.css";

const TOPICS = [
  ["/politics", "Politics"],
  ["/dashboard", "Economy"],
  ["/constitution", "Constitution"],
  ["/map", "States"],
  ["/aqi", "Air quality"],
  ["/history", "History"],
];

// Real, checkable claims; each verdict cites a primary document.
const CHECKS = [
  {
    claim: "The voting age in India is 21.",
    verdict: "False",
    tone: "false",
    note: "Lowered from 21 to 18 by the Sixty-first Amendment.",
    source: "Constitution (Sixty-first Amendment) Act, 1988",
  },
  {
    claim: "The Lok Sabha has 543 elected seats.",
    verdict: "True",
    tone: "true",
    note: "One seat for each parliamentary constituency.",
    source: "Delimitation of Constituencies Order, 2008",
  },
  {
    claim: "Every MP spends ₹5 crore a year on local works.",
    verdict: "Partly true",
    tone: "partial",
    note: "The ₹5 crore is right, but the MP only recommends works. The district authority sanctions and pays.",
    source: "MPLADS Guidelines, 2023",
  },
  {
    claim: "More than 64 crore votes were cast in the 2024 general election.",
    verdict: "True",
    tone: "true",
    note: "The Commission put turnout at 64.2 crore voters.",
    source: "Election Commission of India, briefing of 3 June 2024",
  },
];

const RECORD_ROWS = [
  ["Declared assets and liabilities", "Form 26 affidavit"],
  ["Criminal cases, as declared", "Form 26 affidavit"],
  ["Education and occupation", "Form 26 affidavit"],
  ["Works recommended under MPLADS", "MPLADS portal"],
  ["Funds released and spent", "MPLADS portal"],
];

const REPORTS = [
  {
    title: "The real story behind electoral bonds",
    dek: "Following the donations through what parties and the State Bank were made to disclose.",
    topic: "Campaign finance",
    href: "/promises",
  },
  {
    title: "Air quality in North India, and who answers for it",
    dek: "Which agency measures the air, which one is meant to act, and what the readings show.",
    topic: "Environment",
    href: "/dashboard",
  },
  {
    title: "The cost of political promises",
    dek: "Manifesto pledges set against the budgets that were passed and the work that was done.",
    topic: "Accountability",
    href: "/manifesto",
  },
];

const SOURCES = [
  ["Election Commission of India", "Candidate affidavits, results and turnout"],
  ["ADR and MyNeta", "Affidavit summaries for sitting Lok Sabha MPs"],
  ["MPLADS portal, Ministry of Statistics", "Works each MP recommended and the money spent"],
  ["Central Pollution Control Board", "Air-quality bands; hourly readings from Open-Meteo"],
  ["International Monetary Fund", "India's growth and inflation series"],
];

export default function LandingPage() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="lp">
      <a className="lp-skip" href="#main-content">
        Skip to content
      </a>
      <Navbar />

      <main id="main-content">
        <section className="lp-hero" aria-labelledby="hero-heading">
          <Image
            src="/images/sansad-bhavan-hero.jpg"
            alt="The circular Sansad Bhavan in New Delhi, its colonnade behind trees and a red sandstone wall"
            fill
            priority
            sizes="100vw"
            className="lp-hero-photo"
          />
          <div className="site-wrap lp-hero-inner">
            <div className="lp-hero-copy">
              <h1 id="hero-heading">Check what&rsquo;s said about India against the public record.</h1>
              <p className="lp-hero-lead">
                Sworn affidavits from every Lok Sabha MP, what they spent on local works, today&rsquo;s
                air-quality readings and the growth figures behind the speeches. Each number sits next to
                the document it came from.
              </p>
              <div className="lp-actions">
                <Link href="/fact-check" className="site-btn site-btn-red">
                  Check a claim
                </Link>
                <Link href="/scanner" className="site-btn site-btn-line">
                  Look up an MP
                </Link>
              </div>
            </div>

            <nav className="lp-topics" aria-label="Topics">
              {TOPICS.map(([href, label]) => (
                <Link key={href} href={href}>
                  {label}
                </Link>
              ))}
            </nav>
          </div>
        </section>

        <section className="lp-section" aria-labelledby="checks-heading">
          <div className="site-wrap">
            <div className="lp-head">
              <h2 id="checks-heading">Recent fact checks, with the documents behind them</h2>
              <p>
                We record the claim, find the primary document and publish the verdict beside it. You can open
                the same document and check our reading.
              </p>
            </div>

            <ol className="lp-ledger">
              {CHECKS.map((item) => (
                <li key={item.claim} className="lp-ledger-row">
                  <p className="lp-ledger-claim">&ldquo;{item.claim}&rdquo;</p>
                  <p className={`lp-verdict lp-verdict-${item.tone}`}>{item.verdict}</p>
                  <div className="lp-ledger-note">
                    <p>{item.note}</p>
                    <p className="lp-source">{item.source}</p>
                  </div>
                </li>
              ))}
            </ol>

            <Link href="/fact-check" className="lp-more">
              All fact checks
            </Link>
          </div>
        </section>

        <section className="lp-section lp-section-rule" aria-labelledby="record-heading">
          <div className="site-wrap lp-split">
            <div>
              <h2 id="record-heading">Everything your MP has sworn to, on one page</h2>
              <p className="lp-body">
                Before every election, candidates file a sworn affidavit with the Election Commission. Perspective Prism
                reads those filings and puts them beside the MP&rsquo;s local-area spending, so you see both
                at once.
              </p>
              <form action="/scanner" className="lp-search" role="search">
                <label htmlFor="mp-search">MP or constituency</label>
                <div className="lp-search-row">
                  <input id="mp-search" name="q" type="search" placeholder="e.g. Varanasi" autoComplete="off" />
                  <button type="submit" className="site-btn site-btn-ink">
                    Search records
                  </button>
                </div>
              </form>
            </div>

            <div className="lp-sheet" aria-label="What an MP record contains">
              <p className="lp-sheet-title">Record sheet &middot; Lok Sabha MP</p>
              <dl>
                {RECORD_ROWS.map(([field, source]) => (
                  <div key={field}>
                    <dt>{field}</dt>
                    <dd>{source}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section className="lp-section lp-section-rule" aria-labelledby="reports-heading">
          <div className="site-wrap">
            <div className="lp-head">
              <h2 id="reports-heading">Longer reports, built from the same records</h2>
            </div>
            <ul className="lp-reports">
              {REPORTS.map((report) => (
                <li key={report.title}>
                  <Link href={report.href} className="lp-report">
                    <span className="lp-report-topic">{report.topic}</span>
                    <span className="lp-report-title">{report.title}</span>
                    <span className="lp-report-dek">{report.dek}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="lp-section lp-sources" aria-labelledby="sources-heading">
          <div className="site-wrap lp-split">
            <div>
              <h2 id="sources-heading">Where the figures come from</h2>
              <p className="lp-body">
                The dashboard, the state map and the manifesto tracker use the same sources and need a free
                account.
              </p>
              <div className="lp-actions">
                {isAuthenticated ? (
                  <Link href="/dashboard" className="site-btn site-btn-ink">
                    Open the dashboard
                  </Link>
                ) : (
                  <>
                    <Link href="/register" className="site-btn site-btn-ink">
                      Create an account
                    </Link>
                    <Link href="/login" className="site-btn site-btn-quiet">
                      Sign in
                    </Link>
                  </>
                )}
              </div>
            </div>

            <dl className="lp-source-list">
              {SOURCES.map(([name, what]) => (
                <div key={name}>
                  <dt>{name}</dt>
                  <dd>{what}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
