import type { Metadata } from "next";
import { Unbounded, Manrope } from "next/font/google";
import SiteEvents from "@/components/SiteEvents";
import StickyCta from "@/components/StickyCta";
import { CRASH_GUARD_SCRIPT } from "@/lib/crash-guard";
import "./globals.css";

const display = Unbounded({
  subsets: ["latin", "cyrillic"],
  weight: ["500", "700", "800"],
  variable: "--font-display",
});

const body = Manrope({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://laserstella.com"),
  title: "Лазерная эпиляция в Душанбе и Худжанде от 75 сомони | STELLA",
  description:
    "Лазерная эпиляция с Гарантией результата. Первый визит от 75 сомони. Все мастера — женщины, приватность и деликатность. Студии в Душанбе и Худжанде.",
  alternates: {
    canonical: "https://laserstella.com/",
  },
  openGraph: {
    title: "Лазерная эпиляция в Душанбе и Худжанде от 75 сомони | STELLA",
    description:
      "Лазерная эпиляция с Гарантией результата. Первый визит от 75 сомони. Все мастера — женщины.",
    url: "https://laserstella.com/",
    siteName: "STELLA",
    locale: "ru_TJ",
    type: "website",
    images: [
      {
        url: "https://laserstella.com/images/og-cover.jpg",
        width: 1200,
        height: 630,
        alt: "STELLA — студия лазерной эпиляции в Душанбе и Худжанде",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Лазерная эпиляция в Душанбе и Худжанде от 75 сомони | STELLA",
    description:
      "Лазерная эпиляция с Гарантией результата. Первый визит от 75 сомони.",
    images: ["https://laserstella.com/images/og-cover.jpg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru" className={`${display.variable} ${body.variable}`}>
      <body className="font-body antialiased">
        <script dangerouslySetInnerHTML={{ __html: CRASH_GUARD_SCRIPT }} />
        {children}
        <StickyCta />
        <SiteEvents />
      </body>
    </html>
  );
}
