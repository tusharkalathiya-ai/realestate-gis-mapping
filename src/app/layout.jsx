import "./globals.css";
import { DM_Sans, DM_Mono } from "next/font/google";
import { CONTACT, SITE_URL } from "@/lib/site";
import { study } from "@/data/study";

const dmSans = DM_Sans({ weight: "variable", variable: "--font-dm-sans", subsets: ["latin"], display: "swap" });
const dmMono = DM_Mono({ weight: ["400", "500"], variable: "--font-dm-mono", subsets: ["latin"], display: "swap" });

export const metadata = { metadataBase: new URL(SITE_URL), robots: { index: true, follow: true } };
export const viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${dmSans.variable} ${dmMono.variable}`}>
      <body>
        <header className="site-header">
          <strong>{study.name}</strong>
          <a className="cta" href={CONTACT}>Book a Demo</a>
        </header>
        {children}
        <footer className="site-footer">© {new Date().getFullYear()} StellarMind. All rights reserved.</footer>
      </body>
    </html>
  );
}
