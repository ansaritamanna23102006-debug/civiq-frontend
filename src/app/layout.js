import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import CivicSenseWidget from "@/components/civicSense/CivicSenseWidget";

export const metadata = {
  title: "Perspective Prism — India's public record, checked",
  description:
    "Perspective Prism brings together verified information and public data on India's politics, economy and governance, so you can check a claim before you share it.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,400;6..72,500;6..72,600&family=IBM+Plex+Sans:wght@400;500;600&family=IBM+Plex+Sans+Devanagari:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body suppressHydrationWarning>
        <AuthProvider>
          {children}
          <CivicSenseWidget />
        </AuthProvider>
      </body>
    </html>
  );
}
