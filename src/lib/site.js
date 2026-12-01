// This site's own address (canonical links and link previews).
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL : "http://localhost:3000")
).replace(/\/$/, "");

// Where "Book a demo" / "Send us a drawing" go. Set NEXT_PUBLIC_CONTACT_URL
// (for example mailto:you@example.com or a booking page). Until then it scrolls to the bottom section.
export const CONTACT = process.env.NEXT_PUBLIC_CONTACT_URL || "#contact";
