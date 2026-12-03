// All the text, numbers, links and images for this page live here.
// Booking / contact link: set NEXT_PUBLIC_CONTACT_URL (for example a mailto: link or a booking page).
import { CONTACT } from "@/lib/site";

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
  nav: { label: "View live demo" }, // no href: shown as a button with no link
  hero: {
    title: ["See every asset you own,", "on one map"],
    sub: "Find any property, see what is on each floor and what is around it. No more digging through property records and dashboards.",
    primary: { label: "View live demo" },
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
  glance: [
    ["Industry", "Real Estate"],
    ["Solution", "GIS-Based Real Estate Asset Intelligence"],
    ["Platform", "Real Estate OS"],
    ["Scope", "Interactive GIS mapping and property visualization"],
  ],
  problem: {
    label: "The problem",
    title: "Your assets live in records, not on a map",
    sub: "Property records and dashboards cannot show where things are.",
    body: [
      "Real-estate assets are closely connected to their geographical locations. Understanding land parcels, property locations and surrounding infrastructure requires more than conventional property records and dashboards.",
      "Without an interactive geographical view, exploring individual assets and understanding their spatial relationships can become difficult.",
    ],
    quote: "“What do we own near this site?” should not take a manual lookup.",
    // Unsplash photo-1776066361565-d0a6cac89c9b, aerial view of a circular housing development (Unsplash License)
    image: { src: "/images/panel-housing.webp", alt: "Aerial view of a housing development with roads, plots and canals", pos: "center 40%" },
  },
  showcase: {
    label: "What we built",
    title: "From geographical data to interactive property exploration",
    sub: "An interactive GIS mapping experience to navigate geographical assets, identify properties and access associated information through one interface.",
    video: {
      src: "https://res.cloudinary.com/dehfoxtfr/video/upload/q_auto,vc_auto/GIS_mapping_-_with_problem_statement_y1jabs.mp4",
      poster: "https://res.cloudinary.com/dehfoxtfr/video/upload/so_65,w_1280,q_auto,f_jpg/GIS_mapping_-_with_problem_statement_y1jabs.jpg",
      address: "Real Estate OS map",
      width: 1920,
      height: 1080,
    },
    steps: [
      ["01", "Explore", "Navigate geographical assets through an interactive map, making property locations easier to visualize and explore."],
      ["02", "Identify", "Select mapped properties and land parcels to identify individual assets and access their associated information."],
      ["03", "Visualize", "Understand how properties are distributed and how they relate to surrounding locations in one mapping experience."],
    ],
  },
  foundation: {
    label: "The data foundation",
    title: "Connecting geographical information with property intelligence",
    sub: "An effective GIS experience requires geographical information and associated property data to work together.",
    cards: [
      // rawpixel, CC0: https://www.rawpixel.com/image/5918910/image-public-domain-free-city
      ["Geographical data", "Location-based information to establish the geographical context of real-estate assets.", { src: "/images/layer-geographical.webp", alt: "A city stretching to the coast, seen from above" }],
      // wordpress, CC0: https://wordpress.org/photos/photo/9416222100/
      ["Land parcel information", "Mapped land parcels for easier geographical identification and exploration.", { src: "/images/layer-parcels.webp", alt: "Aerial view of farmland divided into long plots" }],
      // rawpixel, CC0: https://www.rawpixel.com/image/5924966/photo-image-public-domain-glass-business
      ["Property information", "Associated property and asset details accessible through the interactive mapping interface.", { src: "/images/layer-property.webp", alt: "Office towers seen from street level" }],
      // rawpixel, CC0: https://www.rawpixel.com/image/3343089/free-photo-image-view-shanghai-city-highway
      ["Surrounding infrastructure", "Geographical context to help users understand properties in relation to their surroundings.", { src: "/images/layer-infrastructure.webp", alt: "Aerial view of a multi-level road interchange" }],
    ],
    outro: "Together, these layers create an interactive foundation for exploring real-estate assets geographically.",
  },
  features: {
    label: "Capabilities",
    title: "Built for teams managing large property portfolios",
    cards: [
      ["Search", "Find a place, company, owner or office number straight from the map."],
      ["Filter", "Narrow listings by status, BHK and price, and switch map layers on or off."],
      ["Explore", "See the infrastructure around any asset, from schools and hospitals to metro and roads."],
    ],
  },
  outcome: {
    // rawpixel, CC0: https://www.rawpixel.com/image/3283573/free-photo-image-new-york-skyline-city
    image: { src: "/images/outcome-city.webp", alt: "City skyline at sunset seen from a high viewpoint" },
    label: "The outcome",
    title: "Making geographical intelligence accessible for real estate",
    body: [
      "The GIS mapping implementation introduced a more interactive approach to real-estate asset visualization.",
      "Instead of relying solely on conventional property information, users can explore geographical assets through an interactive map and access associated information in context.",
      "The result is a unified exploration experience that supports property visibility, asset identification and informed real-estate decision-making.",
    ],
  },
  cta: {
    title: "See it on your own portfolio",
    sub: "Try the live demo.",
    label: "View live demo",
    // Background photo (decorative). Unsplash photo-1476385822777-70eabacbd41f, aerial view of a town with roads and housing plots (Unsplash License)
    bg: { src: "/images/closing-bg.webp", pos: "center 40%" },
  },
  footer: { note: "Interactive GIS mapping for real estate assets." },
};
