import type { ReactNode } from "react";
import Link from "next/link";
import Spacer from "./spacer";
import ParanoyarCard from "./paranoyar-card";
import ZoopCard from "./zoop-card";
import BrewLSDCard from "./brewlsd-card";
import PotenadCard from "./potenad-card";
import VerityCard from "./verity-card";
import ArchiveRedesignCard from "./archive-redesign-card";
import WorkGrid from "./work-grid";
import WorkIndex, { type WorkSummary } from "./work-index";

type WorkEntry = WorkSummary & {
  label: string;
  card: ReactNode;
};

const WORK: WorkEntry[] = [
  {
    label: "paraNOyar, informed consent for coding agents",
    name: "paraNOyar",
    category: "AI coding agent safety",
    summary:
      "An informed consent layer for AI coding agents. It asks agents to explain risky terminal commands in plain English and label the risk before you approve them.",
    stack: "Agent skill · Claude Code, Codex, Cursor, and more",
    href: "https://paranoyar.sherucon.me",
    linkLabel: "Open paraNOyar",
    card: <ParanoyarCard className="block h-full w-full" />,
  },
  {
    label: "Verity, AI legal counsellor",
    name: "Verity",
    category: "AI legal analysis",
    summary:
      "A legal document assistant that reads PDFs, summarizes key obligations and clauses, and answers questions with citations from the source.",
    stack: "Next.js · TypeScript · OpenRouter · in-memory vector search",
    href: "https://github.com/sherucon/verity",
    linkLabel: "View Verity on GitHub",
    card: <VerityCard className="block h-full w-full" />,
  },
  {
    label: "Zoop, anonymous conversation with people nearby",
    name: "Zoop",
    category: "Random chat",
    summary:
      "A mobile-first random chat app for meeting someone new without profiles, feeds, or follower counts. Users are paired instantly for one-on-one conversations.",
    stack: "Expo · React Native · Firebase · Stream Chat",
    href: "https://zoopchat.vercel.app",
    linkLabel: "Open Zoop",
    card: <ZoopCard className="block h-full w-full" />,
  },
  {
    label: "Noah White, archive redesign",
    name: "Noah White",
    category: "Archive redesign",
    summary:
      "An archive redesign for Noah White, built around a spare editorial layout and image-led browsing.",
    stack: "Editorial design · Web",
    href: "https://noahwhite.xyz",
    linkLabel: "Open Noah White",
    card: <ArchiveRedesignCard className="block h-full w-full" />,
  },
  {
    label: "BrewLSD, brew it, but deluxe",
    name: "BrewLSD",
    category: "Developer tool",
    summary:
      "A terminal browser for installed Homebrew packages that shows dependencies before you uninstall anything, with searchable tabs for formulas, casks, and leaves.",
    stack: "Go · Homebrew · Terminal UI",
    href: "https://github.com/sherucon/brew-lsd",
    linkLabel: "View BrewLSD on GitHub",
    card: <BrewLSDCard className="block h-full w-full" />,
  },
  {
    label: "Potenad, paste, share, decode without a server",
    name: "Potenad",
    category: "Private notes",
    summary:
      "A notepad that encodes a note into its shareable link, so it needs no server and does not expire.",
    stack: "JavaScript · URL encoding · No server",
    href: "https://potenad.vercel.app",
    linkLabel: "Open Potenad",
    card: <PotenadCard className="block h-full w-full" />,
  },
];

const toGridItem = ({ label, card }: WorkEntry) => ({ label, card });

export default function Work({
  stacked = false,
  featured = false,
}: {
  stacked?: boolean;
  featured?: boolean;
}) {
  const Heading = stacked ? "h2" : "h1";
  const shown = featured ? WORK.slice(0, 4) : WORK;
  const extra = featured ? WORK.slice(4) : [];

  return (
    <div className="mx-5 my-0 md:mx-8 lg:mx-16 xl:mx-50">
      <link rel="preconnect" href="https://portfolio.sherucon.me" />
      {!stacked && <Spacer />}

      <div className="mb-4">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
          <Heading className="text-3xl graphik-medium text-black">
            {featured ? "Selected Works" : "Product Engineering Work"}
          </Heading>
          {featured && (
            <Link
              href="/work"
              className="text-base graphik-medium text-black underline decoration-from-font underline-offset-2 transition-colors duration-200 hover:text-[#5f5f63] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
            >
              All work ↗
            </Link>
          )}
        </div>
        {!featured && (
          <p className="mt-2 text-base leading-6 text-[#5f5f63] md:text-lg md:leading-7">
            AI and web products I’ve worked on end to end, from early product
            decisions through design, engineering, and launch. Each project is
            written up below with what it does and what it’s built with.
          </p>
        )}
      </div>

      <WorkGrid
        initial={shown.map(toGridItem)}
        extra={extra.map(toGridItem)}
        featured={featured}
      />

      {!featured && <WorkIndex items={WORK} />}

      {!stacked && (
        <>
          <Spacer />
          <div className="md:hidden">
            <Spacer />
          </div>
        </>
      )}
    </div>
  );
}
