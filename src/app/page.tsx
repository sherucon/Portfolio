import type { Metadata } from "next";
import Home from "./components/home";
import Work from "./components/work";
import About from "./components/about";
import Spacer from "./components/spacer";
import ProfileSchema from "./components/profile-schema";
import { SITE_URL } from "./site";

const title = "Shreyansh Singh - Product Engineer";
const description =
  "Shreyansh Singh is a product engineer in India building AI and web products from idea to launch. Explore the portfolio, selected work, and project notes.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: `${SITE_URL}/`,
    siteName: "Shreyansh Singh",
    locale: "en_US",
    type: "website",
  },
};

export default function Page() {
  return (
    <>
      <ProfileSchema />
      <main className="flex flex-col gap-4">
        <section id="home">
          <Home />
        </section>
        <section id="work" className="scroll-mt-10 md:scroll-mt-[120px]">
          <Work stacked featured />
        </section>
        <section id="about" className="scroll-mt-10 md:scroll-mt-[120px]">
          <About stacked />
          <Spacer />
          <div className="md:hidden">
            <Spacer />
          </div>
        </section>
      </main>
    </>
  );
}
