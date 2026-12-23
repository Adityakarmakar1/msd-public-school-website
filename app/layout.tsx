import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";

const display = Fraunces({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const body = Manrope({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://msdpublicschoolsidki.in"),
  title: { default: "M.S.D. Public School — Sidki, Saharanpur, U.P.", template: "%s — M.S.D. Public School" },
  description:
    "M.S.D. Public School, Sidki, Saharanpur — CBSE-affiliated English-medium co-educational school. Admission, school rules, campus, news and mandatory public disclosure.",
  openGraph: {
    title: "M.S.D. Public School — Sidki, Saharanpur, U.P.",
    description: "Enter to Learn, Depart to Serve.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <head>
        <link rel="preload" as="image" href="/media/msd/hero/still-a.webp" />
        <link rel="preload" as="image" href="/media/msd/welcome-primary.webp" />
        <link rel="preload" as="image" href="/media/msd/hero/hero-wide.webp" />
      </head>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        {children}
      </body>
    </html>
  );
}
