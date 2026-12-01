// All the text, numbers, links and images for this page live here.
// Booking / contact link: set NEXT_PUBLIC_CONTACT_URL (for example a mailto: link or a booking page).
import { CONTACT } from "@/lib/site";

const DEMO = "https://realestate-os-mocha.vercel.app/map";

export const content = {
  brand: "Real Estate OS",
  seo: {
    title: "GIS Mapping for Real Estate Asset Intelligence",
    description: "See every property, land parcel and the infrastructure around it on one interactive map. GIS-based real estate asset intelligence from Real Estate OS.",
    headline: "Bringing real estate assets to life through interactive GIS mapping",
    keywords: ["GIS mapping", "real estate GIS", "geospatial intelligence", "land parcel mapping", "property visualization", "Real Estate OS"],
    image: "/images/gis-map-product.jpg",
    imageAlt: "Real Estate OS map showing a 3D building with its floors and offices listed",
  },
  nav: { label: "View live demo", href: DEMO, external: true },
  hero: {
    title: ["See every asset you own,", "on one map"],
    sub: "Find any property, see what is on each floor and what is around it. No more digging through property records and dashboards.",
    primary: { label: "View live demo", href: DEMO, external: true },
    secondary: { label: "Book a demo", href: CONTACT },
    bg: "/images/hero-city.webp", // Unsplash photo-1771450092348-5f33e2cc2963, aerial view of a city skyline at dusk (Unsplash License)
    bgPos: "center 40%",
  },
  product: {
    src: "/images/gis-map-product.jpg",
    alt: "Real Estate OS map showing a 3D building with its floors and offices listed",
    width: 1280,
    height: 720,
  },
  stats: [
    ["4", "Data layers in a single view"],
    ["3D", "Buildings with floors and offices"],
    ["1 map", "For properties, land parcels and surroundings"],
  ],
  features: {
    title: "Built for teams managing large property portfolios",
    cards: [
      ["Search", "Find a place, company, owner or office number straight from the map."],
      ["Filter", "Narrow listings by status, BHK and price, and switch map layers on or off."],
      ["Explore", "See the infrastructure around any asset, from schools and hospitals to metro and roads."],
    ],
  },
  problem: {
    label: "The problem",
    title: "Your assets live in records, not on a map",
    sub: "Property records and dashboards cannot show where things are.",
    quote: "“What do we own near this site?” should not take a manual lookup.",
    // Unsplash photo-1776066361565-d0a6cac89c9b, aerial view of a circular housing development (Unsplash License)
    image: { src: "/images/panel-housing.webp", alt: "Aerial view of a housing development with roads, plots and canals", pos: "center 40%" },
  },
  dark: {
    title: "One map. Four data layers.",
    cards: [
      ["Geographical data", "Location-based information to establish the geographical context of real-estate assets."],
      ["Land parcel information", "Mapped land parcels for easier geographical identification and exploration."],
      ["Property information", "Associated property and asset details, available right on the map."],
      ["Surrounding infrastructure", "Context to help users understand each property in relation to its surroundings."],
    ],
  },
  cta: {
    title: "See it on your own portfolio",
    sub: "Try the live demo.",
    label: "View live demo",
    href: DEMO,
    external: true,
    // Unsplash photos, Unsplash License: photo-1476385822777-70eabacbd41f, photo-1498141321056-776a06214e24, photo-1499310392581-322cec0355a6
    images: [
      { src: "/images/closing-1.webp", alt: "Aerial view of a town with roads, housing plots and farmland" },
      { src: "/images/closing-2.webp", alt: "Bird's-eye view of a residential neighbourhood with streets and plots" },
      { src: "/images/closing-3.webp", alt: "Aerial view of houses and roads in a residential area" },
    ],
  },
  footer: { note: "Interactive GIS mapping for real estate assets." },
};
