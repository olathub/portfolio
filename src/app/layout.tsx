import type { Metadata } from "next";
import { Sora, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/portfolio/theme-provider";
import { LanguageProvider } from "@/lib/i18n";
import { fr } from "@/lib/i18n/fr";
import { identity, withBasePath } from "@/lib/portfolio-data";
import { Toaster } from "@/components/ui/toaster";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

/**
 * Métadonnées statiques compatibles avec l'export GitHub Pages (`output: "export"`).
 * La langue active (<html lang> et document.title) est synchronisée côté client
 * par `LanguageProvider` selon `localStorage` et le cookie `ja-locale`.
 */
export const metadata: Metadata = {
  metadataBase: new URL(identity.portfolioUrl),
  title: fr.meta.title,
  description: fr.meta.description,
  keywords: [...fr.meta.keywords],
  authors: [{ name: identity.fullName, url: identity.portfolioUrl }],
  icons: {
    icon: withBasePath("/ja-icon.svg"),
  },
  openGraph: {
    title: fr.meta.ogTitle,
    description: fr.meta.ogDescription,
    url: identity.portfolioUrl,
    type: "website",
    locale: "fr_FR",
    alternateLocale: ["en_US"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body
        className={`${sora.variable} ${inter.variable} ${jetbrains.variable} font-sans antialiased bg-background text-foreground`}
      >
        <ThemeProvider>
          <LanguageProvider>
            {children}
            <Toaster />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
