import About from "../components/about";
import { SITE_URL } from "../site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "About Shreyansh Singh - Product Engineer in India" },
  description:
    "Shreyansh Singh is a product engineer from Faridabad, India. His background spans product thinking, design, and building AI and web products.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Shreyansh Singh - Product Engineer in India",
    description:
      "Shreyansh Singh is a product engineer from Faridabad, India. His background spans product thinking, design, and building AI and web products.",
    url: `${SITE_URL}/about`,
    siteName: "Shreyansh Singh",
    locale: "en_US",
    type: "website",
  },
};

export default function Page() {
  return <About />;
}
