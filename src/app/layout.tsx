import "./globals.css";
import Navbar from "./components/navbar";
import SiteFooter from "./components/site-footer";
import { SITE_URL } from "./site";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata } from "next";
import { Cactus_Classical_Serif } from "next/font/google";

const cactus = Cactus_Classical_Serif({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-cactus",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Shreyansh Singh - Product Engineer",
  description:
    "Shreyansh Singh is a product engineer in India building AI and web products from idea to launch. Explore the portfolio, selected work, and project notes.",
  keywords: [
    "Shreyansh Singh",
    "Sherucon",
    "Product Engineer",
    "Product Engineer Portfolio",
    "AI Product Engineer",
    "Product Engineering",
    "Portfolio",
  ],
  applicationName: "Shreyansh Singh",
  authors: [{ name: "Shreyansh Singh", url: SITE_URL }],
  creator: "Shreyansh Singh",
  verification: {
    google: "s-kj96OSaf-EJMhs8h-9gkfNVek6xQMXphSptcryuF0",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={cactus.variable}>
      <body>
        <Navbar />
        {children}
        <SiteFooter />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
