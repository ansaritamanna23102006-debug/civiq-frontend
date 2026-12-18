import Link from "next/link";
import { Wordmark } from "./Navbar";

const COLUMNS = [
  {
    title: "Tools",
    links: [
      ["/fact-check", "Fact checks"],
      ["/comparison", "Compare leaders and parties"],
      ["/scanner", "MP records"],
      ["/investigations", "Reports"],
    ],
  },
  {
    title: "Topics",
    links: [
      ["/politics", "Politics and Parliament"],
      ["/dashboard", "Economy"],
      ["/constitution", "Constitution"],
      ["/aqi", "Air quality"],
      ["/history", "India since 1947"],
    ],
  },
  {
    title: "About",
    links: [
      ["/sources", "Sources and method"],
      ["/about", "About CIVIQ"],
      ["/faq", "Questions"],
    ],
  },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-wrap site-footer-grid">
        <div className="site-footer-brand">
          <Wordmark />
          <p>India&rsquo;s public record, with the source beside every figure.</p>
        </div>
        {COLUMNS.map((col) => (
          <div key={col.title}>
            <h2>{col.title}</h2>
            <ul>
              {col.links.map(([href, label]) => (
                <li key={href}>
                  <Link href={href}>{label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="site-wrap site-footer-base">
        <p>&copy; 2026 CIVIQ</p>
        <p>Sansad Bhavan photograph: Ministry of Parliamentary Affairs, Government of India, GODL-India, via Wikimedia Commons.</p>
      </div>
    </footer>
  );
}
