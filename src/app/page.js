import Link from "next/link";

const sections = [
  { href: "/news", label: "News" },
  { href: "/explore", label: "Explore" },
  { href: "/technology", label: "Technology" },
  { href: "/politics", label: "Politics" },
  { href: "/rankings", label: "Rankings" },
  { href: "/comparison", label: "Comparison" },
  { href: "/india-map", label: "India Map" },
  { href: "/knowledge", label: "Knowledge" },
  { href: "/about", label: "About" },
  { href: "/sources", label: "Sources" },
];

export default function HomePage() {
  return (
    <main className="container">
      <h1 className="page-title">Civiq</h1>
      <p className="page-desc">Select a section to get started.</p>
      <div className="card-grid">
        {sections.map((section) => (
          <Link key={section.href} href={section.href} className="card">
            {section.label}
          </Link>
        ))}
        <Link href="/login" className="card">
          Login
        </Link>
        <Link href="/register" className="card">
          Register
        </Link>
      </div>
    </main>
  );
}
