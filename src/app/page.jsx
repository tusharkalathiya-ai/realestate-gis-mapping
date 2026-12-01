import LandingPage from "@/components/LandingPage";
import ParcelMap from "@/components/ParcelMap";
import { content as c } from "@/data/content";
import { SITE_URL } from "@/lib/site";

const { seo } = c;

export const metadata = {
  title: seo.title,
  description: seo.description,
  keywords: seo.keywords,
  alternates: { canonical: SITE_URL },
  openGraph: {
    title: seo.headline,
    description: seo.description,
    url: SITE_URL,
    siteName: c.brand,
    type: "website",
    locale: "en_IN",
    images: [{ url: seo.image, width: 1280, height: 720, alt: seo.imageAlt }],
  },
  twitter: { card: "summary_large_image", title: seo.headline, description: seo.description, images: [seo.image] },
};

export default function Page() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: seo.title,
    description: seo.description,
    url: SITE_URL,
    image: SITE_URL + seo.image,
    inLanguage: "en-IN",
    about: { "@type": "Thing", name: c.brand },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <LandingPage c={c} visual={<ParcelMap />} />
    </>
  );
}
