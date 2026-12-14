import "./globals.css";

export const metadata = {
  title: "CIVIQ – India's Civic Intelligence Platform",
  description:
    "Understand India. Decide Better. Explore India's political landscape, economic performance, Constitution, and democratic systems with facts, data, and transparency.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
