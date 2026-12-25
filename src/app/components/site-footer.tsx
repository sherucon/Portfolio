import Link from "next/link";
import { CONTACT_EMAIL } from "./contact";
import GithubIcon from "./github-icon";
import LinkedinIcon from "./linkedin-icon";
import MailIcon from "./mail-icon";
import XIcon from "./x-icon";

const FOOTER_IMAGE_URL =
  process.env.NODE_ENV === "development"
    ? "/footer.jpg"
    : "https://portfolio.sherucon.me/footer.webp";

type FooterLink = {
  label: string;
  href: string;
};

type FooterColumn = {
  title: string;
  links: FooterLink[];
};

const columns: FooterColumn[] = [
  {
    title: "Explore",
    links: [
      { label: "Home", href: "/" },
      { label: "Work", href: "/work" },
      { label: "About", href: "/about" },
      { label: "Contact", href: "/#contact" },
    ],
  },
  {
    title: "Contact",
    links: [
      { label: "GitHub", href: "https://github.com/sherucon" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/sherucon/" },
      { label: "X", href: "https://x.com/sherucon" },
      { label: "Email", href: `mailto:${CONTACT_EMAIL}` },
    ],
  },
];

const socialLinks = [
  { label: "GitHub", href: "https://github.com/sherucon", icon: GithubIcon },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/sherucon/",
    icon: LinkedinIcon,
  },
  { label: "X", href: "https://x.com/sherucon", icon: XIcon },
  { label: "Email", href: `mailto:${CONTACT_EMAIL}`, icon: MailIcon },
];

const footerLinkClass =
  "transition-colors duration-200 hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black";

export default function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative isolate overflow-hidden bg-white text-[#111]">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <img
          src={FOOTER_IMAGE_URL}
          alt=""
          width={4080}
          height={3060}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-[50%_68%]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#ffffff_0%,#ffffff_42%,rgba(255,255,255,0.98)_52%,rgba(255,255,255,0.94)_61%,rgba(255,255,255,0.86)_68%,rgba(255,255,255,0.58)_76%,rgba(255,255,255,0.18)_85%,rgba(255,255,255,0)_91%)] lg:bg-[linear-gradient(180deg,#ffffff_0%,#ffffff_24%,rgba(255,255,255,0.96)_36%,rgba(255,255,255,0.88)_45%,rgba(255,255,255,0.72)_52%,rgba(255,255,255,0.42)_58%,rgba(255,255,255,0.06)_66%,rgba(255,255,255,0)_70%)]" />
      </div>

      <div className="relative mx-auto w-full px-5 pb-56 pt-12 md:px-8 md:pb-64 md:pt-14 lg:px-16 lg:pb-72 xl:px-50">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.15fr)] lg:gap-16">
          <div>
            <Link
              href="/"
              aria-label="Shreyansh Singh home"
              className="inline-block rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
            >
              <span className="cactus text-[30px] leading-none tracking-[-0.01em] text-[#111] sm:text-[32px]">
                Shreyansh Singh
              </span>
            </Link>

            <p className="mt-3 max-w-[360px] text-sm leading-6 text-[#454545]">
              Product engineer in India. I figure out what&rsquo;s next, then
              build it, from the first &ldquo;what if&rdquo; to the thing you
              use.
            </p>

            <div className="-ml-2 mt-5 flex items-center gap-0.5">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "me noreferrer" : undefined}
                  className="inline-flex size-10 items-center justify-center rounded-full text-[#454545] transition-colors duration-200 hover:bg-black/[0.05] hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-x-12 sm:gap-x-20 lg:w-full lg:max-w-[420px] lg:justify-self-end"
          >
            {columns.map((column) => (
              <div key={column.title}>
                <h2 className="text-sm graphik-medium text-[#6e6e73]">
                  {column.title}
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {column.links.map((item) => (
                    <li key={item.href}>
                      {item.href.startsWith("/") ? (
                        <Link
                          href={item.href}
                          className={`${footerLinkClass} text-[15px] leading-5 text-[#454545]`}
                        >
                          {item.label}
                        </Link>
                      ) : (
                        <a
                          href={item.href}
                          target={
                            item.href.startsWith("http") ? "_blank" : undefined
                          }
                          rel={
                            item.href.startsWith("http")
                              ? "noreferrer"
                              : undefined
                          }
                          className={`${footerLinkClass} text-[15px] leading-5 text-[#454545]`}
                        >
                          {item.label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-black/15 pt-5 text-[13px] leading-5 text-[#5f5f63] sm:mt-12 sm:flex-row sm:items-center sm:justify-between">
          <p>Designed and built by Shreyansh Singh</p>
          <p>
            &copy; {year} Shreyansh Singh. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
