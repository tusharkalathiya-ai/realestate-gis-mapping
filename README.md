# GIS Mapping for Real Estate

A standalone single-page site (Next.js 14). It has no dependency on the main StellarMind website.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

Optional environment variables:

- `NEXT_PUBLIC_SITE_URL`: public address of this site (canonical links, previews). Defaults to the Vercel production URL.
- `NEXT_PUBLIC_CONTACT_URL`: where "Book a Demo" links to. Defaults to https://stellarmind.ai/contact.

Content lives in `src/data/study.js`; images in `public/impact-studies/`.
