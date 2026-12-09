"use client";

import {
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from "react";

export type WorkItem = {
  label: string;
  card: ReactNode;
};

type Phase = "closed" | "opening" | "open" | "closing";

const glassPill =
  "inline-flex h-11 cursor-pointer items-center gap-2 rounded-full bg-white/50 px-5 text-sm font-semibold text-[#3a3a3e] shadow-[0_1px_2px_rgba(0,0,0,0.08)] ring-1 ring-[#e0e0e2] backdrop-blur-[14px] backdrop-saturate-[1.2] transition-colors duration-200 hover:bg-white/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black";

export default function WorkGrid({
  initial,
  extra,
  featured,
}: {
  initial: WorkItem[];
  extra: WorkItem[];
  featured: boolean;
}) {
  const [phase, setPhase] = useState<Phase>("closed");
  const showMoreRef = useRef<HTMLDivElement>(null);
  const showButtonRef = useRef<HTMLButtonElement>(null);
  const hideButtonRef = useRef<HTMLButtonElement>(null);
  const focusHideRef = useRef(false);
  const focusShowRef = useRef(false);
  const returnToShowRef = useRef(false);

  const open = phase === "open";
  const extraMounted = phase !== "closed";

  useEffect(() => {
    if (phase === "opening") {
      const raf = requestAnimationFrame(() => setPhase("open"));
      return () => cancelAnimationFrame(raf);
    }

    if (phase === "closing") {
      const timer = window.setTimeout(() => setPhase("closed"), 400);
      return () => window.clearTimeout(timer);
    }
  }, [phase]);

  useEffect(() => {
    if (phase === "open" && focusHideRef.current) {
      focusHideRef.current = false;
      hideButtonRef.current?.focus();
    }

    if (phase === "closed" && returnToShowRef.current) {
      returnToShowRef.current = false;
      showMoreRef.current?.scrollIntoView({ block: "center" });

      if (focusShowRef.current) {
        focusShowRef.current = false;
        showButtonRef.current?.focus({ preventScroll: true });
      }
    }
  }, [phase]);

  const showMore = (event: MouseEvent<HTMLButtonElement>) => {
    focusHideRef.current = event.detail === 0;
    setPhase("opening");
  };

  const hideMore = (event: MouseEvent<HTMLButtonElement>) => {
    focusShowRef.current = event.detail === 0;
    returnToShowRef.current = true;
    setPhase("closing");
  };

  return (
    <>
      <div id="work-grid" className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {initial.map((item) => (
          <div
            key={item.label}
            role="group"
            aria-label={item.label}
            className="aspect-square bg-[#f5f5f9] rounded-4xl overflow-hidden"
          >
            {item.card}
          </div>
        ))}

        {featured && extra.length > 0 && extraMounted && (
          <div
            className={[
              "sm:col-span-2 grid overflow-hidden transition-[grid-template-rows,margin-top] duration-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
              open ? "mt-0 [grid-template-rows:1fr]" : "-mt-4 [grid-template-rows:0fr]",
            ].join(" ")}
            inert={!open}
            aria-hidden={!open}
          >
            <div className="min-h-0 overflow-hidden">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {extra.map((item, index) => (
                  <div
                    key={item.label}
                    role="group"
                    aria-label={item.label}
                    className={[
                      "aspect-square bg-[#f5f5f9] rounded-4xl overflow-hidden transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:duration-150",
                      open
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-3 motion-reduce:translate-y-0",
                    ].join(" ")}
                    style={{
                      transitionDelay: `${
                        open
                          ? index * 70
                          : (extra.length - 1 - index) * 50
                      }ms`,
                    }}
                  >
                    {item.card}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {featured && (
        <>
          <div
            ref={showMoreRef}
            className={
              phase === "closed" ? "mt-4 flex justify-center" : "hidden"
            }
          >
            <button
              ref={showButtonRef}
              type="button"
              aria-expanded={false}
              aria-controls="work-grid"
              onClick={showMore}
              className={[
                glassPill,
                phase === "closed"
                  ? "animate-[work-pill-in_200ms_cubic-bezier(0.22,1,0.36,1)_both] motion-reduce:animate-none"
                  : "",
              ].join(" ")}
            >
              Show more work <span aria-hidden>↓</span>
            </button>
          </div>

          {extraMounted && (
            <div
              className={[
                "fixed bottom-24 left-1/2 z-50 -translate-x-1/2 transition-[opacity,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:translate-y-0 motion-reduce:duration-150 md:bottom-8",
                open
                  ? "opacity-100 translate-y-0"
                  : "pointer-events-none opacity-0 translate-y-2",
              ].join(" ")}
              inert={!open}
              aria-hidden={!open}
            >
              <button
                ref={hideButtonRef}
                type="button"
                aria-expanded={true}
                aria-controls="work-grid"
                onClick={hideMore}
                className={glassPill}
              >
                Hide more work <span aria-hidden>↑</span>
              </button>
            </div>
          )}
        </>
      )}
    </>
  );
}
