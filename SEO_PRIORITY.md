# SEO Priority Order

Prepared 11 December 2026.
Source: `SEO_STRATEGY.md` (11 November 2026), re-checked against the live site and the repository.
Purpose: the same roadmap, ordered by expected result per unit of effort, best first.

## Scope

Only `https://www.sherucon.me` is an SEO target.
`sherucon.vercel.app` is not a target.
It is a duplicate that should be redirected to the custom domain and then ignored.
No content, links, or optimization work goes to the vercel.app host.

## Verdict

The site currently splits itself across two indexed hosts.
`www.sherucon.me` and `sherucon.vercel.app` serve identical content, have no canonical tags, and the sitemap points at the apex host that redirects to www.
The vercel.app copy is the one indexed for `/work`, `/about`, and `/contact` in the checks below.
Closing that duplicate is the cheapest high-impact fix on the list.

The biggest content gap is still the work itself.
The project cards are SVG, so Google can read almost none of the project names, summaries, stacks, or outcomes.
The project-name queries are easy but mostly near-zero volume.
The real search demand is in the problem categories around the projects, especially AI coding agent safety.
So the winning pattern is a short crawlable case study plus one problem-focused article for the projects that have a real category.

## What changed since the audit

- The live site runs on Vercel, not Cloudflare.
  The repository's `wrangler.jsonc` and OpenNext setup are not the production host.
  Do not spend SEO time on Cloudflare-specific work until deployment actually moves.
- `sherucon.vercel.app` returns 200 with the identical site, no canonical, and is indexed for `/`, `/work`, `/about`, and `/contact`.
  `www.sherucon.me` only surfaced its home page in the same checks.
  The duplicate is currently absorbing the custom domain's pages.
- The sitemap and robots.txt still point at `https://sherucon.me`, which 308s to www.
  Sitemap `lastmod` is generated from the current time on every request.
- The work grid now has six cards: Paranoyar, Verity, Zoop, Noah White, BrewLSD, Potenad.
  Toll has no card at all, only a GitHub link inside About.
  A Toll case study is a new page, not a card conversion.
- Autocomplete checks show near-zero demand for the name and project queries.
  They show real demand for the problem categories.
  Details are in the keyword map below.
- BrewLSD's niche is more crowded than the roadmap assumes.
  `taproom` (740 stars), `lazybrew`, `brewery`, `brewman`, and `bbrew` already own the Homebrew TUI SERP.
- Core Web Vitals already pass.
  The audit measured LCP around 1.38s and CLS around 0.002.
  Performance is not a ranking lever for this site right now.
- FAQ rich results were removed by Google in May 2026, and Google ignores `llms.txt`.
  Neither is a result-generating play.

## How this is ranked

Ordered by expected organic result over the next six months, discounted by time to effect, then divided by effort.
Dependencies are respected: a page cannot rank if the host and canonicals are broken, and articles cannot pass authority if the key pages are orphaned.

## The order

| # | Play | Why it ranks here | Effort | Time to result | Roadmap refs |
|---|---|---|---|---|---|
| 1 | Consolidate the custom domain and retire the vercel.app duplicate | No canonicals, wrong sitemap host, and an indexed duplicate are splitting the site. Every later fix counts once this is done. | 2 to 4 hours | Immediate | 4.7, 4.12, 8.10, 8.11, 9.1, 9.2 |
| 2 | Rebuild `/work` as a text-first index with real `<a>` links | The page has about 15 words, no H1, and six projects that exist only as SVG. This is the cheapest way to make the work crawlable. | 1 day | 1 to 3 weeks | 3.2, 4.3, 8.2, 8.3, 8.7 |
| 3 | Home metadata, heading structure, and positioning copy | The title is only the name, there are two H1s, and no H2 structure. Qualified brand queries are low volume but easy and high intent. | 2 to 3 hours | 1 to 2 weeks | 8.1, 8.2, 8.4 |
| 4 | Paranoyar case study | The project already has an external article and a GitHub repo ranking. There is no page on the site. A real page should own the name quickly. | 1 day | 1 to 3 weeks | 6.3, 8.3 |
| 5 | First article: how to sandbox an AI coding agent | `coding agent sandbox` has a rich autocomplete cluster and individual blogs rank in the SERP. This is the first page with real demand. | 1 to 2 days | 4 to 8 weeks | 6.3 Cluster B, 12.6 |
| 6 | Navigation, footer, internal links, and the `/contact` merge | `/work`, `/about`, and `/contact` are only reachable through the sitemap. `/contact` is five words with duplicate home metadata. | 2 to 3 hours | 1 to 3 weeks | 4.6, 4.13, 8.7, 9.3 |
| 7 | Entity pass: consistent profiles plus Person and WebSite JSON-LD | The name is crowded by namesakes. Consistent profiles and `sameAs` are the cheapest disambiguation. Schema alone is not a ranking factor. | 2 to 3 hours | 2 to 6 weeks | 8.9, 10.2, 10.3 |
| 8 | Claude Code hooks article | Rich autocomplete cluster, and personal blogs rank alongside the official docs. It fits the Paranoyar guardrail story. | 1 to 2 days | 4 to 8 weeks | 6.3, 12.6 |
| 9 | AI coding agent security and permissions article | Same cluster, deeper intent. Vendor docs own the head term, but the long tail is open. | 1 to 2 days | 4 to 8 weeks | 6.3, 12.6 |
| 10 | Toll case study plus the `/hire` page | Toll is the commercial product, and `/hire` converts freelance interest and replaces the empty `/contact`. Commercial head terms are hard, so expect conversion value before ranking value. | 1 to 2 days | 2 to 6 weeks | 6.3, 6.4, 8.6 |
| 11 | About rewrite and press page | About duplicates the home section. The press page gives third parties a canonical bio to link to. Both are entity and outreach plays, not traffic plays. | 1 day | 4 to 8 weeks | 8.5, 10.4 |
| 12 | Link earning: READMEs, Show HN or Product Hunt, communities, one linkable asset | This raises the ceiling. It cannot start until there are case studies and articles worth linking to. | Ongoing | 2 to 6 months | 11.2 to 11.6 |
| 13 | Remaining case studies: Verity, BrewLSD, then Zoop, Potenad, Noah White | Verity has category demand but legal tech is crowded. BrewLSD is crowded by larger TUIs. Zoop, Potenad, and Noah have almost no search demand. | 3 to 4 days | 1 to 3 months | 6.3 |
| 14 | Performance, images, and alt text | Core Web Vitals already pass. The remaining work is quality and accessibility, not a ranking blocker. | 1 to 2 days | Months, if ever | 8.8, 9.4, 9.5 |
| 15 | Low-value tail: RSS, `llms.txt`, FAQ, local pages, directories, knowledge panel | Google ignores `llms.txt`, FAQ rich results are gone, local only matters for local clients, and directories are weak links. | Hours | Minimal | 6.6, 8.6, 9.8, 10.5, 11.2 |

## Top plays in detail

### 1. Consolidate the custom domain

- Set `https://www.sherucon.me` as the only canonical host.
- Add `metadataBase` and a self-referencing canonical on every page.
- Point `robots.ts` and `sitemap.ts` at the www host.
- Use stable `lastmod` dates instead of `new Date()` on every request.
- Redirect `sherucon.vercel.app` and any other production alias to `https://www.sherucon.me` with a 308.
  Only do this in production so preview deployments still work.
- Remove `/contact` from the sitemap until it has real content, or merge it into `/hire`.
- Verify the Domain property in Search Console, submit the sitemap, and request indexing for `/`, `/work`, and `/about`.
- Treat the Vercel host as production for now.
  The Cloudflare config in the repo is not live.

### 2. Rebuild `/work` as a text-first index

- Keep the six SVG cards.
- Add a server-rendered list with an H1, one H2 per project, a one-line summary, the stack, the outcome, and a link to `/work/[slug]`.
- Replace Potenad's `window.open` with a real anchor.
- Point each card's CTA at its case study, and keep the live product link inside the case study.
- Do not try to make the outlined text inside the cards selectable.
  Add the text layer around the cards.

### 3. Home page metadata and structure

- Title: `Shreyansh Singh - Product Engineer and Builder`.
- Description: a human summary around 150 characters that includes product engineer, AI tools, and Faridabad.
- Keep one H1 with the name.
- Add H2s for Product engineer, Selected work, About, Writing, and Contact.
- Add two or three sentences of positioning copy that say who he is, what he builds, and where he is based.
- Add text links to the top case studies and to `/hire` once it exists.

### 4. Paranoyar case study

- 800 to 1,500 words: the problem, what it does, how it works, the stack, what changed, what was learned, and links.
- H1: `Paranoyar - Informed Consent for AI Coding Agents`.
- Include screenshots with descriptive alt text.
- Link to the sandbox article and to `/hire`.
- Link back from the article, the work index, and About.

### 5. Sandbox article

- Target the single need, not every phrasing.
- Cover why coding agents need a sandbox, the main approaches, and a working example.
- Compare local, container, and VM isolation honestly.
- Link to the Paranoyar case study and to the hooks article.
- Publish the canonical version on the site and syndicate to Medium with a canonical link later.

### 6. Navigation and internal links

- Add a footer with `/work`, `/about`, `/hire`, `/writing`, GitHub, LinkedIn, X, and email.
- Keep the glass navbar behavior on the home page.
  The footer is the crawl path, not a redesign.
- Merge `/contact` into `/hire`, or give it a real contact section and its own metadata.
- Add descriptive anchors, not "click here" or "read more" only.

### 7. Entity pass

- Use the same name, role, location, headshot, and short bio on GitHub, LinkedIn, X, Medium, Dev.to, Peerlist, and Product Hunt.
- Make every profile link to `https://www.sherucon.me`.
- Add Person and WebSite JSON-LD with `sameAs`.
- Do not add fake credentials, reviews, or ratings.

### 10. Toll and `/hire`

- Toll case study: the portfolio-without-public-metrics angle, the problem, the build, the stack, and the current state.
- `/hire`: services, availability, process, selected results, FAQ, contact, and a clear CTA.
- Target `portfolio builder for developers` and `alternative to LinkedIn for developers` on the Toll page.
- Target `hire product engineer` and `freelance product engineer` on `/hire`.
- Do not target bare `portfolio builder`.
  That SERP belongs to finance products.

## Do last or skip

- `llms.txt`: Google ignores it.
  Add it in ten minutes if AI tooling convenience is wanted, but do not count it as SEO.
- RSS feed: useful for distribution once a blog exists, not a ranking factor.
- FAQ on `/hire`: FAQ rich results are gone.
  Keep FAQs only if they help a human decide.
- Local pages for every city: skip unless local clients are the goal.
  One Faridabad and Delhi NCR mention on About and `/hire` is enough.
- Google Business Profile: a personal portfolio usually does not qualify.
- Knowledge panel or Wikidata: do not chase it.
  It follows entity signals, not the other way around.
- Directory submissions: do the handful that make sense for profiles, then stop.
- Image sitemap: only if image search becomes a real goal.
- `next/image`: the repository standard is `<img>` with explicit dimensions.
  Do not add it just to satisfy a generic checklist.
- Broad performance work: Core Web Vitals already pass.
  Fix interaction issues only if they are actually felt.

## Keyword map

This map follows the YummySEO guide's principle: one page per real need, not one page per phrasing.
Volume tiers are from the roadmap.
The evidence column comes from Google Autocomplete and live SERP checks on 11 December 2026.

| Page | Primary search | Supporting searches | Evidence and priority |
|---|---|---|---|
| `/` | shreyansh singh product engineer | shreyansh singh, shreyansh singh portfolio, sherucon | Zero autocomplete suggestions for the qualified terms. Easy but tiny. Highest conversion, lowest volume. |
| `/work` | projects by shreyansh singh | shreyansh singh work, shreyansh singh projects | No autocomplete demand. Exists for crawlability and human navigation. |
| `/work/paranoyar` | Paranoyar | paranoid mode AI coding agent, informed consent AI agent, ai agent command approval | No autocomplete for the brand, but the SERP has only GitHub and a third-party article. A real page can own it quickly. High ease, low volume. |
| `/work/toll` | Toll portfolio app | portfolio builder for developers, portfolio without public metrics, alternative to LinkedIn for developers | `portfolio builder for developers` returns autocomplete variants. Narrow commercial intent. Medium. |
| `/work/verity` | Verity legal document analyzer | legal document analyzer AI, chat with legal documents, legal PDF RAG | `legal document analyzer` returns ai, github, free, software. Real demand, crowded category. Medium. |
| `/work/brewlsd` | BrewLSD | brew ls alternative, homebrew package manager TUI, list installed homebrew packages | `homebrew tui` returns thin suggestions, and the SERP is owned by larger tools. Low. |
| `/work/zoop` | Zoop chat | zoop chat | No demand and a crowded, risky category. Brand only. Low. |
| `/work/potenad` | PoteNad | potenad | No category and no demand. Brand only. Low. |
| `/work/noah-white` | Noah White archive redesign | none | Design credibility, not search. Low. |
| `/hire` | hire product engineer | freelance product engineer, product engineer India, hire Shreyansh Singh | Commercial intent. Needs proof and testimonials before it can rank. Medium, high conversion. |
| `/about` | about Shreyansh Singh | shreyansh singh faridabad, product engineer Faridabad | Entity and local. Low volume, easy. |
| `/press` | Shreyansh Singh press kit | shreyansh singh bio, shreyansh singh headshot | Outreach and AI crawler asset, not a traffic page. Low. |
| `/writing/coding-agent-sandbox` | coding agent sandbox | docker coding agent sandbox, local coding agent sandbox, claude code agent sandbox, best coding agent sandbox | Ten autocomplete suggestions, including macOS, Docker, local, Claude Code, and VS Code. Best demand-to-competition ratio on the site. High. |
| `/writing/claude-code-hooks` | claude code hooks | claude code hooks examples, claude code hooks guardrails, claude code hooks vs skills, claude code hooks reference | Ten autocomplete suggestions. Individual blogs rank in the SERP. High. |
| `/writing/ai-coding-agent-security` | AI coding agent security | AI coding agent security vulnerabilities, AI coding agent permissions, MCP server security | Autocomplete confirms the cluster. Vendor docs own the head term, long tail is open. Medium. |
| `/writing/developer-portfolio` | how to build a developer portfolio | how to make a developer portfolio website, how to build a software engineer portfolio, product engineer portfolio | Rich autocomplete, but high volume and hard. Only worth it with a unique data angle. Low for now. |

### What the autocomplete checks showed

- `shreyansh singh portfolio`, `shreyansh singh product engineer`, and `sherucon` returned no suggestions.
  These queries are easy to own but almost nobody searches them.
  Do not build the strategy around them.
- `paranoyar`, `zoop chat`, `brewlsd`, and `toll portfolio app` also returned no suggestions.
  Project-name pages are credibility and navigation assets, not traffic assets.
- `coding agent sandbox`, `claude code hooks`, and `ai coding agent security` have real, multi-variant demand.
  This is where the first traffic will come from.
- `legal document analyzer` has real demand, but legal tech is established.
- `homebrew tui` is thin and occupied by tools with hundreds of stars.
- `product engineer portfolio` has modest but real demand, including an AI variant.

### Not worth targeting

`portfolio`, `portfolio builder`, `portfolio website builder`, `software engineer portfolio`, `developer portfolio examples`, `random chat app`, `chat with strangers`, `product engineer jobs`, `hire developer`, `legal document ai`, `homebrew package manager`.
These are dominated by finance products, listicles, job boards, agencies, or large open-source projects.

## Using the YummySEO guide

The guide's method is the right one:
Keyword Planner, then a keyword map, then one page per need, then fields, schema, and a rewrite.

Steps 2 and 3 need a signed-in Google Ads account, which I cannot access.
I validated demand with Autocomplete and live SERPs instead, which confirms which clusters exist but not exact volume ranges.

To finish the research properly, run Keyword Planner once with these ten seeds:

1. Shreyansh Singh
2. sherucon
3. Paranoyar
4. Toll portfolio app
5. coding agent sandbox
6. claude code hooks
7. AI coding agent security
8. legal document analyzer
9. product engineer portfolio
10. developer portfolio

Export the CSVs and I will build `keyword-map.csv`, `pages.csv`, and `gaps.csv` with the guide's rules:
keep searches at 100 or more a month, assign each search to exactly one page, and list the gaps.

Later, use Search Console's Performance, then Generative AI features report, to measure AI answer impressions.
That is the guide's final step.

## Suggested first sessions

Session 1, about half a day: Play 1 and Play 3.
The site stops competing with itself, and the home page starts saying what it is.

Session 2, about one day: Play 2.
Every project becomes a real link and a real paragraph.

Session 3, about one day: Play 4.
Paranoyar gets the first page that can rank on its own.

After that, alternate one case study or article per week with thirty minutes of link and profile work.
Do not start Play 13 until the AI coding agent cluster has three published pages.

## Open question that changes the order

The ranking assumes the goal is general visibility that leads to freelance work, jobs, or product users.
If the goal is freelance clients first, move Play 10 up to position 5.
If the goal is Toll users first, move the Toll case study and the portfolio-content cluster ahead of the AI safety cluster.
