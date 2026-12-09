import React from "react";

interface Article {
  title: string;
  link: string;
  pubDate: string;
  thumbnail?: string;
  readTime?: string;
}

// ── Lightweight RSS parser (no extra deps) ─────────────────────────────────────
function extractCdata(str: string, tag: string): string {
  const re = new RegExp(
    `<${tag}[^>]*><!\\[CDATA\\[(.*?)\\]\\]><\\/${tag}>`,
    "s",
  );
  const plain = new RegExp(`<${tag}[^>]*>(.*?)<\\/${tag}>`, "s");
  return (str.match(re)?.[1] ?? str.match(plain)?.[1] ?? "").trim();
}

function extractAttr(str: string, tag: string, attr: string): string {
  const re = new RegExp(`<${tag}[^>]*${attr}="([^"]*)"`, "i");
  return str.match(re)?.[1] ?? "";
}

async function fetchArticles(username: string): Promise<Article[]> {
  const res = await fetch(`https://medium.com/feed/@${username}`, {
    next: { revalidate: 3600 },
    headers: { "User-Agent": "Mozilla/5.0" },
  });

  if (!res.ok) throw new Error(`RSS fetch failed: ${res.status}`);

  const xml = await res.text();
  const items = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].slice(0, 2);

  return items.map((m) => {
    const body = m[1];
    const title = extractCdata(body, "title");
    const link =
      extractCdata(body, "link") || extractAttr(body, "link", "href");
    const pubDate = extractCdata(body, "pubDate");
    const thumbnail =
      extractAttr(body, "media:thumbnail", "url") ||
      extractAttr(body, "media:content", "url");

    // Rough read-time: count words in content:encoded
    const content = extractCdata(body, "content:encoded").replace(
      /<[^>]+>/g,
      "",
    );
    const words = content.split(/\s+/).filter(Boolean).length;
    const readTime =
      words > 0
        ? `${Math.max(1, Math.round(words / 200))} min read`
        : undefined;

    return {
      title,
      link,
      pubDate,
      thumbnail: thumbnail || undefined,
      readTime,
    };
  });
}

function fmtDate(dateStr: string): string {
  if (!dateStr) return "";
  try {
    return new Date(dateStr).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  } catch {
    return "";
  }
}

// ── Widget ─────────────────────────────────────────────────────────────────────
export default async function MediumRSS() {
  const username = "singhshreyansh288";

  let articles: Article[] = [];
  let error = false;
  try {
    articles = await fetchArticles(username);
  } catch {
    error = true;
  }

  return (
    <div
      className="medium-card relative w-full h-full rounded-3xl flex flex-col overflow-hidden p-4"
      style={{ background: "#f5f5f9" }}
    >
      <p className="mb-2 text-xs font-medium text-[#6e6e73]">
        Latest articles
      </p>

      {error || articles.length === 0 ? (
        <div className="flex-1 flex items-center justify-center text-[#6e6e73] text-sm">
          No articles found
        </div>
      ) : (
        <div className="flex flex-1 flex-col overflow-hidden pb-8">
          {articles.map((article, i) => (
            <React.Fragment key={article.link}>
              <a
                href={article.link}
                target="_blank"
                rel="noopener noreferrer"
                className={[
                  "flex items-start gap-3 py-1.5 no-underline group focus-visible:outline focus-visible:outline-2 focus-visible:outline-black focus-visible:-outline-offset-2",
                  i > 0 ? "medium-row--extra" : "",
                ].join(" ")}
              >
                {article.thumbnail ? (
                  <img
                    src={article.thumbnail}
                    alt=""
                    className="size-10 flex-shrink-0 rounded-xl object-cover"
                  />
                ) : (
                  <div className="size-10 flex-shrink-0 rounded-xl bg-[#e8e8ec] flex items-center justify-center">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#6e6e73"
                      strokeWidth="1.5"
                      className="size-[18px]"
                    >
                      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                    </svg>
                  </div>
                )}

                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium leading-snug text-[#1a1a1a] line-clamp-2 group-hover:underline">
                    {article.title}
                  </p>
                  <div className="mt-1 flex items-center gap-1.5 text-xs text-[#6e6e73]">
                    <span>{fmtDate(article.pubDate)}</span>
                    {article.readTime && (
                      <>
                        <span aria-hidden>·</span>
                        <span>{article.readTime}</span>
                      </>
                    )}
                  </div>
                </div>
              </a>

              {i < articles.length - 1 && (
                <div className="h-px bg-[#ebebed] medium-divider--extra" />
              )}
            </React.Fragment>
          ))}
        </div>
      )}

      <a
        href={`https://medium.com/@${username}`}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute bottom-[1.1rem] left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-[#e4e4e9] px-3.5 py-1 no-underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-black focus-visible:outline-offset-2"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="#5f5f63"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-3 shrink-0"
          aria-hidden="true"
        >
          <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
          <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
        </svg>
        <span className="whitespace-nowrap text-xs text-[#5f5f63]">
          medium.com/@{username}
        </span>
      </a>
    </div>
  );
}
