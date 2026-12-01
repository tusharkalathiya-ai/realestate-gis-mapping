import "./globals.css";
import { DM_Sans, DM_Mono } from "next/font/google";
import { SITE_URL } from "@/lib/site";

const dmSans = DM_Sans({ weight: "variable", variable: "--font-dm-sans", subsets: ["latin"], display: "swap" });
const dmMono = DM_Mono({ weight: ["400", "500"], variable: "--font-dm-mono", subsets: ["latin"], display: "swap" });

export const metadata = { metadataBase: new URL(SITE_URL), robots: { index: true, follow: true } };
export const viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${dmSans.variable} ${dmMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
