import type { Metadata } from "next";
import { Roboto, Instrument_Serif } from "next/font/google";
import { content } from "@/lib/content";
import "./globals.css";

/*
  Fonts. Each theme picks from the loaded vars (see app/theme.css):
  - the default theme uses --font-roboto for everything
  - editorial-serif uses --font-instrument-serif for headings and a neutral sans body
  Load a project's own font here when its theme needs one.
*/
const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700", "800"],
  variable: "--font-roboto",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-instrument-serif",
  display: "swap",
});

// SEO + Open Graph so a pasted link previews well. Fill per project in lib/content.ts.
export const metadata: Metadata = {
  title: `${content.projectName} — ${content.hero.headline}`,
  description: content.hero.subhead,
  openGraph: {
    title: `${content.projectName} — ${content.hero.headline}`,
    description: content.hero.subhead,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${content.projectName} — ${content.hero.headline}`,
    description: content.hero.subhead,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${roboto.variable} ${instrumentSerif.variable}`}>
      <body>{children}</body>
    </html>
  );
}
