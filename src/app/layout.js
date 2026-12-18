import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import { LanguageProvider } from "@/context/LanguageContext";
import CivicSenseWidget from "@/components/civicSense/CivicSenseWidget";

export const metadata = {
  title: "CIVIQ — Know more. Verify everything.",
  description:
    "CIVIQ brings together verified information and public data on India's politics, economy and governance, so you can check a claim before you share it.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@600;700;800&family=Inter:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body suppressHydrationWarning>
        <LanguageProvider>
          <AuthProvider>
            {children}
            <CivicSenseWidget />
          </AuthProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
