import Spacer from "./spacer";
import ParanoyarCard from "./paranoyar-card";
import ZoopCard from "./zoop-card";
import BrewLSDCard from "./brewlsd-card";
import PotenadCard from "./potenad-card";
import VerityCard from "./verity-card";
import ArchiveRedesignCard from "./archive-redesign-card";
import WorkGrid, { type WorkItem } from "./work-grid";

const WORK: WorkItem[] = [
  {
    label: "paraNOyar, informed consent for coding agents",
    card: <ParanoyarCard className="block h-full w-full" />,
  },
  {
    label: "Verity, AI legal counsellor",
    card: <VerityCard className="block h-full w-full" />,
  },
  {
    label: "Zoop, anonymous conversation with people nearby",
    card: <ZoopCard className="block h-full w-full" />,
  },
  {
    label: "Noah White, archive redesign",
    card: <ArchiveRedesignCard className="block h-full w-full" />,
  },
  {
    label: "BrewLSD, brew it, but delixe",
    card: <BrewLSDCard className="block h-full w-full" />,
  },
  {
    label: "Potenad, paste, share, decode without a server",
    card: <PotenadCard className="block h-full w-full" />,
  },
];

export default function Work({
  stacked = false,
  featured = false,
}: {
  stacked?: boolean;
  featured?: boolean;
}) {
  const Heading = stacked ? "h2" : "h1";

  return (
    <div className="mx-5 my-0 md:mx-8 lg:mx-16 xl:mx-50">
      <link rel="preconnect" href="https://portfolio.sherucon.me" />
      {!stacked && <Spacer />}

      <Heading className="mb-4 text-3xl graphik-medium text-black">
        {featured ? "Selected Works" : "All Works"}
      </Heading>

      <WorkGrid
        initial={featured ? WORK.slice(0, 4) : WORK}
        extra={featured ? WORK.slice(4) : []}
        featured={featured}
      />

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
