import Spacer from "./spacer";
import XIcon from "./x-icon";
import MailIcon from "./mail-icon";
import GithubIcon from "./github-icon";
import Link from "next/link";
import LinkedinIcon from "./linkedin-icon";
import Gallery from "./gallery";
import { CONTACT_EMAIL } from "./contact";
import ContactChat from "./contact-chat";
import MediumRSS from "./medium-rss";
import MusicPlayer from "./music-player";

export default function About({ stacked = false }: { stacked?: boolean }) {
  const Heading = stacked ? "h2" : "h1";

  return (
    <div className="mx-5 my-0 md:mx-8 lg:mx-16 xl:mx-50">
      <link rel="preconnect" href="https://portfolio.sherucon.me" />
      <link rel="preconnect" href="https://audio-ssl.itunes.apple.com" />
      <link rel="preconnect" href="https://is1-ssl.mzstatic.com" />
      {!stacked && <Spacer />}

      {/* Outer 2-column layout: left card | right nested grid — fully independent */}
      <div className="flex flex-col gap-4 lg:grid lg:grid-cols-2 lg:items-start lg:gap-4">
        {/* Left card — grows freely with text, never affects right grid rows */}
        <div className="bg-[#f5f5f9] p-5 rounded-3xl text-[#5F5F63]">
          <Heading className="text-3xl graphik-medium text-black">
            {stacked ? "What I'm about." : "About Shreyansh Singh"}
          </Heading>
          <br />
          <hr className="border-t border-[#e8e8ea]" />
          <br />

          <p className="text-lg">
            I&apos;m a product engineer from Faridabad, India. I like taking an
            idea from a rough sketch to software people actually use, working
            across product, design, and engineering.
          </p>

          <br />

          <p className="text-lg">
            I was born and raised in Faridabad, India, back when not every household had a computer. My father brought one home from work the year I was born. Growing up, I spent plenty of time outdoors, but there was always something fascinating about having a machine at home that opened doors to other dimensions.
          </p>

          <br />

          <p className="text-lg">
            My father and I used to play{" "}
            <a
              href="https://en.wikipedia.org/wiki/Resident_Evil_4"
              className="underline text-black graphik-medium"
            >
              Resident Evil 4 (2005) ⤷
            </a>{" "}
            on our computer, and I&apos;d be shit scared around every corner.
            The internet was a privilege I had from a very young age.
            There was always something new to find, and I spent a good chunk of my childhood online.
          </p>

          <br />

          <p className="text-lg">
            In the coming years, I&apos;d break my RC and try to build one with
            the motors from the broken one. Then it was fans and lifts and all
            sorts of weird abominations. Around the same time, school came
            around with python and then SQL. I liked it A LOT. I wasn&apos;t
            just using computers, I was building for them, even if it was just a
            calculator.py 😓.
          </p>

          <br />

          <p className="text-lg">
            After that, it was less about learning stuff and more about figuring
            it out by myself.
          </p>

          <br />

          <p className="text-lg">
            Now I spend most of my time building. Lately that&apos;s been{" "}
            <a
              href="https://github.com/sherucon/toll"
              className="underline text-black graphik-medium"
            >
              Toll ⤷
            </a>
            , something I&apos;ve been taking pretty seriously. It&apos;s around{" "}
            <span className="text-black graphik-medium">
              making portfolios designed for people, not algorithms.
            </span>{" "}
            So you know how the person thinks, instead of just knowing what they
            did.
          </p>

          <br />

          <p className="text-lg">
            Outside of that, I&apos;m either exploring new tech, or out
            somewhere with a bit of altitude. I like figuring things out,
            whether it&apos;s a system, a product, or something physical I can
            take apart.
          </p>

          <br />
          <br />

          <div className="flex items-center gap-4">
            <Link
              href="https://github.com/sherucon"
              target="_blank"
              className="text-[#5F5F63] hover:text-black transition-colors duration-200"
              aria-label="GitHub"
            >
              <GithubIcon />
            </Link>
            <Link
              href="https://x.com/sherucon"
              target="_blank"
              className="text-[#5F5F63] hover:text-black transition-colors duration-200"
              aria-label="X"
            >
              <XIcon />
            </Link>
            <Link
              href={`mailto:${CONTACT_EMAIL}`}
              target="_blank"
              className="text-[#5F5F63] hover:text-black transition-colors duration-200"
              aria-label="Email"
            >
              <MailIcon />
            </Link>
            <Link
              href="https://www.linkedin.com/in/sherucon/"
              target="_blank"
              className="text-[#5F5F63] hover:text-black transition-colors duration-200"
              aria-label="LinkedIn"
            >
              <LinkedinIcon />
            </Link>
          </div>
          <br />
        </div>

        {/* Right panel — its own independent 2-column grid, so squares stay squares */}
        <div className="flex flex-col gap-4 md:grid md:grid-cols-2 md:gap-4">
          <div className="aspect-square bg-[#f5f5f9] rounded-3xl overflow-hidden">
            <Gallery />
          </div>

          <div className="aspect-square bg-[#f5f5f9] rounded-3xl overflow-hidden">
            <MediumRSS />
          </div>

          {/* Contact chat — landscape, spans both columns */}
          <div className="col-span-2 h-[340px] md:h-[300px]">
            <ContactChat layout="wide" />
          </div>

          {/* Music player — spans both columns of the right panel */}
          <div className="col-span-2">
            <MusicPlayer />
          </div>
        </div>
      </div>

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
