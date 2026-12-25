import Work from "../components/work";
import { SITE_URL } from "../site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Work - Shreyansh Singh, Product Engineer" },
  description:
    "AI and web products built by Shreyansh Singh, a product engineer in India. Projects include paraNOyar, Verity, Zoop, BrewLSD, Potenad, and more.",
  alternates: { canonical: "/work" },
  openGraph: {
    title: "Work - Shreyansh Singh, Product Engineer",
    description:
      "AI and web products built by Shreyansh Singh, a product engineer in India. Projects include paraNOyar, Verity, Zoop, BrewLSD, Potenad, and more.",
    url: `${SITE_URL}/work`,
    siteName: "Shreyansh Singh",
    locale: "en_US",
    type: "website",
  },
};

export default function Page() {
  return <Work />;
}
