import Link from "next/link";

const navItems = [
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

export default function MainLayout({ children }) {
  return (
    <>
      <header className="site-header">
        <nav className="site-nav">
          <Link href="/" className="brand">
            Civiq
          </Link>
          <div className="nav-links">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </div>
          <div className="auth-links">
            <Link href="/login">Login</Link>
            <Link href="/register">Register</Link>
          </div>
        </nav>
      </header>
      <main className="container">{children}</main>
    </>
  );
}
