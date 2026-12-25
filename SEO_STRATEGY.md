# SEO Strategy for sherucon.me

Research date: 11 November 2026
Prepared for: Shreyansh Singh
Scope: research, analysis, and recommendations only.
No code changes were made.
Canonical host audited: https://www.sherucon.me

## Contents

- [1. Executive summary](#1-executive-summary)
- [2. What was audited](#2-what-was-audited)
- [3. Current state snapshot](#3-current-state-snapshot)
- [4. Why the site is not ranking](#4-why-the-site-is-not-ranking)
- [5. How Google is likely evaluating the site](#5-how-google-is-likely-evaluating-the-site)
- [6. Keyword research](#6-keyword-research)
- [7. Recommended site architecture](#7-recommended-site-architecture)
- [8. On-page SEO playbook](#8-on-page-seo-playbook)
- [9. Technical SEO](#9-technical-seo)
- [10. Entity SEO and personal brand](#10-entity-seo-and-personal-brand)
- [11. Authority and backlinks](#11-authority-and-backlinks)
- [12. Content strategy](#12-content-strategy)
- [13. Competitive landscape](#13-competitive-landscape)
- [14. Measurement and KPIs](#14-measurement-and-kpis)
- [15. Prioritized roadmap](#15-prioritized-roadmap)
- [16. What not to do](#16-what-not-to-do)
- [17. Open questions](#17-open-questions)
- [18. Appendix](#18-appendix)

## 1. Executive summary

The site is not failing because of one missing meta tag.
It is failing because Google has very little reason and very little authority to rank it yet.

The domain is new, registered on 17 August 2026.
The site has four public pages, and two of them are almost empty from a search perspective.
The project cards are SVGs, so Google cannot read the project names, descriptions, stacks, or outcomes.
There is no on-site blog, no case studies with real text, and no visible backlink profile.
The name "Shreyansh Singh" is shared with several much more established people, including a Polygon investor, a Digital Heroes co-founder, an AI researcher, and others.
That makes the brand query harder than a normal personal-name query.

The biggest blockers, in order:

1. Google cannot read the work because the project cards are visual only.
2. The domain has no authority yet and very few links.
3. The name is ambiguous and crowded by other people.
4. The host, canonical, sitemap, and Search Console signals are inconsistent.
5. There is no on-site content engine and no repeatable link-earning motion.

The realistic plan is not to chase "software engineer portfolio" or "portfolio builder" head terms immediately.
Those searches are dominated by listicles, template galleries, and finance products, and they do not bring the right visitor anyway.
The winnable path is:

1. Own the brand and project-name queries first.
2. Turn every project into a real, crawlable case study.
3. Publish useful technical writing around AI coding agents, product engineering, and building portfolios.
4. Build consistent entity signals across the web.
5. Earn a small number of real links and mentions.
6. Improve technical hygiene so Google can trust and index the right version of every page.

Short-term target: indexed, canonical, and visible for "Shreyansh Singh portfolio", "Shreyansh Singh product engineer", "sherucon", and each project name.
Medium-term target: page one for long-tail project and technical queries.
Long-term target: authority in one or two topic clusters, not rank for every broad keyword.

No SEO can guarantee the number one position.
Google's results are personalized, dynamic, and competitive.
Expect meaningful long-tail movement in 3 to 6 months and competitive movement in 6 to 12 months or more.
The plan below maximizes the odds and focuses on queries that can actually produce jobs, clients, users, or reputation.

## 2. What was audited

The live site was fetched on 11 November 2026.
The source code was reviewed from the local repository.
The live site may not match the local working tree because the repository has uncommitted changes.
The existing PERFORMANCE_AUDIT.md was reviewed for performance data.
Google Autocomplete was used to discover real query variants.
Google, Bing, and DuckDuckGo were checked for current visibility.
WHOIS was checked for domain age.
No Google Search Console account access was available, so GSC-specific findings are a checklist rather than a report.

Evidence collected:

| Check | Result |
|---|---|
| Canonical host | https://www.sherucon.me returns 200 |
| Apex host | https://sherucon.me returns 308 to https://www.sherucon.me/ |
| Domain age | Registered 17 August 2026, about 3 months old |
| Home page | 200, about 523 KB of HTML, about 561 visible words |
| /work | 200, about 467 KB of HTML, about 15 visible words, no H1 |
| /about | 200, about 58 KB of HTML, about 501 visible words |
| /contact | 200, about 9.7 KB of HTML, about 5 visible words |
| 404 handling | Unknown URL returns a real 404 |
| robots.txt | 200, allows all, sitemap points to https://sherucon.me/sitemap.xml |
| sitemap.xml | 200, lists four non-www URLs, lastmod changes on every request |
| Canonical tags | None found on any page |
| Open Graph image | None found |
| Twitter image | None found |
| Structured data | None found |
| Project content | Mostly SVG paths and images, not text |
| Blog on site | None |
| RSS feed | Not found at /feed.xml |
| llms.txt | Not found |
| Search visibility | No sherucon.me pages surfaced in tested site searches |
| Backlinks | No meaningful public backlink profile found in the checks performed |

## 3. Current state snapshot

### 3.1 Home page

Title: "Shreyansh Singh" (15 characters).
Description: "Portfolio of Shreyansh Singh, a software engineer and designer crafting delightful digital experiences."
There is no canonical link.
There is no og:image, og:url, or twitter:image.
There is no JSON-LD.
There are two H1 elements: the name and "What I'm about."
There are no H2 or H3 headings.
There are 35 images and many empty alt attributes.
About 523 KB of HTML is shipped for a page with about 561 visible words.
Most of the page is a personal intro, an iMessage-style contact widget, SVG project cards, and a music player.

### 3.2 Work page

Title: "Shreyansh | Work".
Description: "Projects and selected works by Shreyansh Singh."
There is no canonical link.
There is no H1.
There is no project text in the HTML that describes the work.
The visible text is almost entirely interface chrome such as "Home Work About" and "Click around."
Project names are drawn as SVG paths or embedded in image URLs, not as selectable text.
The page ships about 467 KB of HTML.
The page is not linked from the home page navigation, which points to the `/#work` anchor instead.
Google can index the URL, but it has almost nothing to understand or rank.

### 3.3 About page

Title: "Shreyansh | About".
Description: "Learn more about Shreyansh Singh, a software engineer and designer."
This page has real prose, roughly 500 words.
It contains useful human detail, but it is not organized around search intent.
There is no canonical link.
The text overlaps heavily with the About section on the home page.
This creates duplicate content between / and /about.

### 3.4 Contact page

Title: "Shreyansh Singh", which duplicates the home title.
Description: the same as the home description.
There is no canonical link.
The page contains a single H1, "Contact", and almost no other content.
It is in the sitemap.
This is a classic soft-404 risk and adds no ranking value.

### 3.5 Metadata and social sharing

The metadata is minimal and generic.
There is no `metadataBase`, so relative social images would not resolve correctly.
There is no OG image or Twitter card image, so shared links look plain.
The Google site verification meta tag is injected from the home page component rather than the root metadata.
It is currently hoisted into the head by React, but it is fragile and only present on the homepage.

### 3.6 Project visibility

The project cards are impressive visually, but they are almost invisible to search engines.
"Verity" appears in a small number of image URLs, but not as readable project copy.
"Paranoyar" appears mainly in an image URL.
"BrewLSD" and "Potenad" appear mainly in URLs and interface strings.
There is no project title in a heading, no problem statement, no outcome, and no technology list in crawlable text.
The project cards are not anchor tags; they open links with `window.open`, so crawlers cannot follow them.
This is the single biggest content gap on the site.

### 3.7 Indexing and authority

The domain is about 3 months old.
No meaningful public backlink profile was found in the checks performed.
The site does not appear to have strong third-party mentions.
The name query is crowded by other people with the same name.
Google has no reason yet to treat this site as the authoritative page for the name.
That does not mean the site is penalized.
It means it has not earned trust yet.

## 4. Why the site is not ranking

### 4.1 The domain is new

A new domain does not have a formal "sandbox", but it does start with little trust.
Google needs time, consistent content, links, and user signals before it ranks competitive queries.
Expect meaningful long-tail movement in 3 to 6 months and competitive movement in 6 to 12 months or more.
The brand and project queries can move faster if the pages are indexed and linked.

### 4.2 There is almost no crawlable content

The home page has about 561 visible words, and much of that is music track names and interface text.
The work page has about 15 words.
The contact page has about 5 words.
Google cannot rank a page for a topic it cannot read.
The site needs real text about the person, the projects, the problems solved, and the outcomes delivered.

### 4.3 The projects are invisible to search

The work cards are vector illustrations.
The project names and descriptions exist visually, but not semantically.
There are no headings, paragraphs, lists, or links that describe the work.
This means the site cannot rank for "Toll portfolio app", "Paranoyar AI coding agent", "Verity legal document analysis", or even "Shreyansh Singh projects".
Each project needs its own text-first case study.

### 4.4 The site targets no query except the name

The home title is only the name.
The descriptions are generic.
There is no page targeting "product engineer", "AI product engineer", "hire product engineer", "freelance developer", or any project keyword.
A page cannot rank for a query it does not clearly address.
The title, H1, body copy, and internal links all need to align with a specific intent.

### 4.5 The name is highly competitive and ambiguous

Search results for "Shreyansh Singh" are dominated by other people:

- A Polygon and P2 Ventures investor.
- The co-founder of Digital Heroes.
- An AI research director at Level AI.
- Several software engineers with public portfolios.
- Multiple LinkedIn profiles.

Google has to decide which entity a query means.
Right now, this site has very few signals that distinguish it from the others.
The fix is entity SEO, not keyword stuffing.
Use a consistent role, location, project names, headshot, bio, and social profiles.
Consider using "Shreyansh Singh (Sherucon)" or a middle initial consistently if that is acceptable to you.

### 4.6 There are duplicate and thin pages

The home page contains the About section, the Work section, and the contact widget.
The /about and /work pages repeat those sections.
The /contact page is nearly empty.
The sitemap submits all four URLs.
Google may choose a different canonical, ignore the thin pages, or treat them as low-quality duplicates.
Consolidate or differentiate them.

### 4.7 Canonical signals are missing or inconsistent

The site is served on www, but the sitemap and robots.txt point to the non-www host.
The non-www host redirects to www.
There are no canonical tags.
This is exactly the setup that produces "Page with redirect" or "Duplicate, Google chose different canonical" in Search Console.
Pick one host, use it everywhere, and add self-referencing canonicals.

### 4.8 There is no structured data

There is no Person, WebSite, ProfilePage, BreadcrumbList, Article, or SoftwareApplication markup.
Structured data is not a magic ranking factor, but it helps Google understand entities, authors, and page types.
For a personal brand with a common name, entity clarity matters more than usual.

### 4.9 There is no content engine

The site links to Medium articles through an RSS widget.
Those articles live on Medium, not on the site.
Medium can rank and send traffic, but it does not build the site's topical authority.
The site has no blog, no article pages, no internal linking between ideas, and no RSS feed.
There is nothing for Google to crawl repeatedly and nothing to earn links to.

### 4.10 There are almost no backlinks

A new domain with no links has little authority.
The GitHub, LinkedIn, X, and Medium profiles may send some traffic, but they are not enough to compete for the name or the topic.
The site needs a small number of relevant, editorial links from real people and communities.
Quality matters far more than quantity.

### 4.11 Technical performance is not the main blocker, but it is a weakness

The existing audit found a good LCP of about 1.38s on mobile.
It also found a DOMContentLoaded of about 5.62s, total blocking time around 170ms, and about 4.73s of task time.
The page ships heavy 3D, animation, gallery, and music code.
That can hurt interaction responsiveness and mobile experience.
It is not why the site fails to rank today, but it is a quality signal and a conversion risk.

### 4.12 Search Console may be looking at the wrong property

If the verified property is `https://sherucon.me` but the site serves `https://www.sherucon.me`, the property can show redirects and no data.
The sitemap also points to the non-www host.
Use a Domain property in Search Console so both www and non-www are covered.
Keep a URL-prefix property only as a secondary view.

### 4.13 Important pages are orphaned and project links are not crawlable

The home navigation points to anchors on the same page, not to /work, /about, or /contact.
The only internal path to those pages is the sitemap.
The project cards use `window.open` rather than `<a href>` elements.
That means Google cannot follow a link from the home page to a project page, even if a project page exists.
Orphan pages are crawled less often and rank poorly.
Use real anchors in the navigation, footer, and project cards.

## 5. How Google is likely evaluating the site

Google does not rank a site.
It ranks a page for a query in a context.
The main inputs are relevance, authority, usefulness, and technical accessibility.

For this site, the query classes are very different:

| Query class | Example | What wins | Can this site win now? |
|---|---|---|---|
| Brand | shreyansh singh portfolio | Entity clarity, links, consistent profiles | Partly, with fixes |
| Project brand | Paranoyar AI coding agent | A dedicated page and mentions | Yes, quickly |
| Project category | AI coding agent security | Helpful content and links | Yes, with effort |
| Commercial | hire product engineer | Proof, testimonials, service page | Not yet |
| Informational | how to build a developer portfolio | Depth, examples, links | Not yet, but possible |
| Head term | software engineer portfolio | Authority and listicles | No, and not worth it |
| Local | web developer Faridabad | Local relevance and citations | Possible, if relevant |

The site currently has almost no relevance signal for any of these except the bare name.
The brand query is also crowded by namesakes.
That is why "registering in Search Console" did not produce rankings.
Search Console is a diagnostic tool, not a ranking button.

## 6. Keyword research

### 6.1 Method and caveats

Google Autocomplete was queried for seed terms, name variants, project names, role terms, and content topics.
The live SERPs were inspected for the most important terms.
The source code and project READMEs were reviewed to understand what the site can credibly claim.
No paid keyword tool was available in this environment.
Volumes below are directional ranges, not exact numbers.
Use Google Search Console, Google Keyword Planner, Ahrefs, or Semrush to validate them before making a content calendar.

Volume tiers used in this document:

| Tier | Estimated monthly global searches |
|---|---|
| Micro | fewer than 100 |
| Low | 100 to 1,000 |
| Medium | 1,000 to 10,000 |
| High | 10,000 to 100,000 |
| Very high | more than 100,000 |

Difficulty tiers:

| Tier | Meaning |
|---|---|
| Easy | Weak or irrelevant competition, a good page can rank |
| Medium | Established pages exist, but a strong page can break in |
| Hard | Listicles, templates, job boards, or strong brands dominate |
| Very hard | Major brands, finance products, or generic terms dominate |

### 6.2 Tier 0: brand and entity keywords

These are the highest-priority keywords because they are the easiest to convert and the most defensible.
They are also the queries where the name collision hurts most.

| Keyword | Intent | Volume | Difficulty | Target page | Notes |
|---|---|---|---|---|---|
| shreyansh singh | Navigational | High | Hard | Home | Shared by many notable people |
| shreyansh singh portfolio | Navigational | Micro | Medium | Home | Primary brand query |
| shreyansh singh product engineer | Navigational | Micro | Easy | Home | Strong differentiator |
| shreyansh singh software engineer | Navigational | Low | Medium | Home or About | Many namesakes |
| shreyansh singh developer | Navigational | Low | Medium | Home | Use role in title |
| shreyansh singh designer | Navigational | Low | Medium | About | Secondary positioning |
| shreyansh singh faridabad | Local or navigational | Micro | Easy | About | Personal fact, low competition |
| shreyansh singh sherucon | Navigational | Micro | Easy | Home | Unique combination |
| sherucon | Navigational | Micro | Easy | Home | Unique handle, own it |
| sherucon.me | Navigational | Micro | Easy | Home | Direct domain query |
| sherucon portfolio | Navigational | Micro | Easy | Home | Brand variant |
| sherucon github | Navigational | Micro | Easy | GitHub profile | Off-site but important |
| shreyansh singh toll | Navigational | Micro | Easy | /work/toll | Project query |
| shreyansh singh paranoyar | Navigational | Micro | Easy | /work/paranoyar | Project query |
| shreyansh singh verity | Navigational | Micro | Easy | /work/verity | Project query |
| shreyansh singh brewlsd | Navigational | Micro | Easy | /work/brewlsd | Project query |
| shreyansh singh potenad | Navigational | Micro | Easy | /work/potenad | Project query |
| shreyansh singh ai engineer | Navigational | Micro | Medium | Home or About | Growing positioning |
| shreyansh singh nextjs | Navigational | Micro | Easy | Home or About | Technical differentiator |
| shreyansh singh react | Navigational | Micro | Easy | About | Technical differentiator |
| shreyansh singh ai coding agent | Navigational | Micro | Easy | /work/paranoyar | Emerging topic |
| shreyansh sing | Misspelling | Micro | Easy | Home | Capture variant |
| shreyansh sngh | Misspelling | Micro | Easy | Home | Capture variant |
| sheru con | Brand variant | Micro | Easy | Home | Capture spacing variant |

The bare name is not the best first target.
It is crowded and ambiguous.
"Shreyansh Singh product engineer", "Shreyansh Singh portfolio", "Shreyansh Singh Sherucon", and the project names are much more winnable.
Once those pages earn links and mentions, the bare-name ranking improves as a side effect.

### 6.3 Tier 1: project and product keywords

These are the best near-term non-brand opportunities.
Each project already has a real URL, a real description, and a real story.
The site just needs to expose that story as text.

#### Toll

Toll is a portfolio and professional-network product for builders, writers, and creators.
Its strongest angle is "a portfolio network without public metrics or algorithmic pressure."

| Keyword | Intent | Volume | Difficulty | Target page | Notes |
|---|---|---|---|---|---|
| portfolio builder for developers | Commercial | Low | Medium | /work/toll | Best-fit commercial term |
| developer portfolio builder | Commercial | Low | Medium | /work/toll | Narrow and relevant |
| portfolio website for developers | Commercial | Medium | Hard | /work/toll | Broader, harder |
| portfolio for people not algorithms | Brand or informational | Micro | Easy | /work/toll | Ownable phrase |
| portfolio without public likes | Informational | Micro | Easy | /work/toll | Unique angle |
| professional network without public metrics | Informational | Micro | Easy | /work/toll | Unique angle |
| alternative to LinkedIn for developers | Commercial | Low | Medium | /work/toll | High intent |
| Toll portfolio app | Navigational | Micro | Easy | /work/toll | Brand query |
| Toll RevenueCat Shipaton | Navigational | Micro | Easy | /work/toll | Hackathon query |

Do not target the bare "portfolio builder" term.
That SERP is dominated by finance products such as Schwab and Fidelity, not by portfolio websites.
Use "developer" or "for builders" qualifiers.

#### Paranoyar

Paranoyar is an informed consent interceptor for runaway AI coding agents.
This is the strongest content opportunity on the site because the category is new and the angle is distinctive.

| Keyword | Intent | Volume | Difficulty | Target page | Notes |
|---|---|---|---|---|---|
| paranoid mode ai coding agent | Informational | Micro | Easy | /work/paranoyar | Ownable concept |
| ai coding agent security | Informational | Low | Medium | /writing/ai-coding-agent-security | Growing topic |
| coding agent sandbox | Informational | Low | Medium | /writing/coding-agent-sandbox | Strong developer intent |
| ai coding agent permissions | Informational | Low | Easy | /writing/ai-agent-permissions | Low competition |
| informed consent ai agent | Informational | Micro | Easy | /work/paranoyar | Unique phrase |
| runaway ai coding agent | Informational | Micro | Easy | /work/paranoyar | Problem-aware query |
| ai agent command approval | Informational | Micro | Easy | /work/paranoyar | Problem-aware query |
| how to stop ai agent deleting files | Informational | Micro | Easy | /writing/stop-ai-agent-deleting-files | Practical query |
| claude code hooks | Informational | Medium | Hard | /writing/claude-code-hooks | Supporting article, not product page |
| mcp server security | Informational | Low | Medium | /writing/mcp-server-security | Adjacent topic |

#### Verity

Verity is a legal document analyzer with local PDF ingestion, vector search, and grounded Q&A.

| Keyword | Intent | Volume | Difficulty | Target page | Notes |
|---|---|---|---|---|---|
| legal document analyzer ai | Commercial | Low | Medium | /work/verity | Best-fit term |
| ai contract review | Commercial | Low | Hard | /work/verity | Crowded legal tech |
| chat with legal documents | Commercial | Low | Medium | /work/verity | Clear intent |
| legal pdf rag | Informational | Micro | Easy | /writing/legal-pdf-rag | Technical niche |
| local document rag | Informational | Micro | Easy | /writing/local-document-rag | Technical niche |

#### Zoop

Zoop is a random chat app.

| Keyword | Intent | Volume | Difficulty | Target page | Notes |
|---|---|---|---|---|---|
| zoop chat | Navigational | Micro | Easy | /work/zoop | Brand only |
| random chat app | Commercial | Medium | Hard | /work/zoop | Crowded |
| chat with strangers | Commercial | High | Very hard | /work/zoop | Crowded and risky |
| anonymous chat app | Commercial | Low | Hard | /work/zoop | Crowded |

Zoop should be treated as a portfolio piece, not a primary SEO bet.
The random chat category is dominated by established networks and carries brand safety risk.

#### BrewLSD

BrewLSD is a terminal UI for inspecting Homebrew packages.

| Keyword | Intent | Volume | Difficulty | Target page | Notes |
|---|---|---|---|---|---|
| brew ls alternative | Informational | Micro | Easy | /work/brewlsd | Perfect fit |
| homebrew package manager tui | Informational | Micro | Easy | /work/brewlsd | Perfect fit |
| list installed homebrew packages | Informational | Micro | Easy | /work/brewlsd | Practical query |
| homebrew cleanup tool | Informational | Micro | Easy | /work/brewlsd | Adjacent query |

This is a small but very winnable niche.
A good README, a demo GIF, and a short article can rank quickly.

#### Potenad

PoteNad has no obvious category from the public page.
Treat it as a brand-only project until its category and value proposition are defined.
Do not build keyword pages around it yet.

### 6.4 Tier 2: commercial role and service keywords

These keywords can bring clients or employers, but only if the site has a real service page with proof.
A portfolio alone is not enough to rank for "hire product engineer."

| Keyword | Intent | Volume | Difficulty | Target page | Notes |
|---|---|---|---|---|---|
| product engineer portfolio | Commercial | Low | Medium | Home or /work | Good positioning term |
| ai product engineer portfolio | Commercial | Micro | Easy | Home or /work | Emerging niche |
| product engineer portfolio examples | Informational | Low | Medium | /writing/product-engineer-portfolio-examples | Content play |
| product engineer vs software engineer | Informational | Medium | Hard | /writing/product-engineer-vs-software-engineer | High volume, hard |
| what is a product engineer | Informational | Medium | Hard | /writing/what-is-a-product-engineer | Definition SERP |
| how to become a product engineer | Informational | Low | Medium | /writing/how-to-become-a-product-engineer | Career intent |
| hire product engineer | Commercial | Low | Medium | /hire | Needs proof and testimonials |
| freelance product engineer | Commercial | Low | Medium | /hire | Needs service details |
| freelance ai engineer | Commercial | Medium | Hard | /hire | Competitive |
| hire nextjs developer | Commercial | Medium | Hard | /hire | Geographic qualifier needed |
| hire react developer india | Commercial | Medium | Hard | /hire | Competitive |
| hire web developer india | Commercial | Medium | Hard | /hire | Very competitive |
| product engineer india | Commercial | Low | Medium | /hire | Geographic |
| design engineer portfolio | Commercial | Low | Medium | /work | Adjacent positioning |

The site currently does not have testimonials, a services list, rates, availability, or a clear call to action beyond the chat widget.
Without those, commercial rankings would not convert even if they happened.

### 6.5 Tier 3: informational content clusters

This is where long-term organic growth comes from.
The goal is not to write generic SEO articles.
The goal is to write things only Shreyansh can write, with screenshots, code, decisions, and results.

#### Cluster A: product engineering and portfolios

| Keyword | Intent | Volume | Difficulty | Article idea |
|---|---|---|---|---|
| how to build a developer portfolio | Informational | Medium | Hard | A practical checklist with real examples |
| software engineer portfolio examples | Informational | Medium | Hard | Teardown of 10 portfolios, including this one |
| developer portfolio examples | Informational | High | Very hard | Avoid unless you have a unique data angle |
| portfolio that stands out | Informational | Low | Medium | What recruiters actually notice |
| portfolio for job application | Informational | Low | Medium | How to tailor a portfolio to a role |
| how to show your thinking in a portfolio | Informational | Micro | Easy | The core Toll philosophy |
| portfolio for people not algorithms | Informational | Micro | Easy | Manifesto and product story |
| developer portfolio checklist | Informational | Micro | Easy | Downloadable checklist |
| portfolio website teardown | Informational | Micro | Easy | Video or annotated breakdown |
| why your portfolio does not need a 3D hero | Informational | Micro | Easy | Performance and hiring perspective |

#### Cluster B: AI coding agents and safety

| Keyword | Intent | Volume | Difficulty | Article idea |
|---|---|---|---|---|
| ai coding agent security | Informational | Low | Medium | Threat model and checklist |
| coding agent sandbox | Informational | Low | Medium | Compare sandboxing approaches |
| ai agent permissions | Informational | Low | Easy | Permission models for agents |
| ai agent safety | Informational | Medium | Hard | Only with a strong original angle |
| claude code hooks | Informational | Medium | Hard | Practical hooks and guardrails |
| mcp server security | Informational | Low | Medium | Security review checklist |
| ai coding agent best practices | Informational | Low | Medium | Operational guide |
| how to stop ai agent deleting files | Informational | Micro | Easy | Practical guardrails |

This cluster is the best fit for Paranoyar and for Shreyansh's current work.
It has growing demand, low competition in the long tail, and a clear link to a real product.

#### Cluster C: building and shipping

| Keyword | Intent | Volume | Difficulty | Article idea |
|---|---|---|---|---|
| nextjs cloudflare workers | Informational | Medium | Hard | Deployment guide with real numbers |
| opennext cloudflare | Informational | Low | Medium | Lessons from this site |
| react three fiber performance | Informational | Low | Medium | What to measure and what to cut |
| threejs portfolio performance | Informational | Micro | Easy | A performance case study |
| nextjs portfolio performance | Informational | Micro | Easy | Before and after metrics |
| cloudflare r2 nextjs | Informational | Low | Medium | Image and asset caching |
| reduce nextjs bundle size | Informational | Medium | Hard | Specific techniques with results |

This cluster can earn links from developer communities because it is technical and evidence-based.
It also supports the portfolio's credibility.

#### Cluster D: personal brand and SEO

| Keyword | Intent | Volume | Difficulty | Article idea |
|---|---|---|---|---|
| personal website seo | Informational | Low | Medium | What actually matters for a personal site |
| portfolio website seo | Informational | Low | Medium | Technical checklist |
| how to rank a personal website | Informational | Micro | Easy | A transparent case study |
| personal brand for developers | Informational | Low | Medium | Entity and content strategy |
| google knowledge panel for personal brand | Informational | Micro | Easy | How entity signals work |
| sameas schema | Informational | Low | Medium | Developer-focused explainer |
| entity seo for personal brands | Informational | Micro | Easy | The missing piece for common names |
| new domain not ranking | Informational | Low | Medium | A realistic timeline |
| how to get first backlinks | Informational | Low | Medium | Tactics that do not require a budget |

These articles can attract other developers and founders, which helps with links and distribution.
They also document the site's own SEO journey, which is a credible linkable asset.

### 6.6 Tier 4: local keywords

Local SEO only matters if the goal includes local clients, local jobs, or local community.
If the goal is remote work or a global product, do not build dozens of city pages.

| Keyword | Intent | Volume | Difficulty | Target page |
|---|---|---|---|---|
| software engineer faridabad | Local | Low | Easy | About or /hire |
| web developer faridabad | Local | Low | Medium | /hire |
| freelance web developer faridabad | Local | Micro | Easy | /hire |
| react developer faridabad | Local | Micro | Easy | /hire |
| product engineer delhi ncr | Local | Micro | Easy | /hire |
| software engineer delhi ncr | Local | Low | Medium | /hire |

A single well-written /hire page that mentions Faridabad and Delhi NCR is enough at the start.
Do not create separate pages for every city unless there is a real service and real proof.

### 6.7 Keywords not to target

| Keyword | Why not |
|---|---|
| portfolio | Dominated by Pinterest, design galleries, and listicles |
| portfolio examples | High volume, low intent, very hard |
| portfolio website builder | Dominated by SaaS and finance products |
| portfolio builder | Finance SERPs, not website builders |
| software engineer portfolio | Listicles and template galleries, not individual portfolios |
| product engineer jobs | Job boards dominate |
| ai chat | Generic, crowded, not differentiated |
| legal document ai | Crowded legal-tech category |
| best developer portfolio | Affiliate listicles |
| web developer | Local agencies and marketplaces dominate |
| hire developer | Marketplaces and agencies dominate |

Chasing these terms would burn time and attract the wrong audience.
The site should win the narrow queries first.

### 6.8 Keyword-to-page map

| Page | Primary keyword | Secondary keywords | Page type |
|---|---|---|---|
| / | shreyansh singh portfolio | shreyansh singh, product engineer, sherucon | Brand hub |
| /work | projects by shreyansh singh | shreyansh singh work, developer projects | Portfolio index |
| /work/toll | Toll portfolio app | portfolio builder for developers, portfolio without public metrics | Case study |
| /work/paranoyar | Paranoyar AI coding agent | paranoid mode, AI coding agent security | Case study |
| /work/verity | Verity legal document analyzer | chat with legal documents, legal PDF RAG | Case study |
| /work/zoop | Zoop chat | random chat app | Case study |
| /work/brewlsd | BrewLSD | brew ls alternative, Homebrew TUI | Case study |
| /work/potenad | PoteNad | brand only | Case study |
| /about | about shreyansh singh | product engineer in Faridabad, background | About |
| /hire | hire shreyansh singh | hire product engineer, freelance product engineer | Service page |
| /writing | writing by shreyansh singh | AI coding agents, product engineering | Content hub |
| /writing/[slug] | long-tail article keyword | supporting terms | Article |
| /press | Shreyansh Singh press kit | short bio, headshot, facts | Entity page |

## 7. Recommended site architecture

The current single-page layout is good for a personal brand experience, but it is not enough for search.
Keep the home page as the brand hub and add real pages underneath it.

Recommended structure:

```text
/
/work
/work/toll
/work/paranoyar
/work/verity
/work/zoop
/work/brewlsd
/work/potenad
/about
/hire
/writing
/writing/[slug]
/press
/feed.xml
/llms.txt
```

Page roles:

- `/` introduces Shreyansh, positions him as a product engineer, shows selected work, and links to the deeper pages.
- `/work` is a text-first index of projects with titles, one-line summaries, outcomes, stacks, and links.
- `/work/[slug]` is a full case study for each project.
- `/about` is the person page: bio, photo, timeline, skills, location, values, and sameAs links.
- `/hire` is the commercial page: services, availability, process, testimonials, FAQ, contact.
- `/writing` is the content hub.
- `/writing/[slug]` contains articles and tutorials.
- `/press` is a short, factual bio and asset page for journalists, conference organizers, and AI crawlers.
- `/contact` can redirect to `/hire` or become a real contact page with content.
- Keep `/work` and `/about` unique if they remain separate. Do not duplicate the home page sections.

URL rules:

- Use lowercase, hyphenated slugs.
- Use one canonical host, preferably `https://www.sherucon.me`.
- Redirect the other host permanently.
- Use absolute canonical URLs.
- Keep URLs stable after launch.
- Avoid query parameters for core content.

## 8. On-page SEO playbook

### 8.1 Titles and descriptions

Every page needs a unique title and description that match the query and the page content.
The title should lead with the primary keyword and include the brand only where it helps.
The description should read like a human summary, not a keyword list.

Recommended patterns:

| Page | Title | Description |
|---|---|---|
| Home | Shreyansh Singh - Product Engineer and Builder | Product engineer building AI tools, developer portfolios, and useful software. See the work and get in touch. |
| About | About Shreyansh Singh - Product Engineer in Faridabad | Background, values, and selected work from Shreyansh Singh, a product engineer based in Faridabad, India. |
| Work | Work - Projects by Shreyansh Singh | Case studies for Toll, Paranoyar, Verity, Zoop, BrewLSD, and other products built by Shreyansh Singh. |
| Toll | Toll - A Portfolio Network Without Public Metrics | Toll is a calm portfolio and professional network for builders, writers, and creators. No public likes, no algorithm. |
| Paranoyar | Paranoyar - Informed Consent for AI Coding Agents | Paranoyar intercepts risky AI coding agent commands and shows the risks before you approve them. |
| Verity | Verity - AI Legal Document Analysis | Verity reads legal PDFs locally, finds the relevant clauses, and answers questions with cited sources. |
| Hire | Hire Shreyansh Singh - Product Engineer and AI Builder | Hire a product engineer who can take an idea from prototype to production. Available for selected projects. |
| Writing | Writing - Shreyansh Singh | Essays and tutorials on product engineering, AI coding agents, developer portfolios, and building on the web. |

Rules:

- Keep titles under about 60 characters where possible.
- Keep descriptions around 140 to 160 characters.
- Do not repeat the same title across pages.
- Do not use the home metadata on /contact.
- Do not stuff keywords.
- Write for the person who will click, not for a keyword tool.

### 8.2 Heading structure

Each page should have exactly one H1 that describes the page.
Use H2 for major sections and H3 for subsections.

Home:

- H1: Shreyansh Singh
- H2: Product engineer
- H2: Selected work
- H2: About
- H2: Writing
- H2: Contact

Work index:

- H1: Work
- H2: Toll
- H2: Paranoyar
- H2: Verity
- H2: Zoop
- H2: BrewLSD
- H2: PoteNad

Case study:

- H1: Toll - A Portfolio Network Without Public Metrics
- H2: The problem
- H2: What I built
- H2: How it works
- H2: The stack
- H2: What changed
- H2: What I learned
- H2: Links

The current site has two H1s on the home page and no H2 or H3 structure.
That is a missed opportunity to tell Google what the page contains.
It is not a penalty, but it weakens relevance.

### 8.3 Project case study template

Every project should have a real page with text.
Use this structure:

1. Project name and one-line summary.
2. The problem and who it is for.
3. The constraints, including time, stack, and tradeoffs.
4. What was built.
5. How it works, with a simple architecture or flow.
6. The stack.
7. The outcome or evidence, including metrics, users, stars, launch results, or lessons.
8. What I would do differently.
9. Links to the live product and repository.
10. Screenshots with descriptive captions.

Target 800 to 1,500 words for a case study.
Include the project name and Shreyansh's name naturally in the first paragraph.
Link to related articles and to the hire page.
Use real numbers where possible.
If there are no external metrics yet, use honest evidence such as build time, technical constraints, or user feedback.

The project cards can stay as visual navigation.
They should not be the only representation of the project.
Add a text card or a short summary below each visual card.

### 8.4 Home page copy

The home page should answer three questions in the first screen:

- Who is this?
- What do they do?
- Why should I care?

Recommended positioning:

"Shreyansh Singh is a product engineer who turns ambiguous ideas into shipped products.
He builds AI tools, developer portfolios, and interfaces that feel simple on the surface.
Based in Faridabad, India, working with teams and founders worldwide."

Add a short "Selected work" section with text links to each case study.
Add a short "Writing" section with the latest articles.
Keep the iMessage widget, but do not let it be the only contact path.
Add a visible email link and a link to the hire page.

### 8.5 About page

The About page should establish the person behind the work.
Include:

- A clear H1 and a short summary.
- A professional headshot with descriptive alt text.
- Location and timezone.
- Current focus.
- Career timeline.
- Skills and tools, grouped by category.
- Values and working style.
- Selected projects with links.
- Social profiles with consistent handles.
- A link to the press kit.

Avoid duplicating the home page word for word.
The About page can go deeper into the story, while the home page stays focused on the offer.

### 8.6 Hire page

If the goal is clients or jobs, create a real `/hire` page.
Include:

- What you do and who you help.
- Services and engagement types.
- Availability and timezone.
- Process from first call to delivery.
- Selected results or case studies.
- Testimonials with names and roles, if available.
- Pricing guidance or "request a quote."
- FAQ.
- Contact form and email.
- A clear call to action.

This page is what commercial keywords should point to.
A portfolio alone rarely ranks for "hire product engineer" because it does not answer the buyer's questions.

### 8.7 Internal linking

Internal links help Google discover pages and understand relationships.
They also help visitors move from a project to a service page.

Recommended links:

- Home to each case study.
- Home to /hire and /about.
- Work index to each case study.
- Each case study to related articles and /hire.
- Each article to two or three related articles.
- Each article to one relevant case study.
- About to /work and /hire.
- Press page to /about and /work.
- Footer to /work, /about, /hire, /writing, and social profiles.

Use descriptive anchor text.
Avoid "click here" and "read more" as the only anchor.
Do not over-optimize exact-match anchors.

### 8.8 Images and media

Images can drive image search traffic and improve engagement.
They also help Google understand the work.

Rules:

- Use descriptive file names such as `paranoyar-command-approval.png`.
- Write alt text that describes the content, not a keyword list.
- Add captions where they add context.
- Use `next/image` or the platform image component.
- Provide width and height to avoid layout shift.
- Compress images to AVIF or WebP.
- Lazy-load below-the-fold images.
- Do not put important text only inside an image or SVG.
- Add a caption or paragraph next to each project visual.

The gallery currently uses empty alt text for many images.
That is acceptable for purely decorative images, but not for portfolio work that should be discoverable.
Add an image sitemap only if image search is a real goal.

### 8.9 Structured data

Add JSON-LD to help Google understand the site and its entities.
Recommended types:

| Page | Schema |
|---|---|
| Home | WebSite, Person |
| About | ProfilePage, Person |
| Work index | CollectionPage, ItemList |
| Case study | CreativeWork or SoftwareApplication, BreadcrumbList |
| Article | BlogPosting, BreadcrumbList |
| Hire | ProfessionalService or Service, FAQPage if a visible FAQ exists |
| Press | ProfilePage, Person |

Person fields to include:

- `@id`: `https://www.sherucon.me/#person`
- `name`: Shreyansh Singh
- `alternateName`: Sherucon
- `url`: `https://www.sherucon.me/`
- `image`: a real headshot
- `jobTitle`: Product Engineer
- `description`: a short factual bio
- `sameAs`: GitHub, LinkedIn, X, Medium, Dev.to, Hashnode, and other real profiles
- `homeLocation`: Faridabad, Haryana, India
- `alumniOf`: only if accurate
- `knowsAbout`: AI agents, product engineering, Next.js, React, design engineering, and other real skills

Do not add fake reviews, ratings, awards, or job titles.
Do not add `aggregateRating` without real ratings.
Do not mark up content that is not visible on the page.

### 8.10 Canonicals, Open Graph, and Twitter cards

Every public page should have:

- A self-referencing canonical URL on the preferred host.
- An `og:title`, `og:description`, `og:url`, `og:image`, and `og:type`.
- A Twitter card with `summary_large_image`.
- A 1200x630 social image that is readable on mobile.
- A consistent site name.

The site currently has no canonical and no social image.
That makes it harder for Google to choose the right URL and makes shared links look unfinished.

### 8.11 Sitemap and robots

The sitemap should include only canonical, indexable, 200-status pages.
It should not include redirects, thin pages, or duplicates.
Use real last modified dates from content, not `new Date()` on every request.
`changefreq` and `priority` are ignored by Google, so do not spend time tuning them.
Submit the sitemap in Google Search Console and Bing Webmaster Tools.
Point robots.txt at the same host as the sitemap.
Do not block CSS, JS, or important images.

### 8.12 Content depth and quality

The site does not need thousands of words on every page.
It needs enough depth to be genuinely useful.

Suggested minimums:

- Home: 600 to 900 words of real content, excluding navigation and widgets.
- About: 500 to 800 words.
- Work index: 300 to 500 words plus project summaries.
- Case study: 800 to 1,500 words.
- Hire page: 500 to 800 words.
- Article: 1,200 to 2,500 words when the topic deserves it.

Depth is not the same as length.
A 600-word page with specific examples beats a 2,000-word generic article.
Write from first-hand experience.
Show screenshots, code, decisions, and tradeoffs.
Update pages when the work changes.

### 8.13 E-E-A-T signals

E-E-A-T stands for Experience, Expertise, Authoritativeness, and Trust.
For a personal portfolio, the person is the product.

Add:

- A real headshot and bio.
- Clear role, location, and contact information.
- Case studies with first-hand detail.
- Author bylines on every article.
- Links to GitHub, LinkedIn, X, Medium, and other real profiles.
- Testimonials and references when available.
- Speaking, teaching, open-source, or community contributions.
- Dates on articles and case studies.
- A press page with a short bio and assets.

Avoid:

- Anonymous content.
- Generic AI-written articles with no personal experience.
- Fake credentials.
- Hidden text or cloaking.
- Misleading titles.

### 8.14 Accessibility

Accessibility is not a direct ranking factor, but it overlaps with quality and user experience.

Check:

- Every image has appropriate alt text.
- Every form field has a label.
- Every interactive element is keyboard accessible.
- Focus states are visible.
- Color contrast is sufficient.
- Animations respect `prefers-reduced-motion`.
- The page works at 200% zoom.
- The page works on a small mobile screen.

The current site has several icon-only controls with aria-labels, which is good.
The gallery and chat need a keyboard and screen-reader pass.

## 9. Technical SEO

### 9.1 Choose one host and stick to it

The site currently serves `https://www.sherucon.me` and redirects the apex to www.
The sitemap and robots.txt point to the apex.
There are no canonical tags.

Choose `https://www.sherucon.me` as the canonical host.
Redirect the apex to www with a permanent redirect.
Use the www host in canonicals, sitemap, robots, Open Graph, structured data, and internal links.
Update the Search Console property to a Domain property so both hosts are covered.
Keep the URL-prefix property only as a secondary view.

The live site currently responds with Vercel headers even though the repository contains a Cloudflare OpenNext configuration.
Confirm which platform is the production target.
Caching, redirects, image optimization, and analytics must be verified on the actual host.
An inconsistent deployment target can create duplicate hosts, stale caches, and broken redirects.

### 9.2 Search Console checklist

Open Search Console and check these reports:

- Settings: verify the Domain property and the URL-prefix property.
- Sitemaps: confirm the sitemap is fetched successfully and the discovered URL count is correct.
- Page indexing: review every reason for excluded pages.
- URL inspection: run a live test on the home page, /work, /about, and /contact.
- Core Web Vitals: check mobile and desktop.
- Links: review external links and top linking sites.
- Manual actions: confirm there are none.
- Security issues: confirm there are none.
- Crawl stats: check response codes and crawl requests.
- Enhancements: check structured data and breadcrumbs after implementation.

Field data may be unavailable for a low-traffic new site.
Use lab data and CrUX when enough traffic exists.

Common page indexing reasons and what they mean:

| Reason | Likely cause | Fix |
|---|---|---|
| URL is on Google | Indexed | No action |
| Discovered - currently not indexed | Google knows the URL but has not crawled it | Add internal links, improve quality, build authority |
| Crawled - currently not indexed | Google crawled but chose not to index | Improve content, consolidate thin pages, add unique value |
| Page with redirect | Host or canonical mismatch | Pick one host, update sitemap and canonicals |
| Duplicate, Google chose different canonical | Duplicate content or wrong canonical | Add self-referencing canonical, differentiate content |
| Soft 404 | Thin or empty page | Add content or noindex/merge |
| Blocked by robots.txt | Robots rule | Fix the rule |
| Excluded by noindex | Noindex tag | Remove the tag if the page should rank |
| Alternate page with proper canonical | Canonical points elsewhere | Confirm the canonical target is correct |
| Not found (404) | Page removed | Remove from sitemap, add redirect if needed |

Request indexing only after the page is fixed.
Repeatedly requesting indexing on a thin page will not help.
Request indexing has a daily quota, so use it on the pages that matter.
Do not use the Google Indexing API for regular pages; it is limited to job postings and livestreams.

### 9.3 Crawlability and rendering

The site is built with Next.js and the main text is server-rendered, which is good.
Do not move important content into client-only components, canvas, or images.

Current problems:

- Project cards are SVG art, not text.
- The work page has no H1 and almost no text.
- The contact page is a single heading.
- The home page has two H1s and no H2 structure.
- Large amounts of below-fold content are inlined into the home HTML.

The fix is not to remove the visual design.
The fix is to add a text layer that search engines and screen readers can understand.

### 9.4 Performance and Core Web Vitals

The existing audit found:

- Mobile LCP: about 1.38s, which is good.
- CLS: about 0.002 on mobile and up to 0.029 on some routes, which is good.
- DOMContentLoaded: about 5.62s.
- Total blocking time: about 170ms.
- Task time: about 4.73s.
- Home HTML: about 510 KB in the audit and about 523 KB in this check.
- Fonts: 109 `@font-face` rules and 3.3 MB of unused build media.
- Gallery images: about 452 KB below the fold, 2.37 MB full set.
- 3D scene and music player load eagerly.

Performance is not the main reason the site is not ranking.
It is a quality and conversion issue.
Improve it after the content and entity fixes.

High-value performance work:

- Defer the 3D scene until it is visible.
- Defer the music player and gallery until interaction or near-viewport.
- Code-split heavy client components.
- Lazy-load below-the-fold images.
- Use AVIF or WebP.
- Reduce font subsets and unused font files.
- Cache R2 assets at the edge for longer.
- Remove infinite re-renders and layout-thrashing animations.
- Measure INP on a mid-range Android device, not only on a fast laptop.
- Re-run the audit after changes.

### 9.5 Mobile and accessibility

Test on a real phone and a small viewport.
Check tap targets, font sizes, horizontal scroll, and the chat widget.
Make sure the navigation works without hover.
Make sure the page is usable with JavaScript disabled where possible.
The core content should not depend on client-side JavaScript.
Mobile-first indexing means the mobile version is the version Google uses for ranking.
Make sure mobile and desktop expose the same content, links, and structured data.
Hreflang is not needed for a single-language site.

### 9.6 404s and redirects

The site returns a real 404 for unknown URLs, which is correct.
Do not redirect every 404 to the home page.
That creates soft 404s.
Add redirects only for URLs that moved.
Keep a redirect map when changing the site structure.

### 9.7 Security and trust

The site uses HTTPS and HSTS, which is good.
Keep dependencies updated.
Do not expose API keys in client code.
Add a privacy policy and terms page if the site collects contact details.
The lead form collects name, topic, phone, email, and notes, so a privacy note is appropriate.
Trust pages are not a direct ranking factor, but they support E-E-A-T.

### 9.8 AI crawlers and llms.txt

AI search is a growing discovery channel.
If you want to be cited by ChatGPT, Perplexity, Copilot, and Google AI Overviews, make the site easy to read and quote.

Do:

- Keep important facts in text, not images.
- Write clear summaries at the top of each page.
- Use headings, lists, and tables.
- Add author and date information.
- Add structured data.
- Keep a consistent bio across the web.
- Consider an `llms.txt` file with a short site summary and key URLs.
- Allow reputable AI crawlers if you want citations.

Do not:

- Block all AI crawlers and then expect citations.
- Publish generic AI-written content at scale.
- Hide facts behind JavaScript-only interactions.

`llms.txt` is not a Google ranking factor.
Treat it as a convenience for AI tools, not a silver bullet.

## 10. Entity SEO and personal brand

### 10.1 The problem

Google is trying to understand who "Shreyansh Singh" is.
There are several public people with that name.
The site needs to make its entity unambiguous.

### 10.2 The fix

Use one consistent identity everywhere:

- Name: Shreyansh Singh.
- Alternate name: Sherucon.
- Role: Product Engineer.
- Location: Faridabad, Haryana, India.
- Website: https://www.sherucon.me.
- Headshot: the same image on every profile.
- Bio: the same short paragraph, with small variations for platform limits.

Add the same links to every profile:

- GitHub
- LinkedIn
- X
- Medium
- Dev.to
- Hashnode
- Product Hunt
- Crunchbase, if relevant
- Wellfound, if relevant
- Peerlist or Contra, if relevant
- YouTube or Instagram, only if relevant

Every profile should link to the site with a real followable link where the platform allows it.
The site should link back to every profile.
This creates a clear entity graph around the name.

### 10.3 Differentiate from namesakes

Use qualifiers consistently:

- "Shreyansh Singh, product engineer"
- "Shreyansh Singh (Sherucon)"
- "Shreyansh Singh, builder of Toll and Paranoyar"
- "Shreyansh Singh in Faridabad"

Do not try to outrank a Polygon investor for the bare name on day one.
Win the qualified queries first.
The bare name will follow as the entity gains references.

### 10.4 Press page

Create a `/press` page with:

- A 50-word bio.
- A 100-word bio.
- A 250-word bio.
- A high-resolution headshot.
- Product logos and screenshots.
- Contact email.
- Links to social profiles.
- A short list of facts, projects, and topics.

This page is useful for journalists, conference organizers, podcast hosts, and AI crawlers.
It also gives other sites a clear page to link to.

### 10.5 Knowledge panel

Google decides whether to show a knowledge panel.
There is no direct submission form for most people.
Improve the odds by:

- Being consistent across profiles.
- Earning mentions on credible sites.
- Having a clear entity page with structured data.
- Getting referenced by other entities.
- Maintaining a Wikipedia or Wikidata presence only if genuinely notable.

Do not create a fake Wikipedia page or spam Wikidata.
That can backfire.

### 10.6 Google Business Profile

A Google Business Profile is for local businesses and service-area businesses.
A personal portfolio usually does not qualify.
If you genuinely offer local services and meet the eligibility rules, consider it.
Otherwise, skip it and focus on the website and entity signals.

## 11. Authority and backlinks

### 11.1 What counts

A good backlink is:

- From a relevant site.
- Editorially given.
- On a page that people actually visit.
- From a site with its own authority.
- Not paid, traded, or automated.

A few relevant links beat hundreds of low-quality links.
The goal is 20 to 30 quality referring domains in the first 6 to 12 months, not thousands.

### 11.2 Foundation links

These are easy and should be done first:

- GitHub profile README with a link to the site.
- GitHub repository READMEs for Toll, Paranoyar, Verity, BrewLSD, and other projects.
- LinkedIn profile website field and Featured section.
- X bio and pinned post.
- Medium profile and article bylines.
- Dev.to and Hashnode profiles.
- Product Hunt profile and launch pages.
- Crunchbase, Wellfound, Peerlist, Contra, or Polywork if relevant.
- Email signature.
- Resume and PDF portfolio.
- Any conference or meetup speaker profile.

These links are often nofollow.
They still help discovery, traffic, and entity consistency.

### 11.3 Owned links

These are pages you control:

- The site itself.
- Project landing pages.
- Documentation sites.
- A newsletter.
- A RSS feed.
- An `llms.txt` file.
- A press kit.

Link between them.
Use descriptive anchors.
Keep the same brand and bio.

### 11.4 Earned links

These require real work but move the needle:

- Open-source contributions to projects people use.
- Show HN launches for Toll, Paranoyar, BrewLSD, or Verity.
- Reddit posts in relevant communities, with real value and no spam.
- Dev.to, Hashnode, and Medium posts that link back to the site.
- Guest posts on developer blogs and newsletters.
- Podcast appearances.
- Conference talks and meetups.
- Hackathons and demo days.
- University alumni and local tech community pages.
- "Awesome" lists and curated developer resources.
- Product Hunt launches.
- Newsletters that cover developer tools.
- Cloudflare, Vercel, Next.js, and React community showcases.

### 11.5 Linkable assets

Create things people want to link to:

- A free portfolio review checklist.
- A portfolio grader or audit tool.
- An original study, such as "I reviewed 100 developer portfolios and found the same five mistakes."
- A benchmark, such as "Next.js on Cloudflare Workers: real numbers."
- An open-source tool with a clear README and demo.
- A useful template or starter kit.
- A talk or slide deck.

A linkable asset is more effective than 50 cold emails.

### 11.6 Digital PR

Digital PR is earning coverage and links through a story.
Ideas:

- Launch Toll with a clear contrarian angle: "a professional network with no public metrics."
- Publish data on developer portfolios and hiring.
- Share a build story with real numbers, such as moving from Vercel to Cloudflare.
- Talk about AI coding agent safety after an incident or a major release.
- Offer a local angle about building products from Faridabad.

Pitch journalists, newsletters, and podcasts with a short, specific email.
Do not send mass generic pitches.

### 11.7 What to avoid

Avoid:

- Buying links.
- Private blog networks.
- Link exchanges at scale.
- Mass guest posting on low-quality sites.
- Comment spam.
- Directory spam.
- Exact-match anchor spam.
- Cloaking or hidden text.
- Scraped or AI-spun content at scale.
- Fake reviews or fake schema.

These tactics can produce short-term movement and long-term damage.

## 12. Content strategy

### 12.1 Content pillars

Focus on three pillars:

Google's guidance is people-first, helpful content.
The site should read like a real person's work, not an SEO template.

1. Product engineering and portfolios.
2. AI coding agents and safety.
3. Building and shipping on the modern web.

A fourth optional pillar is personal essays and career.
Only publish it if it supports the brand and you enjoy writing it.

### 12.2 Cadence

A realistic cadence:

- One case study per month for the first five months.
- Two articles per month for six months.
- One project update or build log per month.
- One newsletter or social thread per week, repurposed from the articles.

Consistency matters more than volume.
A single 2,000-word article with original screenshots and code beats five generic posts.

### 12.3 Content types

Use a mix:

- Case studies.
- Tutorials.
- Teardowns.
- Checklists.
- Comparisons.
- Build logs.
- Opinion essays with evidence.
- Talks and slide decks.

Each piece should have a clear search intent.
Each piece should link to a relevant project or service page.

### 12.4 Blog vs Medium

Publish the canonical version on the site.
Syndicate to Medium with a canonical link after a few days.
Use Medium for distribution, not as the primary home.
This builds the site's authority and keeps the links and traffic under your control.

If you prefer Medium first, add a canonical URL to the site version.
Do not publish the same article on both without a canonical.

### 12.5 Content brief template

For each article, define:

- Primary keyword.
- Secondary keywords.
- Search intent.
- Target reader.
- The promise of the article.
- The outline.
- The examples, screenshots, or data.
- The internal links.
- The call to action.
- The author bio.
- The publish and update dates.

### 12.6 First 12 articles

1. What is a product engineer, really?
2. Product engineer vs software engineer: the difference that matters.
3. How to build a developer portfolio that shows how you think.
4. I rebuilt my portfolio for people, not algorithms.
5. Why your portfolio does not need a 3D hero.
6. How to sandbox an AI coding agent.
7. AI coding agent security: a practical checklist.
8. How to stop an AI agent from deleting your files.
9. Paranoyar: informed consent for AI coding agents.
10. Toll: a professional network without public metrics.
11. Next.js on Cloudflare Workers: what I learned.
12. Verity: local-first legal document analysis with RAG.

These articles map to real projects and real experience.
They are not generic SEO filler.

## 13. Competitive landscape

### 13.1 The name SERP

The results for "Shreyansh Singh" are dominated by established entities:

- LinkedIn profiles.
- A Polygon and P2 Ventures investor.
- The co-founder of Digital Heroes.
- An AI research director at Level AI.
- Several software engineers with public portfolios.
- Crunchbase, CryptoRank, Seedtable, and other database pages.

Examples observed:

- https://www.shreyanshsingh.in/
- https://shreyansh26.github.io/
- https://seedtable.com/investors/shreyansh-singh
- https://cryptorank.io/persons/shreyansh-singh/portfolio
- LinkedIn profiles for several people with the same name

These pages win because they have authority, consistent entity data, and third-party references.
A new personal site cannot beat them for the bare name immediately.
It can win the qualified queries, then close the gap over time.

What to copy:

- Consistent name, role, and location across profiles.
- A clear about page with a real bio.
- Third-party mentions and links.
- Structured data that identifies the person.

What not to copy:

- Keyword-stuffed titles.
- Thin profile pages.
- Fake authority signals.

### 13.2 The portfolio SERP

Searches such as "software engineer portfolio" and "developer portfolio examples" are dominated by:

- Listicles and example galleries.
- Template marketplaces.
- YouTube videos.
- Design inspiration sites.
- A few individual portfolios with strong backlinks.

An individual portfolio rarely ranks for the head term.
It can rank for long-tail queries such as:

- "developer portfolio that shows how you think"
- "portfolio for product engineer"
- "portfolio teardown"
- "how to build a portfolio with no experience"

These are better targets because the intent is specific and the competition is weaker.

### 13.3 The AI coding agent SERP

Searches around AI coding agent security are still forming.
The current results include vendor blogs, security firms, OWASP-style guidance, and developer discussions.
There is room for practical, first-hand content from someone who built a guardrail product.

Paranoyar is a strong asset here.
It gives the content credibility that a generic blog post cannot match.

### 13.4 The portfolio builder SERP

"Portfolio builder" is a finance query.
"Portfolio website builder" is a crowded SaaS query.
"Portfolio builder for developers" is much narrower and more winnable.
Toll should target the narrow term and the philosophy, not the broad finance term.

### 13.5 The Homebrew SERP

"brew ls alternative" and "Homebrew package manager TUI" are small, technical queries.
GitHub repositories and blog posts rank well.
BrewLSD can win this niche with a good README, a demo GIF, and a short article.

## 14. Measurement and KPIs

### 14.1 Search Console metrics

Track these monthly:

- Indexed pages.
- Pages excluded and why.
- Sitemap discovered and indexed URLs.
- Impressions.
- Clicks.
- Average CTR.
- Average position.
- Brand vs non-brand queries.
- Queries with impressions but low CTR.
- Queries ranking 11 to 20.
- Core Web Vitals pass rate.
- A one-page monthly report with impressions, clicks, indexed pages, top queries, conversions, and next actions.
- Referring domains and top linking sites.

The most useful reports are often:

- Queries with high impressions and low CTR, because the title or description needs work.
- Queries ranking 11 to 20, because a small content or internal-link improvement can move them to page one.
- Pages with zero impressions, because they may be thin, duplicate, or not indexed.

### 14.2 Analytics metrics

Track these events:

- Contact form started.
- Contact form submitted.
- Email link clicked.
- Project case study viewed.
- Live demo clicked.
- GitHub link clicked.
- Resume downloaded.
- Social profile clicked.
- Newsletter signup, if any.

Track acquisition:

- Organic search.
- Direct.
- Referral.
- Social.
- AI assistants, such as ChatGPT, Perplexity, and Copilot.
- GitHub and Medium referrals.

Use UTM parameters for social and newsletter links so referrals are not misattributed.

### 14.3 Rank tracking

Track 20 to 30 keywords, not 500.
Include:

- 5 brand keywords.
- 5 project brand keywords.
- 10 long-tail content keywords.
- 5 commercial keywords.
- 5 local keywords, if relevant.

Track weekly or biweekly.
Use a rank tracker or a manual incognito check with a consistent location.
Do not overreact to daily fluctuations.

### 14.4 Realistic targets

These targets assume consistent execution.
They are directional, not guarantees.

| Timeframe | Targets |
|---|---|
| Month 1 | All canonical pages indexed, zero critical GSC errors, 5 quality links, 2 case studies live |
| Month 3 | Page one for "Shreyansh Singh product engineer", "Shreyansh Singh portfolio", "sherucon", and top project brand terms; 10 to 20 referring domains; first long-tail impressions |
| Month 6 | Top 3 for brand and project brand terms; page one for 5 to 10 long-tail keywords; 30 plus referring domains; consistent organic clicks |
| Month 12 | Authority in one or two clusters; page one for 15 to 30 long-tail keywords; 50 plus referring domains; AI citations and direct brand searches |

A new domain with no links will not rank for competitive head terms in 30 days.
Anyone who promises that is guessing or lying.

### 14.5 Leading and lagging indicators

Leading indicators:

- Pages published.
- Case studies published.
- Internal links added.
- Backlinks earned.
- Profiles updated.
- Technical issues fixed.
- GSC indexing status.

Lagging indicators:

- Rankings.
- Organic clicks.
- Contact form submissions.
- Job or client inquiries.
- Project signups.
- Revenue.

Focus on leading indicators.
The lagging indicators follow.

## 15. Prioritized roadmap

### P0: Fix the blockers (week 1 to 2)

These are the things that stop Google from understanding or trusting the site.

| Action | Impact | Effort | Success signal |
|---|---|---|---|
| Choose www as canonical host and align sitemap, robots, canonicals, and internal links | High | Low | No redirect or canonical errors in GSC |
| Verify a Domain property in Search Console | High | Low | Both hosts covered |
| Add self-referencing canonical tags | High | Low | Canonical matches the live URL |
| Add `metadataBase` and OG images | Medium | Low | Links render with a proper preview |
| Rewrite titles and descriptions for every page | High | Low | Unique titles and descriptions |
| Replace duplicate home metadata on /contact | High | Low | /contact has its own metadata or is merged |
| Add Person and WebSite structured data | Medium | Low | Rich Results Test passes |
| Turn the five project cards into text-first case studies | Very high | High | Google can read project names and summaries |
| Fix /work and /contact thin pages | High | Medium | No soft 404 or thin content |
| Link /work, /about, and /hire from the navigation and footer | High | Low | Key pages are no longer orphaned |
| Add internal links between home, work, about, and hire | High | Low | Every key page is reachable in one or two clicks |
| Replace `window.open` project cards with real anchor links | High | Low | Crawlers can follow project links |
| Fix sitemap lastmod and remove thin URLs | Medium | Low | Sitemap contains only canonical, indexable pages |
| Submit the sitemap and request indexing for fixed pages | High | Low | Pages move to "URL is on Google" |

### P1: Build the foundation (week 3 to 6)

| Action | Impact | Effort | Success signal |
|---|---|---|---|
| Publish a real /hire page | High | Medium | Clear service offer and CTA |
| Publish a press page with bios and assets | Medium | Low | Third parties can link to a canonical bio |
| Make profiles consistent across GitHub, LinkedIn, X, Medium, and Dev.to | High | Low | Same name, role, headshot, and URL |
| Add all profiles to Person `sameAs` | Medium | Low | Structured data matches reality |
| Publish the first two pillar articles | High | High | Indexed and internally linked |
| Add a blog index and RSS feed | Medium | Medium | Feed discoverable and valid |
| Add image alt text and compress heavy images | Medium | Medium | Better accessibility and image search |
| Do the performance quick wins from the audit | Medium | Medium | Lower TBT and faster interaction |

### P2: Build authority (month 2 to 3)

| Action | Impact | Effort | Success signal |
|---|---|---|---|
| Publish two articles per month | High | High | Consistent organic impressions |
| Launch a linkable asset, such as a portfolio checklist or grader | High | High | Inbound links and shares |
| Do a Show HN or Product Hunt launch for a project | High | Medium | Referral traffic and links |
| Pitch 5 podcasts or newsletters | Medium | Medium | At least one appearance |
| Submit to relevant directories and communities | Medium | Low | Foundation links |
| Add FAQ content to /hire | Medium | Low | More query coverage |
| Add local relevance to About and Hire, if relevant | Low | Low | Local impressions |
| Improve Core Web Vitals | Medium | Medium | CWV pass in GSC |

### P3: Scale what works (month 4 to 6)

| Action | Impact | Effort | Success signal |
|---|---|---|---|
| Publish 10 to 15 articles in the winning clusters | High | High | Page one for long-tail terms |
| Earn 20 to 30 quality referring domains | High | High | Stronger authority |
| Refresh and update top-performing pages | Medium | Medium | Stable or improving rankings |
| Prune or merge pages with zero impressions | Medium | Low | Cleaner index |
| Add case studies for new projects | Medium | Medium | Fresh content and links |
| Review AI search citations | Low | Low | Brand mentions in AI answers |

## 16. What not to do

Do not buy links.
Do not use private blog networks.
Do not mass-produce AI articles with no first-hand experience.
Do not keyword-stuff titles, descriptions, or body copy.
Do not create thin city pages or service pages.
Do not duplicate Medium articles without a canonical.
Do not submit thin pages to the sitemap.
Do not rely on meta keywords.
Google ignores them.
Do not expect a new domain to rank for competitive terms in weeks.
Do not block AI crawlers if you want AI citations.
Do not fake reviews, ratings, awards, or credentials.
Do not use exact-match anchor text at scale.
Do not hide text or cloak content.
Do not redirect every 404 to the home page.
Do not remove the 3D or the personality of the site.
Just make the content readable.

## 17. Open questions

The answers change the priority order:

1. Is the primary goal a job, freelance clients, users for Toll, or general reputation?
2. Which Search Console property is verified: the Domain property, the www URL-prefix, or the apex URL-prefix?
3. Is www or the apex the preferred host?
4. Are you willing to add five full case studies and a blog?
5. Do you have testimonials, client references, or employer references you can publish?
6. Is the target market India, the US, or global?
7. How much time per week can you spend on content and links?
8. Are you willing to publish under your real name with a consistent bio and headshot?
9. Do you want to keep the single-page design or add deeper pages?
10. Are there any personal details you do not want public?

## 18. Appendix

### 18.1 Current metadata summary

| Page | Title | Description | Canonical | OG image | JSON-LD |
|---|---|---|---|---|---|
| / | Shreyansh Singh | Portfolio of Shreyansh Singh... | Missing | Missing | Missing |
| /work | Shreyansh - Work | Projects and selected works... | Missing | Missing | Missing |
| /about | Shreyansh - About | Learn more about Shreyansh... | Missing | Missing | Missing |
| /contact | Shreyansh Singh | Same as home | Missing | Missing | Missing |

### 18.2 Current content summary

| Page | Visible words | H1 count | Main issue |
|---|---|---|---|
| / | About 561 | 2 | Thin, duplicate sections, no structured headings |
| /work | About 15 | 0 | No crawlable project content |
| /about | About 501 | 1 | Duplicates home, no query targeting |
| /contact | About 5 | 1 | Soft 404 risk |

### 18.3 Technical checklist

- [ ] Pick one canonical host.
- [ ] Add self-referencing canonicals.
- [ ] Add `metadataBase`.
- [ ] Add OG and Twitter images.
- [ ] Add Person and WebSite JSON-LD.
- [ ] Add BreadcrumbList to work and article pages.
- [ ] Add BlogPosting to articles.
- [ ] Add CreativeWork or SoftwareApplication to case studies.
- [ ] Add a real H1 to every page.
- [ ] Remove duplicate H1s.
- [ ] Add H2 and H3 structure.
- [ ] Make project content readable as text.
- [ ] Fix /work and /contact thin content.
- [ ] Use real lastmod dates in the sitemap.
- [ ] Point robots.txt at the canonical sitemap.
- [ ] Remove redirects and thin pages from the sitemap.
- [ ] Verify the Domain property in GSC.
- [ ] Inspect every key URL in GSC.
- [ ] Check Manual Actions and Security Issues.
- [ ] Check Core Web Vitals.
- [ ] Add a RSS feed.
- [ ] Add an `llms.txt` file.
- [ ] Add a privacy policy if collecting leads.
- [ ] Test with JavaScript disabled.
- [ ] Test on a mid-range Android phone.
- [ ] Run Rich Results Test.
- [ ] Run PageSpeed Insights.
- [ ] Submit sitemap to Bing Webmaster Tools.
- [ ] Set up IndexNow if using Bing or Yandex.

### 18.4 Search Console inspection list

Inspect the existing URLs now, and the planned URLs after they launch:

- https://www.sherucon.me/
- https://www.sherucon.me/work
- https://www.sherucon.me/work/toll
- https://www.sherucon.me/work/paranoyar
- https://www.sherucon.me/work/verity
- https://www.sherucon.me/about
- https://www.sherucon.me/hire
- https://www.sherucon.me/writing
- https://www.sherucon.me/contact
- https://sherucon.me/ (to confirm the redirect)

For each, record:

- Coverage state.
- Canonical chosen by Google.
- Crawl allowed.
- Last crawl date.
- Page fetch status.
- Rendered HTML contains the main text.
- Mobile usability.
- Structured data.

### 18.5 Suggested bios for consistency

50-word bio:

Shreyansh Singh, also known as Sherucon, is a product engineer based in Faridabad, India.
He builds AI tools, developer portfolios, and interfaces that make complex work feel simple.
He is the builder of Toll, Paranoyar, Verity, and other products.

100-word bio:

Shreyansh Singh, also known as Sherucon, is a product engineer based in Faridabad, India.
He works at the intersection of product, design, and engineering, turning ambiguous ideas into shipped software.
His projects include Toll, a portfolio and professional network without public metrics, Paranoyar, an informed consent layer for AI coding agents, and Verity, a local-first legal document analyzer.
He writes about product engineering, AI agent safety, developer portfolios, and building on the modern web.
He is available for selected projects and collaborations.

250-word bio:

Shreyansh Singh, also known as Sherucon, is a product engineer based in Faridabad, India.
He works at the intersection of product, design, and engineering.
His focus is taking an idea from the first "what if" to a product people can actually use.

His work includes Toll, a calm portfolio and professional network for builders, writers, and creators, with no public metrics and no algorithmic feed.
He also built Paranoyar, an informed consent interceptor that shows the risks of an AI coding agent's proposed command before it runs.
Other projects include Verity, a local-first legal document analyzer with cited answers, Zoop, a random chat app, and BrewLSD, a terminal UI for inspecting Homebrew packages.

He writes about product engineering, AI coding agent safety, developer portfolios, and building on the modern web.
His approach is practical: understand the problem, ship a small version, measure what happens, and improve it.

He is based in Faridabad, Haryana, India, and works with teams and founders worldwide.
He is available for selected projects, collaborations, and conversations.

### 18.6 Sources and method

- Live site fetch: https://www.sherucon.me
- Source code review: local Next.js repository
- Performance data: PERFORMANCE_AUDIT.md
- Keyword discovery: Google Autocomplete
- SERP review: Google, Bing, DuckDuckGo
- Domain age: WHOIS
- Project context: live project pages and GitHub READMEs

### 18.7 One-page action summary

If only five things can be done this month:

1. Fix the host, canonical, sitemap, and Search Console property.
2. Turn the five project cards into real text case studies.
3. Rewrite the titles and descriptions around real queries.
4. Add a /hire page and a press page.
5. Make every profile point to the site with the same name, role, and headshot.

If only one thing can be done:

Turn the work into readable case studies.
That single change gives Google something to rank, gives visitors a reason to stay, and gives other people something to link to.

### 18.8 Autocomplete evidence

These variants were returned by Google Autocomplete during the research.
They are useful as keyword ideas and as evidence of real search demand.

`shreyansh singh`:

- shreyansh singh in hindi
- shreyansh singh parihar
- shreyansh singh linkedin
- shreyansh singhvi
- shreyansh singh digital heroes
- shreyansh singh ey
- shreyansh singh iitk
- shreyansh singh polygon

`software engineer portfolio`:

- software engineer portfolio website
- software engineer portfolio examples
- software engineer portfolio website examples
- software engineer portfolio sites
- software engineer portfolio ideas
- software engineer portfolio github
- software engineer portfolio website template
- software engineer portfolio templates
- software engineer portfolio 2026

`developer portfolio`:

- developer portfolios
- developer portfolio websites
- developer portfolio examples
- developer portfolios github
- developer portfolio sites
- developer portfolio website examples
- developer portfolio template
- developer portfolio website inspiration
- developer portfolio ideas
- developer portfolio website templates

`product engineer`:

- product engineer salary
- product engineer jobs
- product engineering fuel pump
- product engineer vs software engineer
- product engineer roles
- product engineering intern
- product engineer meaning
- product engineer jobs near me
- product engineer job description

`product engineer portfolio`:

- product engineer portfolio examples
- product design engineer portfolio
- product design engineer portfolio examples
- product development engineer portfolio
- ai product engineer portfolio

`ai coding agent`:

- ai coding agents free
- ai coding agents ranked
- ai coding agent benchmarks
- ai coding agents comparison
- ai coding agent leaderboard
- ai coding agent harness token variation
- ai coding agents list
- ai coding agent skills
- ai coding agent free trial

`coding agent`:

- coding agents
- coding agent benchmarks
- coding agent harness
- coding agents ranked
- coding agents comparison
- coding agents ai
- coding agents leaderboard
- coding agent pi
- coding agent free
- coding agent index

`portfolio builder`:

- portfolio builder free
- portfolio builder website
- portfolio builder schwab
- portfolio builder fidelity
- portfolio builder app
- portfolio builder tool
- portfolio builder etf
- portfolio builder ai
- portfolio builder prompt

`portfolio website builder`:

- portfolio website builder free
- portfolio website builder reddit
- portfolio website builder ai
- portfolio website builder ai free
- portfolio website builder for designers
- portfolio website builder github
- portfolio website builder for artists
- portfolio website builder photography
- portfolio website builder online

`hire product engineer`:

- hire a product design engineer
- product engineer job description
- what does a product engineer do
- product engineer role description
- product engineer responsibilities

`freelance product engineer`:

- freelance product design engineer
- freelance engineer meaning
- what does a freelance engineer do
- freelance engineer salary

`web developer faridabad`:

- web developer faridabad
- website developer faridabad
- web design faridabad
- website designer faridabad
- web developer jobs in faridabad

`nextjs cloudflare workers`:

- next js 16 cloudflare workers
- deploy nextjs to cloudflare workers
- cloudflare workers nextjs saas template
- cloudflare workers nextjs github
- cloudflare workers nextjs pricing
- cloudflare workers nextjs ssr

`opennext cloudflare`:

- opennext cloudflare workers
- github opennext cloudflare
- opennext cloudflare pages
- opennext cloudflare adapter
- opennext cloudflare deploy
- opennext cloudflare middleware
- opennext cloudflare env

`claude code hooks`:

- claude code hooks documentation
- claude code hooks examples
- claude code hooks reference
- claude code hooks vs skills
- claude code hooks docs
- claude code hooks github
- claude code hooks list

`ai agent safety`:

- ai agent safety and security considerations
- ai agent safety benchmark
- ai agent safety is a reinforcement learning problem
- ai agent safety paper
- ai agent safety survey
- ai agent safe
- google ai agent safety framework

`mcp server security`:

- mcp server security best practices
- mcp server security risks
- mcp server security issues
- mcp server security testing
- mcp server security scanner
- mcp server security scanning
- mcp server security controls
