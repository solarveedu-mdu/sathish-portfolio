import type { Metadata, Viewport } from "next";
import { Manrope, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { profile, site, company } from "@/data/portfolio";
import { isFilled } from "@/lib/content";
import { Providers } from "@/components/providers/Providers";
import { Preloader } from "@/components/Preloader";
import { Cursor } from "@/components/Cursor";
import { StructuredData } from "@/components/StructuredData";
import { ScrollProgress } from "@/components/ScrollProgress";

const sans = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const serif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const personName = isFilled(profile.name) ? profile.displayName : null;
const title = personName ? site.title : `${profile.designation}, ${company.name}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s — ${personName ?? company.name}` },
  description: site.description,
  keywords: site.keywords,
  applicationName: personName ?? company.name,
  ...(personName ? { authors: [{ name: personName }], creator: personName } : {}),
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: personName ?? company.name,
    title,
    description: site.description,
    locale: site.locale,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: site.description,
  },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#05071a",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${sans.variable} ${serif.variable} ${mono.variable} antialiased`}>
      <body>
        <a
          href="#main"
          className="fixed top-3 left-3 z-[110] -translate-y-24 rounded-full bg-sun px-4 py-2 text-sm font-medium text-night transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <StructuredData />
        <Providers>
          <Preloader />
          <Cursor />
          <ScrollProgress />
          {children}
        </Providers>
        <div aria-hidden className="grain" />
      </body>
    </html>
  );
}
