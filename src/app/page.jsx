import { ImpactStudy } from "@/components/ImpactStudy";
import { study as s } from "@/data/study";
import { SITE_URL } from "@/lib/site";

export const metadata = {
  title: s.seoTitle,
  description: s.description,
  keywords: s.keywords,
  alternates: { canonical: SITE_URL },
  openGraph: {
    title: s.headline,
    description: s.description,
    url: SITE_URL,
    type: "article",
    locale: "en_IN",
    images: [{ url: s.image, width: 1280, height: 720, alt: s.imageAlt }],
    videos: [{ url: s.video.src, width: s.video.width, height: s.video.height, type: "video/mp4" }],
  },
  twitter: { card: "summary_large_image", title: s.headline, description: s.description, images: [s.image] },
};

export default function Page() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: s.title,
    alternativeHeadline: s.headline,
    description: s.description,
    keywords: s.keywords.join(", "),
    image: { "@type": "ImageObject", url: SITE_URL + s.image, caption: s.imageAlt },
    url: SITE_URL,
    inLanguage: "en-IN",
    datePublished: "2026-11-19",
    dateModified: "2026-11-19",
    author: { "@type": "Organization", name: "StellarMind" },
    publisher: { "@type": "Organization", name: "StellarMind" },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <ImpactStudy study={s} />
    </>
  );
}
