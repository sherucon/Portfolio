import { SITE_URL } from "../site";

const profile = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${SITE_URL}/#profile`,
  url: `${SITE_URL}/`,
  name: "Shreyansh Singh - Product Engineer",
  description:
    "Portfolio of Shreyansh Singh, a product engineer in India building AI and web products from idea to launch.",
  inLanguage: "en",
  isPartOf: {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: "Shreyansh Singh",
    alternateName: "Sherucon",
  },
  mainEntity: {
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: "Shreyansh Singh",
    alternateName: "Sherucon",
    url: `${SITE_URL}/`,
    jobTitle: "Product Engineer",
    description:
      "A product engineer who takes AI and web products from the first idea through design, engineering, and launch.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Faridabad",
      addressRegion: "Haryana",
      addressCountry: "IN",
    },
    sameAs: [
      "https://github.com/sherucon",
      "https://www.linkedin.com/in/sherucon/",
      "https://x.com/sherucon",
      "https://medium.com/@singhshreyansh288",
    ],
    knowsAbout: [
      "Product engineering",
      "AI product development",
      "AI coding agents",
      "Software design",
      "Full-stack web development",
    ],
  },
};

export default function ProfileSchema() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(profile).replace(/</g, "\\u003c"),
      }}
    />
  );
}
