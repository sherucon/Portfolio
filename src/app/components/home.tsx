import Link from "next/link";
import { CONTACT_EMAIL } from "./contact";
import ContactChat from "./contact-chat";
import Spacer from "./spacer";

const RAINBOW = [
  "#5EBD3E",
  "#FFB900",
  "#F78200",
  "#E23838",
  "#973999",
  "#009CDF",
];

export default function Page() {
  return (
    <div className="bg-white">
      <div className="mx-5 my-0 md:mx-8 lg:mx-16 xl:mx-50">
        <Spacer />

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_368px]">
          {/* Identity card */}
          <section className="relative flex flex-col overflow-hidden rounded-3xl bg-[#f5f5f9] p-5 sm:p-7 sm:pb-[42px] lg:h-[600px]">
            <h1 className="cactus text-[clamp(3.5rem,7.64vw,6.875rem)] leading-[0.98] tracking-[-0.03em] text-[#111]">
              Shreyansh
              <br />
              Singh
            </h1>
            <p className="mt-5 text-[22px] font-medium leading-[29px] text-[#5f5f63]">
              Product engineer in India
            </p>

            <div className="mt-auto pt-10">
              <p className="text-[26px] font-medium leading-[34px] text-[#454545]">
                I figure out what&rsquo;s next, then build it.
                <br />
                From the first &ldquo;what if&rdquo; to the thing you use.
              </p>
              <Link
                href="#work"
                className="mt-10 inline-flex text-[26px] font-medium leading-[34px] text-[#454545] underline decoration-from-font transition-colors duration-200 hover:text-[#111]"
              >
                See my work ↓
              </Link>
              <p className="mt-4 text-base text-[#5f5f63]">
                or email{" "}
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-[#111] underline decoration-from-font underline-offset-2 transition-colors duration-200 hover:text-[#5f5f63]"
                >
                  {CONTACT_EMAIL}
                </a>
              </p>
            </div>

            {/* Apple-style rainbow */}
            <div
              aria-hidden
              className="absolute inset-y-0 right-0 hidden w-[104px] flex-col opacity-50 min-[1440px]:flex"
            >
              {RAINBOW.map((color) => (
                <div
                  key={color}
                  className="flex-1"
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          </section>

          <div id="contact" className="scroll-mt-10 md:scroll-mt-[120px]">
            <ContactChat />
          </div>
        </div>
      </div>
    </div>
  );
}
