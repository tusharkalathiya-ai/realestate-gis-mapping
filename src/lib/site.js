// Where "Book a Demo" goes. Override with NEXT_PUBLIC_CONTACT_URL.
export const CONTACT = process.env.NEXT_PUBLIC_CONTACT_URL || "https://stellarmind.ai/contact";
// This site's own address, used for canonical links and link previews.
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL : "http://localhost:3000")
).replace(/\/$/, "");
