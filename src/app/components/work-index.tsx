export type WorkSummary = {
  name: string;
  category: string;
  summary: string;
  stack: string;
  href: string;
  linkLabel: string;
};

export default function WorkIndex({ items }: { items: WorkSummary[] }) {
  return (
    <section aria-labelledby="work-index-heading" className="mt-12">
      <h2
        id="work-index-heading"
        className="mb-4 text-3xl graphik-medium text-black"
      >
        Work index
      </h2>

      <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {items.map((item) => (
          <li key={item.name}>
            <article className="flex h-full flex-col rounded-3xl bg-[#f5f5f9] p-5 sm:p-7">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-2xl graphik-medium text-black">
                  {item.name}
                </h3>
                <p className="text-sm text-[#6e6e73]">{item.category}</p>
              </div>

              <p className="mt-3 text-base leading-6 text-[#454545]">
                {item.summary}
              </p>

              <p className="mt-4 text-sm leading-5 text-[#5f5f63]">
                <span className="graphik-medium text-black">Built with:</span>{" "}
                {item.stack}
              </p>

              <a
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex w-fit items-center gap-1 text-base graphik-medium text-black underline decoration-from-font underline-offset-2 transition-colors duration-200 hover:text-[#5f5f63] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
              >
                {item.linkLabel} <span aria-hidden>↗</span>
              </a>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}
