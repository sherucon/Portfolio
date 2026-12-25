# Website Performance Audit

**Site:** Shreyansh Singh portfolio (`sherucon.me`)
**Repository:** `/Users/sher/Development/Portfolio/Portfolio`
**Audit date:** 11 November 2026
**Type:** Investigation only. No source files, configs, dependencies, or deployments were changed.
**Primary baseline:** Local production build of the current repository (`next build` + `next start -p 3100`).
**Secondary baseline:** The live site at `https://www.sherucon.me`, whose home route is stale.

> The live home page is 11,289 bytes of HTML and does not contain the current single-page Home/Work/About layout.
> The live `/work` (466,578 bytes) and `/about` (45,239 bytes) are close to the local build (467,647 and 46,194 bytes), but the home route is not.
> Auditing the live home would describe an old page, not the code in this repository.

## 1. Executive summary

The current code is visually rich but pays for it in bytes and continuous main-thread work.

The home page builds to 510.6KB of HTML, 91% of which is inline SVG.
It ships 621KB of First Load JavaScript and transfers 2.46MB across 52 requests on a cold desktop load.
On an emulated mobile device (390x844, 4x CPU, Slow 4G), the `DOMContentLoaded` event lands at 5.62s and the page performs 4.73s of main-thread work before that point.

LCP is not the main problem.
The LCP element is hero text and lands at 1.38s in the mobile emulation, inside the "good" threshold.
The problem is what happens after the hero appears: 621KB of JavaScript, a 423KB font payload, 685KB of below-the-fold images, and 0.67s of main-thread work per 6 idle seconds caused by two always-on animations.

Six changes account for most of the available gain:
1. Defer the 3D scene until it is visible: -522KB initial, -0.4 to -0.6s per 6 idle seconds.
2. Facade the Apple Music iframe: -314KB and 11 requests.
3. Stop shipping the work-card SVG twice and remove unnecessary client components: -116KB compressed HTML + 110 to 130KB JS.
4. Subset the fonts: 423KB to roughly 60 to 100KB.
5. Lazy-load the gallery: -452KB initial.
6. Animate `transform` instead of `top` and pause offscreen: -361 layouts per 6 seconds.

Projected result with all recommendations: 0.6 to 0.9MB initial transfer, 105 to 150KB First Load JS, and 0.05 to 0.15s of main-thread work per 6 idle seconds.
These are lab estimates, not guarantees.
The assumptions and overlap accounting are in sections 5 and 6.

### Quick wins (highest impact per hour)

| # | Change | Effort | Initial bytes saved | Runtime saved | Confidence |
|---|---|---|---|---|---|
| 1 | Facade Apple Music | 1-2h | 314KB, 11 requests | Removes load-event blocker | High |
| 2 | Defer 3D until visible | 2-4h | 522KB | 0.4-0.6s/6s | High |
| 3 | Fix `top` animation | 1-2h | 0 | 361 layouts/6s, ~0.5s/6s | High |
| 4 | Drop the 700 font face | 1h | 137KB | Faster font load | High |
| 5 | Lazy-load gallery | 1h | 452KB | Less decode/memory | High |
| 6 | Static cards as server components | 2-4h | 110-130KB JS | Less hydration | High |
| 7 | R2 cache headers + CORS | 1h | 0 first visit, 0.6MB+ repeat | Fewer origin fetches | High |

### What is already good

- LCP is 1.38s in the mobile emulation and 156ms on local desktop; CLS is 0.0001 to 0.029 across routes.
- `_next/static` is served with a one-year immutable cache via `public/_headers`.
- HTML and JS are compressed (170KB gzip / 124KB brotli for the 510KB home HTML; JS chunks arrive brotli-compressed).
- The page is statically prerendered (build output marks `/`, `/work`, `/about` as static).
- The custom cursor is disabled on coarse pointers (`src/app/components/cursor.tsx` checks `(pointer: coarse)`).
- The new single-page layout has lower idle CPU at the top than the old live home (0.667s vs 1.808s per 6s), because the 3D is below the fold instead of full-screen.
- There is no evidence of a memory leak in the 6-second idle window; the JS heap is stable at 14.3MB desktop and 15.5MB mobile.

## 2. Baseline

### 2.1 Build output

`npm run build` on the current repository:

| Route | Page size | First Load JS | Revalidate | Rendering |
|---|---:|---:|---:|---|
| `/` | 2.16KB | 621KB | 5m | Static |
| `/work` | 183B | 263KB | - | Static |
| `/about` | 203B | 458KB | 5m | Static |
| `/contact` | 128B | 103KB | - | Static |
| Shared JS | - | 103KB | - | - |

The 621KB home bundle is the sum of:
- 103KB shared React/Next runtime.
- About 350KB of three.js, R3F, drei, postprocessing, and the GLB loader.
- 161KB of work-card client code (chunk `836-5c0042df31789951.js`).
- About 2KB of home-specific code.

`/work` is 263KB because it includes the work cards and shared runtime but not the 3D stack.
`/about` is 458KB because it includes the 3D stack and the gallery but not the work cards.

### 2.2 Initial network, home page

Cold load, desktop, local production build, fresh browser profile per run:

| Resource type | Requests | Transfer | Notes |
|---|---:|---:|---|
| Document (HTML) | 2 | 173,027 | Home 170,643 + Apple Music embed 2,384 |
| Script | 23 | 942,994 | Local 629,135 + Apple Music 313,859 |
| Image | 17 | 684,716 | Gallery 451,537 + work cards 224,386 + icons |
| Font | 4 | 423,307 | 3 SF Pro OTF + 1 Cactus subset |
| Stylesheet | 3 | 45,320 | Tailwind + Cactus font CSS |
| Fetch | 2 | 173,101 | `losill.glb` 172,643 + 458 |
| Other | 1 | 15,737 | - |
| **Total** | **52** | **2,458,202** | - |

By host:

| Host | Requests | Transfer |
|---|---:|---:|
| `localhost:3100` | 24 | 883,633 |
| `portfolio.sherucon.me` | 17 | 1,260,749 |
| `js-cdn.music.apple.com` | 4 | 187,069 |
| `embed.music.apple.com` | 6 | 126,293 |
| `amp-api.music.apple.com` | 1 | 458 |

Largest individual resources:

| Resource | Type | Transfer |
|---|---:|---:|
| `nature2.jpg` | Image | 289,620 |
| `musickit.js` | Script | 173,566 |
| `losill.glb` | Fetch | 172,643 |
| Home HTML | Document | 170,643 |
| `nature1.jpg` | Image | 163,244 |
| `836-...js` (work cards) | Script | 161,323 |
| `SFPRODISPLAYMEDIUM.OTF` | Font | 141,870 |
| `SFPRODISPLAYBOLD.OTF` | Font | 139,087 |

### 2.3 Runtime baseline

Home page, desktop, local production build:

| Metric | Value |
|---|---:|
| FCP / LCP | 156ms / 156ms |
| DOMContentLoaded | 134ms |
| Load event | 1,057ms |
| Main-thread task time | 1.446s |
| Script time | 0.565s |
| JS heap after load | 14.3MB |
| DOM elements / total nodes | 593 / 908 |
| Layout objects | 659 |
| Event listeners | 370 |
| Idle 6s: rAF frames | 360 |
| Idle 6s: task time | 0.667s (11.1%) |
| Idle 6s: layouts / style recalcs | 361 / 361 |
| Scroll 4s: task time | 0.522s |
| Scroll 4s: layouts / style recalcs | 241 / 241 |

Home page, emulated mobile (390x844, DPR2 canvas, 4x CPU, Slow 4G, 150ms RTT, 1.6Mbps down):

| Metric | Value |
|---|---:|
| FCP / LCP | 1,376ms / 1,376ms |
| DOMContentLoaded | 5,620ms |
| Load event | Not fired after 10s |
| Main-thread task time | 4.731s |
| Script time | 3.548s |
| Total blocking time (from long tasks) | ~170ms |
| JS heap after load | 15.5MB |
| Idle 6s: task time | 0.956s (15.9%) |
| Idle 6s: layouts / style recalcs | 313 / 349 |
| Scroll 4s: task time | 0.474s |
| Scroll 4s: layouts / style recalcs | 241 / 241 |

Long tasks on mobile: 146ms at 1.2s, 50ms at 5.1s, 63ms at 5.5s, 111ms at 9.4s.
The 111ms task occurs after the 10s load window and is likely the 3D/Apple Music work continuing.

### 2.4 Per-route comparison

| Route | Local HTML | Local First Load JS | Live HTML | Live total transfer | Live TTFB | Live LCP |
|---|---:|---:|---:|---:|---:|---:|
| `/` | 510,608 | 621KB | 11,289 | 825,384 | 255ms | 484ms |
| `/work` | 467,647 | 263KB | 466,578 | 1,474,109 | 258ms | 652ms |
| `/about` | 46,194 | 458KB | 45,239 | 2,033,392 | 512ms | 1,184ms |

The live home is stale and must not be used as the code baseline.
The live `/work` and `/about` numbers are useful as a real-network sanity check: `/work` transfers 1.47MB with 404KB of fonts and 651KB of scripts; `/about` transfers 2.03MB with 966KB of scripts, 453KB of images, and 403KB of fonts.

### 2.5 Measurement caveats

- Headless Chrome uses SwiftShader for WebGL, so GPU timings are not representative of real hardware.
  CPU task time, layout counts, byte counts, and network request counts remain valid.
- The R2 bucket allows only `https://www.sherucon.me` in `Access-Control-Allow-Origin`.
  Local measurements used `--disable-web-security --disable-site-isolation-trials` so the GLB and fonts could load.
  This suppresses CORS failures; it does not change payload sizes.
- The local server's TTFB (12 to 28ms) is not comparable to the live edge TTFB (255 to 512ms).
- "Idle 6s" means the page is fully loaded, the tab is in the foreground, and no scroll, click, key, or resize input occurs for 6,000ms.
  It is a sampling window for always-on work, not a six-second product cycle, timer, or animation.
  The percentages are task time divided by 6,000ms, so 0.667s is 11.1% of the window.
  Background tabs throttle `requestAnimationFrame`, so this figure does not describe a hidden tab.
- One run per configuration; variance was not characterized.
  Byte counts and code-level facts are exact; timing numbers are directional.
- Network capture was enabled on the desktop runs but not on the mobile run.
  The mobile request set is the same as desktop because there are no responsive image variants.
- No Lighthouse score, no CrUX field data, and no real-device run were available in this environment.
  Section 7 lists the follow-up tests.

## 3. Findings

The findings are ordered by impact, not by category.
This index maps the categories requested in the brief to the finding IDs.

| Category | Findings |
|---|---|
| JavaScript, bundling, and hydration | F-01, F-03, F-07, F-13, F-15 |
| Rendering strategy and critical path | F-08, F-10, F-11 |
| Images, video, SVG, and media | F-02, F-05, F-12 |
| Fonts and typography | F-04, F-14 |
| CSS size, unused styles, and visual effects | F-07, F-14, F-15 |
| Animations, scroll handlers, and GPU usage | F-01, F-06, F-07, F-15 |
| Network, caching, compression, and CDN | F-09, F-11, F-13 |
| API latency, server response, and data fetching | F-10 |
| Third-party scripts and integrations | F-02, F-13 |
| Mobile-specific issues | F-01, F-05, F-07, F-16 |
| Memory usage and leaks | F-16 |

### F-01: The 3D scene loads and renders before it is visible

**Severity:** Critical
**Effort:** Low to medium
**Confidence:** High

**Problem:**
The R3F canvas is mounted in the About section, which is below the fold on every route.
Its JavaScript (about 350KB transfer) and its 172KB GLB are fetched during the initial load, and the canvas renders at 60fps even when it is offscreen.

**Location:**
`src/app/components/losilluminados.tsx` lines 4-8 (imports), 112-116 (`useFrame` rotation), 145-153 (`EffectComposer` + `Bloom`), 161-172 (`Canvas`).
`src/app/components/about.tsx` lines 187-189 (the canvas is inside the below-fold right panel).
`src/app/page.tsx` lines 7-17 (all sections render on the home route).

**Evidence:**
- Build output: home First Load JS 621KB, `/about` 458KB, shared 103KB.
- The three.js stack is six chunks totaling 350,346 bytes of transfer: `bd904...` 100,878; `b536...` 87,282; `b79b...` 46,494; `f621...` 67,050; `652...` 29,516; `a3cd...` 19,126.
- `losill.glb` is 171,980 bytes and is requested as a `Fetch` during the initial load.
- At the top of the page, `/about` spends 0.471s of main-thread time per 6 idle seconds with 0 layouts.
  That isolates the 3D as the cause (no layout-producing animation is running on `/about`).
- The mobile canvas backing store is 700x700 for a 350x350 CSS card (DPR2).

**Recommended fix:**
- Wrap the canvas in a client component that mounts it only when the card is near the viewport (`IntersectionObserver` with a 200 to 400px root margin).
- Set `frameloop` to `"never"` or unmount the canvas when it leaves the viewport, and resume when it returns.
- Keep a lightweight static poster or gradient placeholder in the card until the scene mounts.
- If the scene must remain mounted, pause `useFrame` when `document.hidden` or when the card is offscreen.

**Expected improvement:**
- 522KB removed from the initial load (350KB JS + 172KB GLB).
- About 0.4 to 0.6s of main-thread work removed per 6 idle seconds at the top of `/` and `/about`.
- The 3D still loads when the user reaches the About section, so the full-page cost is unchanged, but the initial viewport no longer pays for it.

**Overlap:**
This removes the same 350KB JS counted in F-07's GPU-cost discussion.
Do not count the 350KB twice.

---

### F-02: The Apple Music iframe loads eagerly and blocks the load event

**Severity:** Critical
**Effort:** Low
**Confidence:** High

**Problem:**
The 450px-tall Apple Music iframe is embedded below the fold and loads its full third-party stack on every page view.
It adds 314KB across 11 requests and prevents `window.load` from firing on the mobile profile.

**Location:**
`src/app/components/about.tsx` lines 200-206 (iframe).
`src/app/components/about.tsx` lines 16-21 (preconnect to `embed.music.apple.com`).

**Evidence:**
- Apple Music traffic: 126,293 bytes from `embed.music.apple.com` (6 requests), 187,069 bytes from `js-cdn.music.apple.com` (4 requests), 458 bytes from `amp-api.music.apple.com` (1 request). Total 313,820 bytes, 11 requests.
- On mobile Slow 4G with 4x CPU, `performance.getEntriesByType("navigation")[0].loadEventEnd` was still 0 after 10s.
- The embed's `musickit.js` alone is 173,566 bytes.
- The iframe is below the fold in both the home page and `/about`.

**Recommended fix:**
- Replace the iframe with a facade: a static album cover, playlist title, and "Play on Apple Music" button.
- Load the real iframe on click, or when it is within 200px of the viewport, whichever comes first.
- Remove the `preconnect` to `embed.music.apple.com` when the facade is shown, or keep it only after the user interacts.
- If the embed must stay, add `loading="lazy"` to the iframe (it is a native lazy-loading candidate) and keep it out of the initial viewport.

**Expected improvement:**
- 314KB and 11 requests removed from the initial load.
- The mobile `load` event should fire once the third-party iframe is no longer part of the initial document.
- Lower third-party CPU and network contention; the embed also produced an "Invalid response" console error in the headless runs.

**Overlap:**
None with the other findings.
This is the second-largest single initial-load saving after the 3D scene.

---

### F-03: The work-card SVG is shipped twice, and static cards are client components

**Severity:** Critical
**Effort:** Low to medium
**Confidence:** High

**Problem:**
The five work cards are large inline SVGs.
The card markup appears in the server-rendered HTML as 464KB of SVG, and a compiled copy appears in the 462KB client JavaScript chunk that hydrates it.
Three of the five cards are static in behavior, but all five are marked `"use client"`, so their markup is duplicated into the client bundle for no runtime benefit.

**Location:**
`src/app/components/work.tsx` lines 7-12 (imports all five cards), lines 41-67 (renders the grid).
`src/app/components/zoop-card.tsx` line 1 (`"use client"`), line 41 (`onClick` opens a URL).
`src/app/components/paranoyar-card.tsx` line 1 (`"use client"`), line 41 (`onClick` opens a URL).
`src/app/components/brewlsd-card.tsx` line 1 (`"use client"`), line 39 (`onClick` opens a URL).
`src/app/components/verity-card.tsx` line 1 and `src/app/components/potenad-card.tsx` line 1 (these need client behavior).

**Evidence:**
- Home HTML: 510,608 bytes, of which 464,832 bytes (91%) are SVG across 21 `<svg>` elements.
- With all SVGs stripped, the same HTML compresses to 8,274 bytes brotli / 9,888 bytes gzip.
  The SVG accounts for 115,980 bytes brotli / 159,884 bytes gzip of the HTML transfer.
- The work-card chunk `836-5c0042df31789951.js` is 462,260 bytes raw, 117,057 bytes brotli, and 161,323 bytes of measured transfer.
  It contains `zoop`, `paranoyar`, `brewlsd`, `verity`, `potenad`, and the seven `image*_2011_5` references.
- `/work` has the same pattern: 467,647 bytes of HTML with 453,536 bytes of SVG, plus the 161KB client chunk.
- The hover effects on the cards are CSS-only (`group-hover/card`, `group-hover/button`), so they do not require JavaScript.
  The only JavaScript behavior is `onClick={() => window.open(...)}`.

**Recommended fix:**
- Remove `"use client"` from `zoop-card.tsx`, `paranoyar-card.tsx`, and `brewlsd-card.tsx`.
- Replace the `<g onClick={...}>` wrappers with SVG `<a href="..." target="_blank" rel="noreferrer">` elements.
  SVG links work in server components and preserve keyboard and middle-click behavior.
- Keep `verity-card` and `potenad-card` as client components because they contain the typing animation and the message morph.
- As a second step, move the static card SVG out of the HTML into cached `.svg` files or pre-rendered AVIF/WebP images rendered as `<img loading="lazy">` with a link overlay.
  This removes the 116KB compressed HTML and allows the 224KB of card images to load only when the Work section is near the viewport.
- If the rich hover behavior must stay, use `<object type="image/svg+xml" data="...">` instead of `<img>` and lazy-mount the objects.

**Expected improvement:**
- Removing the client boundary from the three static cards should shrink the 161KB client chunk to roughly 30 to 50KB, saving about 110 to 130KB of initial JS.
- Externalizing the SVG removes 116KB brotli (160KB gzip) from the HTML.
- Lazy-loading the card images removes 224KB from the initial load.
- The total work-card cost drops from about 501KB (116KB HTML + 161KB JS + 224KB images) to about 0KB initial, with the content loading when the Work section approaches the viewport.

**Overlap:**
The HTML saving and the JS saving are independent resources.
The card images are counted in F-12.
Do not add 116KB + 161KB + 224KB as if they were one resource; they are three.

---

### F-04: Fonts ship 423KB, and a 137KB bold face is used for three text runs

**Severity:** High
**Effort:** Low to medium
**Confidence:** High

**Problem:**
Three SF Pro Display OTF files (regular, medium, bold) are loaded from R2 as OpenType files.
They total 969,184 bytes raw and 404,825 bytes over the wire.
A seventh-weight face is downloaded only because three elements use Tailwind's `font-semibold` (600), and the available faces are 400, 500, and 700.

**Location:**
`src/app/globals.css` lines 29-78 (three `@font-face` rules), line 110 (`body { font-family: "SF Pro Display", Helvetica; }`), lines 59-63 (`.graphik-semibold` maps 600 to 500).
`src/app/components/medium-rss.tsx` line 123 (`font-semibold`).
`src/app/components/gh-streak-widget.tsx` line 100 (`font-semibold`).
`src/app/components/potenad-card.tsx` line 128 (`font-semibold`).

**Evidence:**
- Raw sizes: regular 298,944; medium 335,512; bold 334,728. Total 969,184.
- Measured transfer: regular 125,891; medium 141,701; bold 137,233. Total 404,825.
- The fourth font request is the Cactus latin subset at about 18KB, bringing the font total to 423,307.
- `font-semibold` requests weight 600. With 400, 500, and 700 faces available, CSS font matching selects 700.
  No `font-bold` class and no `.graphik-bold` usage were found in `src`.
  The 700 face is therefore downloaded for the three `font-semibold` runs.
- `font-display: swap` is set on all three faces, so text is visible immediately but re-renders when the fonts arrive.

**Recommended fix:**
- Immediate: change the three `font-semibold` usages to `font-medium` (500), or add a real 600 subset.
  If the design can accept 500, the 137KB bold file disappears.
- Convert the remaining faces to WOFF2 and subset them to Latin.
  A Latin WOFF2 subset of SF Pro Display is typically 20 to 35KB per weight.
- Preload the regular face (the one used by the hero and body) with `<link rel="preload" as="font" type="font/woff2" crossorigin>`.
- Alternatively, use the platform system font stack (`-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`) and remove the 423KB entirely.
  SF Pro is the system font on Apple devices, so the design stays close on the majority of the target audience.
- If the fonts stay on R2, serve them with a one-year immutable cache and a CORS policy that includes preview and local origins.

**Expected improvement:**
- Dropping the 700 face: 137KB.
- Full subset + WOFF2: 423KB to roughly 60 to 100KB, saving 320 to 360KB.
- Preloading regular removes one discovery round trip and reduces the FOUT window; CLS is already low (0.0001 desktop, 0.002 mobile), so the visible benefit is mostly faster text rendering, not layout stability.

**Overlap:**
The 137KB bold saving overlaps with the 320 to 360KB full-subset saving.
Use the larger number, not the sum.

---

### F-05: The gallery downloads 452KB of below-the-fold images, and the full set is 2.37MB

**Severity:** High
**Effort:** Low to medium
**Confidence:** High

**Problem:**
The gallery is below the fold but loads two 600x600 JPEGs immediately: `nature1.jpg` (163KB) and `nature2.jpg` (289KB).
The images are not lazy-loaded, have no `srcset` or `sizes`, and are served as baseline JPEGs at a fixed 600x600.
The full 17-image set is 2.37MB.

**Location:**
`src/app/components/gallery.tsx` lines 70-76 (the `useEffect` preloads the next image as soon as the component mounts).
`src/app/components/gallery.tsx` lines 141-167 (two `<img>` elements with no `loading`, `decoding`, or `srcset`).
`src/app/components/about.tsx` line 183 (Gallery is rendered in the below-fold right panel).

**Evidence:**
- Initial gallery transfer: `nature1.jpg` 162,581 + `nature2.jpg` 288,956 = 451,537 bytes.
- The initial HTML contains a `<link rel="preload" as="image" href=".../nature-comp/nature1.jpg">` in the head.
- The `useEffect` creates `new Image()` for the next index, which is `nature2.jpg`, immediately on mount.
- The gallery is inside the About section, which is below the fold on both `/` and `/about`.
- Full gallery sizes: nature 939,694 bytes (5 images), mountain 629,390 (6), animals 804,528 (6). Total 2,373,612 bytes.
- The images are 600x600. On mobile the card is 350x350 CSS at DPR3, so the ideal source is about 1050x1050; the 600px image is both under-resolution and over-weight for the displayed size.

**Recommended fix:**
- Stop preloading `nature2.jpg` until the gallery is near the viewport or the user interacts.
- Add `loading="lazy"`, `decoding="async"`, and explicit `width`/`height` to both slots.
  Keep the first visible image eager only if the gallery is above the fold; it is not.
- Replace the fixed JPEG URLs with `next/image` (the Cloudflare `images` binding is already configured in `wrangler.jsonc`) or a manual `srcset` with 350/700/1050/1400 widths.
- Serve AVIF with a WebP fallback.
  At 600x600, a quality-60 AVIF is typically 25 to 50KB versus 163 to 289KB for these JPEGs.
- Consider preloading only the first image when the gallery enters the viewport, not on mount.

**Expected improvement:**
- 452KB removed from the initial load.
- Full gallery: 2.37MB to roughly 0.7 to 1.0MB with AVIF/WebP and responsive sizes, a 58 to 70% reduction.
- The initial gallery image, when it does load, drops from 289KB to roughly 30 to 60KB.

**Overlap:**
Lazy loading and image re-encoding are separate.
Lazy loading saves initial bytes; re-encoding saves full-page bytes and decode time.
Do not add the 452KB lazy saving to the 1.4 to 1.7MB re-encoding saving for the same images.

---

### F-06: `PotenadAnim` animates `top` and re-renders React at 60fps forever

**Severity:** Critical
**Effort:** Low
**Confidence:** High

**Problem:**
The Potenad card animation updates React state every animation frame and animates the CSS `top` property.
Animating `top` triggers layout on every frame.
The loop runs even when the card is far below the fold.

**Location:**
`src/app/components/potenad-anim.tsx` lines 60-90 (the rAF `tick` calls `setRawT(currentT)` every frame).
`src/app/components/potenad-anim.tsx` line 266 (`top: finalY` in the animated bubble style).
`src/app/components/potenad-anim.tsx` line 276 (`willChange: "transform, filter, top"`).
`src/app/components/potenad-card.tsx` line 1 (client component).

**Evidence:**
- Home idle 6s at the top: 361 layouts and 361 style recalcs, 0.667s task time (11.1% of the window).
- `/work` idle 6s: 361 layouts and 361 style recalcs, 0.688s task time (11.5%).
  `/work` has no 3D canvas, so the layouts are isolated to this animation.
- `/about` idle 6s: 0 layouts and 0 style recalcs, 0.471s task time.
  That isolates the 3D as the script-only cost and confirms that the layouts come from PotenadAnim.
- Scroll 4s on home: 241 layouts. The animation continues during scroll and competes with scroll handling.
- Mobile 4x CPU idle 6s: 0.956s task time (15.9%), 313 layouts.

**Recommended fix:**
- Animate `transform: translateY(...)` instead of `top`.
  Add `transform: translateZ(0)` or keep `will-change: transform` to keep the layer on the compositor.
- Keep the animation values in refs and write them directly to `element.style` inside the rAF loop; do not call `setState` on every frame.
  React state should change only at stage boundaries.
- Pause the loop when the card is offscreen (`IntersectionObserver`) or when `document.hidden`.
- Avoid animating `filter: blur()` on the 778x151 bubble during transitions; use a pre-blurred layer or crossfade between two layers.
- Respect `prefers-reduced-motion`: render the final state without the loop.

**Expected improvement:**
- 361 layouts per 6 seconds to 0 to 10.
- `/work` idle task time from 0.688s to roughly 0.03 to 0.08s per 6s.
- Home idle task time from 0.667s to roughly 0.3 to 0.4s per 6s before the 3D is paused, and 0.05 to 0.15s after F-01.
- Lower INP risk during scroll and taps.

**Overlap:**
This is the layout half of the idle-cost problem.
F-01 is the script half.
Fixing both is required to reach the 0.05 to 0.15s target.

---

### F-07: The 3D renderer uses expensive settings that are hard to justify for a decorative card

**Severity:** High
**Effort:** Medium
**Confidence:** Medium

**Problem:**
The scene uses a physical glass material with transmission, a Bloom pass with mipmap blur, 8x multisampling from the default `EffectComposer`, antialiasing, and a DPR2 backing store on mobile.
Each frame does multiple render passes for a small decorative object.

**Location:**
`src/app/components/losilluminados.tsx` lines 10-30 (glass material: `transmission: 1.3`, `roughness: 0.12`, `clearcoat: 1`, `thickness: 2.5`).
`src/app/components/losilluminados.tsx` lines 145-153 (`EffectComposer` with `Bloom` and `mipmapBlur`; no `multisampling` prop).
`src/app/components/losilluminados.tsx` lines 161-172 (`Canvas` with `gl.antialias: true`; no `dpr` prop).

**Evidence:**
- `@react-three/postprocessing` defaults `multisampling` to 8 (`node_modules/@react-three/postprocessing/dist/index.js`: `multisampling:_=8`).
- The mobile canvas is 700x700 for a 350x350 CSS card (DPR2).
- The material's `transmission` requires an additional render target/pass, and `Bloom` with `mipmapBlur` adds downsample and blur passes.
- The scene rotates continuously via `useFrame`, so these passes run 60 times per second while the card is visible.
- The headless SwiftShader run cannot give a representative GPU frame time, so the exact millisecond cost is not claimed.

**Recommended fix:**
- Set `multisampling={0}` on `EffectComposer` (or 2 if edges are unacceptable).
- Disable `Bloom` on mobile and on `prefers-reduced-motion`; keep it on desktop if the visual matters.
- Replace the transmission material with a simpler `MeshPhysicalMaterial` without `transmission` (use a pre-rendered glass-like texture or environment map), or reduce `thickness`/`clearcoat`.
- Cap the canvas `dpr` to `[1, 1.5]` and drop `antialias` when the DPR is above 1.5.
- Pause `useFrame` when the card is not visible (F-01) and when `document.hidden`.
- Compress the GLB with Draco or Meshopt if the model's geometry becomes the bottleneck; at 172KB it is not the first priority.

**Expected improvement:**
- 30 to 60% less GPU work per visible frame, based on removing the 8x multisample buffer and the Bloom passes.
- Lower battery drain and less thermal throttling on mobile.
- No LCP change, because the 3D is below the fold.

**Overlap:**
This is the "when visible" half of F-01.
F-01 removes the offscreen cost; F-07 reduces the onscreen cost.

---

### F-08: The home HTML is 510KB because every below-fold section is inlined

**Severity:** High
**Effort:** Medium
**Confidence:** High

**Problem:**
The single-page layout server-renders the Home, Work, and About sections in one response.
All five work cards and their nested SVG images are in the HTML, plus the full About content and the gallery markup.
The browser parses and creates layout objects for content the user cannot see.

**Location:**
`src/app/page.tsx` lines 7-17 (all three sections in one `<main>`).
`src/app/components/work.tsx` lines 41-67 (five card grid).
`src/app/components/about.tsx` lines 183-206 (gallery, 3D, GitHub, Medium, Apple Music).

**Evidence:**
- Home HTML: 510,608 bytes; SVG: 464,832 bytes (91%); stripped HTML: 8,274 bytes brotli / 9,888 bytes gzip.
- After load: 593 elements, 908 total DOM nodes, 659 layout objects.
- `/work` HTML: 467,647 bytes; SVG: 453,536 bytes; stripped: 3,126 bytes brotli.
- The home page has 21 `<svg>` elements; `/work` has 7.

**Recommended fix:**
- Short term: apply `content-visibility: auto` and `contain-intrinsic-size` to the `#work` and `#about` sections.
  This skips layout and paint for offscreen content without changing the HTML bytes.
- Medium term: move the work-card SVG to external `.svg` assets or pre-rendered images and render them with `<img loading="lazy">` (F-03).
- For the About section, mount the gallery, 3D, GitHub widget, Medium widget, and Apple Music only when the section is near the viewport.
  These are already client components or can be wrapped in a small visibility helper.
- Keep a text-only fallback for SEO and no-JS users if the Work section becomes client-rendered.

**Expected improvement:**
- `content-visibility` alone: 100 to 300ms less initial layout/paint on mobile, based on skipping 464KB of SVG and hundreds of layout objects.
  This is an estimate; measure with the same layout-count harness.
- Externalizing the SVG: 116KB brotli / 160KB gzip off the HTML (F-03).
- Deferring the About widgets: 452KB of gallery images, 314KB of Apple Music, and the 3D assets off the initial load (F-01, F-02, F-05).

**Overlap:**
The byte savings are already counted in F-01, F-02, F-03, and F-05.
This finding's unique contribution is the render/layout saving and the architectural recommendation.

---

### F-09: R2 assets have a 4-hour cache and the GLB is not cached at the edge

**Severity:** High
**Effort:** Low
**Confidence:** High

**Problem:**
The R2 custom domain serves fonts and images with `cache-control: max-age=14400` (4 hours), and `losill.glb` has no `cache-control` header at all.
Cloudflare reports `cf-cache-status: DYNAMIC` for the GLB, so it is not served from the edge cache on repeat requests.
The fonts are cached but revalidated after 4 hours.
The CORS policy allows only `https://www.sherucon.me`, so previews and local builds cannot load the fonts or the GLB.

**Location:**
R2 object metadata and the custom domain configuration for `portfolio.sherucon.me`.
`src/app/globals.css` lines 29-78 (font URLs).
`src/app/components/losilluminados.tsx` line 12 (`MODEL_URL`).
`src/app/components/gallery.tsx` lines 37-40 (`BASE_URL`).

**Evidence:**
- `SFPRODISPLAYREGULAR.OTF`: `cache-control: max-age=14400`, `cf-cache-status: REVALIDATED`.
- `SFPRODISPLAYMEDIUM.OTF` and `SFPRODISPLAYBOLD.OTF`: same.
- `losill.glb`: no `cache-control` header, `cf-cache-status: DYNAMIC`, `content-length: 171980`.
- `nature-comp/nature1.jpg`: `cache-control: max-age=14400`, `cf-cache-status: MISS` on first request.
- `work-cards/brewlsd/demo.webp`: `cache-control: max-age=14400`.
- All of the above return `access-control-allow-origin: https://www.sherucon.me` and nothing else.
- Local headless runs failed to load the GLB until `--disable-web-security` was added.
  Font fetches also require CORS, so the origin-locked header would block the fonts on any non-production origin.

**Recommended fix:**
- Set `Cache-Control: public, max-age=31536000, immutable` on versioned assets.
  If the filenames cannot change, use `max-age=2592000` (30 days) and a cache-busting query or hash when the asset changes.
- Set `Cache-Control` on the GLB explicitly; it currently has none.
- Add a Cloudflare Cache Rule or Transform Rule for `portfolio.sherucon.me/*` to set Edge Cache TTL and Browser Cache TTL, and to enable Tiered Cache if the audience is global.
- Replace the origin-locked CORS with an allowlist that includes production, preview deployments, and `http://localhost:3000` (or `*` for public, non-credentialed assets).
- Add `Vary: Origin` if the CORS response is dynamic.

**Expected improvement:**
- Repeat visits after the 4-hour TTL avoid revalidating 423KB of fonts and 172KB of GLB, plus the gallery and card images.
- The GLB stops hitting the R2 origin on every view; on a cold edge cache, the first request still pays the origin latency.
- Previews and local development render with the intended fonts and 3D instead of falling back or throwing CORS errors.
- Exact latency savings depend on the user's distance from the R2 origin and the edge cache hit rate; no field data is available.

**Overlap:**
This is a repeat-visit and robustness win, not an initial-byte win.
Do not add it to the first-visit totals.

---

### F-10: The home page revalidates every 5 minutes because of the GitHub fetch

**Severity:** Medium
**Effort:** Low
**Confidence:** High

**Problem:**
The GitHub streak fetch uses `next: { revalidate: 300 }`.
Because it is part of the home route, the entire 510KB page is regenerated at least every 5 minutes.
The Medium fetch uses 3600s.
For a portfolio, neither data source needs this freshness, and the regeneration cost is large because the page contains 464KB of SVG.

**Location:**
`src/app/components/gh-streak.tsx` line 102 (`next: { revalidate: 300 }`).
`src/app/components/medium-rss.tsx` line 28 (`next: { revalidate: 3600 }`).
Build output: `/` and `/about` revalidate every 5m.

**Evidence:**
- Build output: `/` and `/about` show `Revalidate 5m`; `/work` has no revalidate.
- The Medium feed response took 674ms and returned one item.
- The home page is statically prerendered but revalidated every 5 minutes, so the origin does the 510KB render repeatedly.
- On Cloudflare Workers/OpenNext, the ISR cache uses the R2 binding in `wrangler.jsonc`; a 510KB render on every revalidation is unnecessary CPU and cache churn.

**Recommended fix:**
- Increase the GitHub revalidate to 3600s or 21600s (1 to 6 hours).
- Increase the Medium revalidate to 21600s or 86400s (6 to 24 hours).
- If the page is deployed to Cloudflare, consider fetching these widgets client-side after the main content, or caching them in a separate route/worker so the home HTML stays static.
- Add `stale-while-revalidate` behavior so users always get the cached page while the refresh happens in the background.

**Expected improvement:**
- 12x to 288x fewer re-renders per day, depending on the chosen intervals.
- Lower origin CPU and fewer cache writes; no direct client-byte saving.
- TTFB may improve during revalidation windows, but the effect is host-dependent and not measured.

**Overlap:**
None with the client-byte findings.

---

### F-11: HTML is not edge-cached, and the hosting target is inconsistent

**Severity:** Medium
**Effort:** Low to medium
**Confidence:** Medium

**Problem:**
The live HTML is served with `cache-control: public, max-age=0, must-revalidate`.
`public/_headers` only configures `_next/static/*`; it does not set headers for the HTML or the R2 assets.
The repository is set up for Cloudflare (`wrangler.jsonc`, OpenNext scripts) but the live site is on Vercel (`server: Vercel`, `x-vercel-cache: HIT`).
The Vercel analytics scripts 404 under `next start` and would 404 on Cloudflare.

**Location:**
`public/_headers` lines 3-4 (only `/_next/static/*`).
`next.config.ts` lines 3-9 (no headers or images config).
`wrangler.jsonc` (Cloudflare bindings).
`src/app/layout.tsx` lines 3-5 and 47-48 (Vercel Analytics and Speed Insights).

**Evidence:**
- Live HTML response: `cache-control: public, max-age=0, must-revalidate`, `x-vercel-cache: HIT`, `age: 1747284` (about 20 days).
- `/_next/static/*` responses: `cache-control: public,max-age=31536000,immutable`, `x-vercel-cache: HIT`.
- `/_vercel/insights/script.js` and `/_vercel/speed-insights/script.js` return 404 under `next start`.
- Production TTFB: 255ms for `/`, 258ms for `/work`, 512ms for `/about`.
- Local TTFB: 12 to 28ms.

**Recommended fix:**
- Decide on one host.
  If Cloudflare: add a Cache Rule for HTML with `s-maxage=3600, stale-while-revalidate=86400`, keep the HTML cache keyed correctly, and replace the Vercel analytics with Cloudflare Web Analytics or remove it.
  If Vercel: keep the current setup and remove the unused Cloudflare scripts/bindings from the deploy path.
- Add `public/_headers` entries for the HTML routes and the R2 custom domain if the assets move under the Worker.
- Measure TTFB from multiple regions before and after; the 512ms `/about` TTFB is high for a cached HTML page.

**Expected improvement:**
- HTML edge hits avoid a full origin render and should reduce TTFB for repeat visitors.
  The exact gain is host- and region-dependent; do not assume the 512ms becomes 50ms.
- Removing the Vercel scripts on Cloudflare removes 17KB and two 404s.

**Overlap:**
The analytics byte saving overlaps with F-13.
The HTML caching is unique.

---

### F-12: Work-card images and the gallery are eagerly decoded below the fold

**Severity:** Medium
**Effort:** Low
**Confidence:** High

**Problem:**
The work-card SVGs reference 11 WebP images via `<image xlinkHref="...">`.
Those images are loaded when the SVG is rendered, even though the Work section is below the fold.
Combined with the gallery's two initial JPEGs, the initial load decodes about 676KB of below-the-fold images.

**Location:**
`src/app/components/zoop-card.tsx` (7 `xlinkHref` image references).
`src/app/components/paranoyar-card.tsx` (1 `claude.webp`).
`src/app/components/brewlsd-card.tsx` (2 WebP images).
`src/app/components/verity-card.tsx` (1 `doc1.webp`).

**Evidence:**
- Work-card image sizes: `demo.webp` 89,666; `holo.webp` 42,024; `doc1.webp` 45,002; `claude.webp` 15,772; seven zoop images 5,272 + 4,442 + 4,326 + 4,052 + 4,616 + 4,626 + 4,588.
  Total 224,386 bytes.
- Gallery initial images: 451,537 bytes.
- Combined initial below-fold image bytes: 675,923.
- The images are referenced inside inline SVG, so native `loading="lazy"` cannot be applied to them.

**Recommended fix:**
- Move the card images out of the inline SVG and into `<img>` elements with `loading="lazy"` and explicit dimensions, or into pre-rendered card images.
- If the SVG must stay inline, replace `<image xlinkHref>` with `<image href>` and set `fetchpriority="low"` where possible; note that SVG image loading is not standardized for lazy loading.
- Render the Work section only when it is near the viewport (F-03, F-08).

**Expected improvement:**
- 224KB of card images removed from the initial load.
- Fewer image decodes on the main thread during hydration, which helps the mobile TBT.
- The full-page image cost remains; re-encode the WebPs to AVIF where browser support allows.

**Overlap:**
This is a subset of F-03's 224KB card-image saving.
Do not count it separately.

---

### F-13: Vercel Analytics and Speed Insights add 17KB and break on Cloudflare

**Severity:** Low
**Effort:** Low
**Confidence:** High

**Problem:**
The layout imports both Vercel Analytics and Speed Insights.
They add two scripts (17KB) and beacon requests.
Under `next start` and on Cloudflare Workers they return 404, producing console errors and no data.

**Location:**
`src/app/layout.tsx` lines 3-5 (imports), lines 47-48 (components).

**Evidence:**
- `/_vercel/insights/script.js`: 4,522 bytes on Vercel, 404 under `next start`.
- `/_vercel/speed-insights/script.js`: 12,567 bytes on Vercel, 404 under `next start`.
- Total 17,089 bytes plus beacons.
- The live site is on Vercel, so the scripts work today; the repo's Cloudflare deploy path would break them.

**Recommended fix:**
- If staying on Vercel, keep them and load them after hydration (they are already Next.js components).
- If moving to Cloudflare, remove them and use Cloudflare Web Analytics or a self-hosted RUM snippet.
- Do not ship both providers.

**Expected improvement:**
- 17KB and two requests on the initial load.
- No 404 console noise on Cloudflare.
- No user-visible performance change, but cleaner measurement.

**Overlap:**
The 17KB is included in the summary savings; do not add it twice with F-11.

---

### F-14: The Cactus font CSS contains 109 `@font-face` rules and 3.3MB of unused build media

**Severity:** Low
**Effort:** Low
**Confidence:** High

**Problem:**
`next/font/google` emits 110 `@font-face` declarations for Cactus Classical Serif, covering 109 unicode ranges.
Only one 16KB Latin WOFF2 is downloaded at runtime, but the CSS is 104,746 bytes raw / 20,805 bytes brotli, and the build contains 3.3MB of unused WOFF2 files.

**Location:**
`src/app/layout.tsx` lines 7-12 (`Cactus_Classical_Serif` with `subsets: ["latin"]`).
`.next/static/css/bbd59c6837fff904.css` (generated).

**Evidence:**
- 110 `@font-face` rules in the generated CSS; 109 unique media URLs.
- 109 WOFF2 files in `.next/static/media`, 3.3MB total.
- Runtime font transfer for Cactus: about 18KB (one Latin file).
- The CSS is 20.8KB brotli, roughly 46% of the total 45KB stylesheet payload.

**Recommended fix:**
- Self-host a single Latin Cactus WOFF2 subset and declare one `@font-face` rule.
- Or drop the custom serif if the visual difference is not essential; the fallback is Georgia.
- If keeping `next/font`, verify whether a newer Next version emits only the Latin subset; the current output includes all ranges.

**Expected improvement:**
- 15 to 20KB of compressed CSS removed.
- 3.3MB less build output and deploy upload, which speeds CI and cold starts.
- No meaningful LCP change; the font is already small at runtime.

**Overlap:**
None with the SF Pro font savings.

---

### F-15: Minor runtime and code-health items

These are real but smaller than the findings above.
They are grouped to keep the report readable.

| Item | Location | Evidence | Fix | Expected gain | Confidence |
|---|---|---|---|---|---|
| Navbar reads `offsetTop` on every scroll | `src/app/components/navbar.tsx` lines 22-37 | `el.offsetTop` inside the scroll handler forces layout reads; `setActiveSection` runs when the section changes | Use `IntersectionObserver` with root margins, or cache the offsets and update on resize | Removes forced layout reads during scroll; likely a few ms per scroll burst | Medium |
| Cursor runs `closest()` on every mousemove | `src/app/components/cursor.tsx` lines 19-53 | `target.closest(".cursor-touch")` on every event; transform write is compositor-friendly | Throttle to rAF, use `pointerover`/`pointerout` delegation, or cache the hover target | Small; reduces main-thread work on pointer-heavy interactions | Medium |
| DocSearch timers run offscreen | `src/app/components/docsearch.tsx` lines 26-60 | `setInterval` every 530ms plus typing `setTimeout` chain, always mounted | Pause when offscreen or `document.hidden`; respect `prefers-reduced-motion` | Small; part of the idle CPU baseline | High |
| No `prefers-reduced-motion` for JS animations | `potenad-anim.tsx`, `losilluminados.tsx`, `docsearch.tsx` | Only `scroll-behavior` has a reduced-motion override in `globals.css` | Skip the loop and render the final state when reduced motion is requested | Battery/accessibility, not a Core Web Vital | High |
| Unused dependencies | `package.json` | `gsap`, `motion`, `leva`, `github-calendar` are installed but not imported; `particle-grid.tsx` is unused | Remove them; move `@types/three` to devDependencies | Faster installs and smaller lockfile; no client-byte change because they are not imported | High |
| Build warnings | `src/app/components/gallery.tsx` | Unused `redirect` import from `next/dist/server/api-utils`, unused `AUTOPLAY_MS`, `timerKey`, `images`; `<img>` warnings | Remove the unused import and variables; the `<img>` warnings are addressed by F-05 | Code health; avoids a future internal-API break | High |
| Fixed navbar uses `backdrop-blur-xl` | `src/app/components/navbar.tsx` lines 48-60 | A fixed, always-composited blur layer over scrolling content | Keep if the visual is essential; test paint time on a low-end phone; consider a solid fallback on mobile | Unknown; not isolated in this audit | Low |

---

### F-16: Per-tab memory footprint is dominated by the canvas and decoded images, and long-session behavior is untested

**Severity:** Medium
**Effort:** Low
**Confidence:** Medium

**Problem:**
The home route keeps a WebGL canvas, a post-processing pipeline, and up to three decoded 600x600 images resident for the life of the tab.
The JS heap is modest, but it does not include GPU buffers, render targets, or decoded image bitmaps.
No test in this audit ran long enough to detect a leak, so the stable 6-second heap reading should not be read as proof that none exists.

**Location:**
`src/app/components/losilluminados.tsx` lines 145-172 (`EffectComposer`, `Bloom`, `Canvas`).
`src/app/components/gallery.tsx` lines 55-62 (two persistent image slots), lines 70-76 (preloaded third image).
`src/app/components/potenad-anim.tsx` lines 60-90 (rAF loop retained for the component lifetime).
`src/app/components/docsearch.tsx` lines 26-60 (interval plus timeout chain retained for the component lifetime).

**Evidence:**
- JS heap after load: 14.3MB desktop, 15.5MB mobile.
  Heap delta over the 6-second idle window: 0KB on both.
- The mobile canvas backing store is 700x700 at DPR2, about 1.96MB per RGBA8 buffer before depth, stencil, and any extra render targets.
  The default `EffectComposer` `multisampling` of 8 multiplies the color buffer cost by roughly 8x, about 15.7MB for that one attachment.
  These are calculated sizes from the measured canvas dimensions, not driver-reported allocations.
- Each gallery slot decodes a 600x600 JPEG to roughly 1.44MB in RGBA.
  Two visible slots plus the preloaded next image is about 4.3MB of decoded bitmaps, separate from the 452KB of compressed transfer.
- The rAF and timer loops are never paused when the card is offscreen; the 361 layouts per 6 seconds at the top of `/` prove the loop runs while the animated card is far below the fold.
- No heap samples were taken beyond 10 seconds, no navigation between routes was tested, and no `Performance.memory` trend over minutes is available.
  Mobile Safari and low-RAM Android devices were not tested.

**Recommended fix:**
- Apply the visibility gating and loop pausing from F-01 and F-06; that removes the retained per-frame work as well as the visible cost.
- Cap the canvas `dpr` at 1.5 and set `multisampling={0}` (F-07), which cuts the largest single GPU allocation.
- Add `loading="lazy"` and `decoding="async"` to the gallery slots (F-05) so offscreen bitmaps are not decoded at all.
- Run a 10-minute soak with the page idle and with repeated gallery navigation while sampling `Performance.getMetrics` every 10 seconds; assert that `JSHeapUsedSize` and `Documents`/`Nodes` counts plateau.
- Test the same soak on a low-RAM Android device and in Mobile Safari, and check `about:memory` or the browser task manager for the GPU process footprint.

**Expected improvement:**
- No confirmed leak exists, so no leak-size saving is claimed.
- Pausing the loops removes continuous allocation and GC pressure from the two animations; this is already counted in the idle-CPU savings, not as a separate byte saving.
- Cutting multisampling from 8 to 0 reduces the composer's main color attachment from roughly 15.7MB to about 2.0MB at 700x700, based on calculated buffer sizes.
- Lazy gallery decoding avoids about 4.3MB of decoded bitmaps until the About section is reached.
- The soak test converts the current "no leak observed in 6 seconds" into a defensible statement either way.

**Overlap:**
This finding adds no new byte saving.
It is the memory and long-session validation view of F-01, F-05, F-06, and F-07.
Do not add its numbers to the initial-transfer totals.

---

## 4. Prioritised roadmap

### Phase 0: Make the baseline trustworthy (0.5 day)

- Deploy the current code to a preview URL so the live site matches the repository.
- Add a repeatable lab run (Lighthouse CI or the CDP harness in section 7) and a field-data source (CrUX if available, otherwise Cloudflare Web Analytics or Vercel Speed Insights).
- Record the same metrics before and after each phase: initial transfer, First Load JS, FCP/LCP, TBT, DCL, idle task/6s, layouts/6s, and full-page transfer.
- Do not optimize against the stale live home page.

### Phase 1: Quick wins (2 to 3 days)

| Order | Finding | Why now | Effort | Confidence |
|---:|---|---|---|---|
| 1 | F-02 Apple Music facade | Largest single third-party saving; fixes the load-event blocker | 1-2h | High |
| 2 | F-06 `top` to `transform` + pause | Removes 361 layouts/6s; no visual redesign | 1-2h | High |
| 3 | F-01 Defer 3D until visible | 522KB off the initial load; large idle-CPU win | 2-4h | High |
| 4 | F-04 Drop the 700 face | 137KB for a one-line class change | 1h | High |
| 5 | F-05 Lazy gallery + stop the `nature2` preload | 452KB off the initial load | 1h | High |
| 6 | F-03 Static cards as server components | 110-130KB JS; preserves hover and links | 2-4h | High |
| 7 | F-09 R2 cache headers + CORS | Repeat-visit and preview robustness; infra-only | 1h | High |

Expected after Phase 1:
- Initial transfer: about 1.0 to 1.3MB, down from 2.46MB (47 to 59%).
- First Load JS: about 300 to 350KB, down from 621KB (44 to 52%).
- Idle task: about 0.15 to 0.25s/6s, down from 0.667s (63 to 78%).
- Mobile DCL: about 3.5 to 4.5s, down from 5.62s.
- Mobile TBT: about 80 to 120ms, down from ~170ms.

### Phase 2: Structural payload work (3 to 5 days)

| Order | Finding | Why now | Effort | Confidence |
|---:|---|---|---|---|
| 8 | F-03/F-12 Externalize the card SVG and images | Removes the 116KB compressed HTML and the 224KB card images from the initial load | 2-3 days | High |
| 9 | F-05 AVIF/WebP + `srcset` for the gallery | Full gallery 2.37MB to 0.7-1.0MB | 1-2 days | High |
| 10 | F-04 Full WOFF2 subset + preload | Fonts 423KB to 60-100KB | 0.5-1 day | High |
| 11 | F-08 `content-visibility` for below-fold sections | 100-300ms less initial layout on mobile | 0.5 day | Medium |
| 12 | F-07 R3F multisampling/Bloom/material tuning | Lower GPU cost when visible; mobile thermals | 1 day | Medium |
| 13 | F-10 Revalidation intervals | Less origin churn; no client bytes | 1h | High |
| 14 | F-14 Cactus CSS subset | 15-20KB compressed CSS | 1-2h | High |

Expected after Phase 2:
- Initial transfer: about 0.6 to 0.9MB, down 63 to 76% from baseline.
- First Load JS: about 105 to 150KB, down 76 to 83%.
- HTML: about 45 to 60KB raw / 10 to 20KB brotli, down from 510KB / 124KB.
- Fonts: 60 to 100KB, down from 423KB.
- Full-page transfer after scrolling and browsing the gallery: about 1.2 to 1.6MB, down from 2.46MB initial plus up to 2.37MB of gallery browsing.

### Phase 3: Polish and guardrails (2 to 3 days)

| Order | Finding | Why now | Effort | Confidence |
|---:|---|---|---|---|
| 15 | F-11 Pick one host and align caching/analytics | Avoids 404s and double tooling; TTFB consistency | 0.5-1 day | Medium |
| 16 | F-13 Remove or replace Vercel analytics on Cloudflare | 17KB and clean console | 1h | High |
| 17 | F-15 Navbar/cursor/reduced-motion | Small runtime and accessibility wins | 0.5-1 day | Medium |
| 18 | F-16 Memory soak and GPU/allocation validation | Confirms whether the stable 6s heap holds over long sessions | 0.5 day | Medium |
| 19 | F-15 Remove dead deps and fix warnings | Build hygiene | 1-2h | High |
| 20 | Real-device validation (iPhone SE, Moto G Power) | Confirm the lab estimates on hardware | 1 day | High |
| 21 | Add performance budgets to CI | Prevent regressions: 150KB First Load JS, 1MB initial transfer, 0 layouts/6s idle | 0.5 day | Medium |

## 5. Projected post-fix performance

The table below is a range, not a guarantee.
It assumes a cold cache, a desktop viewport at 1440x900 for the "initial" column, and the mobile emulation from section 2.3 for the mobile column.
"Initial" means the user has not scrolled.
Deferred content is counted when it enters the viewport, not in the initial number.

| Metric | Baseline | After Phase 1 | After Phase 2 | Assumption |
|---|---:|---:|---:|---|
| Initial transfer, home | 2.46MB | 1.0-1.3MB | 0.6-0.9MB | 3D, gallery, Apple Music, and card images deferred |
| First Load JS | 621KB | 300-350KB | 105-150KB | Static cards become server components; 3D chunk deferred |
| HTML raw | 510KB | 510KB | 45-60KB | SVG externalized or lazy-rendered |
| HTML compressed | 124KB br / 170KB gzip | 124KB br | 10-20KB br | Stripped HTML measured at 8.3KB br |
| Fonts | 423KB | 250-300KB | 60-100KB | Drop 700, then subset/convert |
| Images, initial | 685KB | 230-280KB | 0-100KB | Gallery and cards deferred |
| Apple Music | 314KB | 0KB | 0KB | Loads on interaction |
| 3D + GLB, initial | 522KB | 0KB | 0KB | Loads when About is near |
| Idle task / 6s, home | 0.667s | 0.15-0.25s | 0.05-0.15s | Potenad fixed; 3D paused offscreen |
| Layouts / 6s | 361 | 0-10 | 0-10 | `top` replaced by transform; loops paused |
| Mobile DCL | 5.62s | 3.5-4.5s | 2.5-3.5s | Less JS and no Apple Music load-event blocker |
| Mobile TBT | ~170ms | 80-120ms | 50-90ms | Fewer long tasks |
| Mobile LCP | 1.38s | 1.2-1.4s | 1.1-1.4s | Already text-based and good |
| CLS | 0.002 mobile / 0.029 max | <0.05 | <0.05 | Keep font fallback metrics |
| Full-page transfer, with gallery browse | ~4.4MB | ~3.5MB | 1.2-1.6MB | AVIF/WebP and responsive sizes |

### Why LCP is not the headline

The LCP element in the local home build is the hero paragraph (`P.text-[26px] font-medium ...`), not an image.
The mobile LCP is 1.38s, already inside the 2.5s "good" threshold.
The font and image work in this audit improves FCP, FOUT, bytes, and TBT, but it should not be sold as a large LCP win.
The real user-facing problem is the gap between "the hero is painted" (1.38s) and "the page is interactive" (DCL 5.62s, TBT ~170ms, 4.73s of task time).

### Why the estimates are ranges

- The 3D and gallery savings depend on whether the user scrolls; "initial" excludes them.
- The image savings depend on AVIF quality and displayed size; the 58 to 70% range is typical for these JPEGs, not a guarantee.
- The font savings depend on the subset and the number of weights kept.
- The runtime savings depend on how much of the idle loop is removed; the isolation between `/about` (0 layouts) and `/work` (361 layouts) makes the attribution strong.
- Headless SwiftShader cannot predict real GPU frame time; the 3D estimates are directional.

## 6. Overlap accounting

| Optimization | What it saves | Overlaps with | Count it once as |
|---|---|---|---|
| F-01 Defer 3D | 350KB JS + 172KB GLB | F-07 (GPU cost) | 522KB initial |
| F-02 Apple Music facade | 314KB + 11 requests | - | 314KB initial |
| F-03 Static cards server components | 110-130KB JS | - | 120KB initial |
| F-03 Externalize SVG | 160KB gzip HTML (116KB br) | F-08 (render cost) | 160KB initial |
| F-05 Lazy gallery | 452KB images | F-05 AVIF re-encode (same images) | 452KB initial |
| F-05 AVIF gallery | 1.4-1.7MB full set | Lazy gallery (first 2 images) | Full-page saving only |
| F-04 Subset fonts | 320-360KB | F-04 drop 700 (137KB) | 340KB |
| F-12 Card images lazy | 224KB | F-03 static cards | 224KB initial |
| F-14 Cactus CSS | 15-20KB | - | 18KB |
| F-13 Analytics | 17KB | F-11 | 17KB |
| F-09 R2 cache | Repeat visits | - | 0 first visit |
| F-08 `content-visibility` | 100-300ms layout | F-03/F-05/F-01 (same content) | Runtime only, no bytes |

The initial-load savings in section 5 are the sum of the "count it once" rows that apply before the first scroll:
522 + 314 + 120 + 160 + 452 + 340 + 224 + 18 + 17 = 2,167KB.
2,458 - 2,167 = 291KB.
The table's 0.6 to 0.9MB range is higher than 291KB because it keeps a margin for assets that still load, measurement variance, and the fact that not every optimization will be implemented perfectly.
The theoretical floor is about 0.3MB; the realistic range is 0.6 to 0.9MB.

## 7. Testing methods and supporting documentation

### 7.1 How the measurements were taken

- Build: `npm run build` (Next.js 15.5.15, production).
- Serve: `npm start -- -p 3100`.
- Browser: Google Chrome headless (`--headless=new`) controlled over the DevTools Protocol.
- Desktop: default viewport, DPR1, no network throttling.
- Mobile: 390x844, DPR3 device metrics (the R3F canvas caps at DPR2), touch emulation, 4x CPU throttling, 150ms RTT, 1.6Mbps down, 750kbps up.
- Metrics: `Performance.getMetrics` for `TaskDuration`, `ScriptDuration`, `LayoutCount`, `RecalcStyleCount`, and `JSHeapUsedSize`; `PerformanceObserver` for LCP, CLS, long tasks, and paint; CDP Network events for request counts and encoded bytes.
- Cache: each run used a fresh `--user-data-dir` browser profile to approximate a cold cache.
- The R2 CORS policy required `--disable-web-security --disable-site-isolation-trials` for localhost; this does not change byte counts.

### 7.2 Commands

```bash
npm run build
npm start -- -p 3100
node /tmp/measure3.mjs http://localhost:3100/ desktop 6000
node /tmp/measure3.mjs http://localhost:3100/ mobile 6000
```

The harness is in `/tmp/measure3.mjs` and is not part of the repository.
It captures the JSON summaries quoted in this report.

### 7.3 Follow-up tests

- Lighthouse 12 mobile and desktop, three runs, median. (Not installed during this audit; installing was out of scope.)
- WebPageTest from Mumbai and a US/EU location, Moto G4/Slow 4G and cable, with filmstrip and request waterfall.
- Chrome DevTools Performance trace on a real mid-range Android device for the first 10s and for a scroll gesture.
- React Profiler for `PotenadAnim` and `DocSearch` to count re-renders per second.
- `@next/bundle-analyzer` to confirm the chunk attribution after the fixes.
- Real-device battery/thermal check for the 3D scene on iPhone SE and Moto G Power.
- CrUX field data if the origin has enough traffic; otherwise use RUM from the chosen analytics provider.
- Cache-hit validation: `curl -I` the R2 assets before and after the header change; confirm `cf-cache-status: HIT` and `age > 0`.
- CORS validation: load the site from a preview URL and localhost without `--disable-web-security`; confirm fonts and GLB load.

### 7.4 Links

- Core Web Vitals: https://web.dev/articles/vitals
- INP: https://web.dev/articles/inp
- Optimize LCP: https://web.dev/articles/optimize-lcp
- Next.js Image: https://nextjs.org/docs/app/api-reference/components/image
- Next.js Font: https://nextjs.org/docs/app/api-reference/components/font
- Next.js bundle analyzer: https://www.npmjs.com/package/@next/bundle-analyzer
- React Three Fiber performance: https://r3f.docs.pmnd.rs/advanced/scaling-performance
- React Three Fiber Canvas: https://r3f.docs.pmnd.rs/api/canvas
- postprocessing: https://github.com/pmndrs/postprocessing
- Chrome DevTools Performance: https://developer.chrome.com/docs/devtools/performance
- Lighthouse: https://developer.chrome.com/docs/lighthouse/overview
- WebPageTest: https://www.webpagetest.org/
- Chrome UX Report: https://developer.chrome.com/docs/crux
- Cloudflare cache: https://developers.cloudflare.com/cache/
- Cloudflare R2: https://developers.cloudflare.com/r2/
- Cloudflare Images: https://developers.cloudflare.com/images/
- Vercel Analytics: https://vercel.com/docs/analytics
- Cloudflare Web Analytics: https://developers.cloudflare.com/web-analytics/

## Appendix A: Raw measurement summary

| Route / profile | TTFB | FCP | LCP | DCL | Load | Task | Script | Transfer | JS | Fonts | Images |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Local `/` desktop | 28ms | 156ms | 156ms | 134ms | 1,057ms | 1,446ms | 565ms | 2,458,202 | 942,994 | 423,307 | 684,716 |
| Local `/` mobile 4x/Slow 4G | 157ms | 1,376ms | 1,376ms | 5,620ms | not fired | 4,731ms | 3,548ms | not captured | not captured | not captured | not captured |
| Local `/work` desktop | 12ms | 312ms | 312ms | 91ms | 987ms | 641ms | 132ms | 1,511,208 | 633,012 | 421,277 | 228,494 |
| Local `/about` desktop | 7ms | 132ms | 132ms | 46ms | 1,467ms | 633ms | 374ms | 2,074,464 | 943,661 | 423,267 | 452,878 |
| Live `/` desktop | 255ms | 484ms | 484ms | 461ms | 771ms | 2,102ms | 1,946ms | 825,384 | 650,990 | 142,020 | 551 |
| Live `/work` desktop | 258ms | 652ms | 652ms | 624ms | 1,278ms | 629ms | 134ms | 1,474,109 | 651,066 | 404,179 | 228,492 |
| Live `/about` desktop | 512ms | 1,184ms | 1,184ms | 1,204ms | 1,832ms | 659ms | 411ms | 2,033,392 | 965,642 | 402,632 | 452,855 |

The live `/` row is the stale home page.
It is included only to show the deployment mismatch and the real-network cost of the old page.

## Appendix B: Asset inventory

| Asset group | Files | Bytes | Notes |
|---|---:|---:|---|
| Gallery JPEGs | 17 | 2,373,612 | 600x600, 53KB to 289KB each |
| Work-card WebPs | 11 | 224,386 | 4KB to 90KB each |
| SF Pro OTF | 3 | 969,184 raw / 404,825 transfer | 400, 500, 700 |
| Cactus WOFF2 | 1 runtime / 109 build | ~18KB runtime / 3.3MB build | Only the Latin subset downloads |
| GLB | 1 | 171,980 | No cache-control, `cf-cache-status: DYNAMIC` |
| Work-card chunk | 1 | 462,260 raw / 117,057 br / 161,323 transfer | `836-5c0042df31789951.js` |
| Three.js stack | 6 | 350,346 transfer | `bd904`, `b536`, `b79b`, `f621`, `652`, `a3cd` |
| Apple Music | 11 requests | 313,820 | embed + MusicKit + API |
| Home HTML | 1 | 510,608 raw / 124,254 br / 169,772 gzip | 464,832 bytes are SVG |
| Work HTML | 1 | 467,647 raw / 116,832 br / 160,312 gzip | 453,536 bytes are SVG |

## Appendix C: Scope and limitations

- This audit did not modify the repository.
  It only created this file.
- No dependencies were installed, no configs were changed, and nothing was deployed.
- The build output in `.next` is gitignored and was generated for measurement.
- The audit covers `/`, `/work`, `/about`, and `/contact`.
  `/contact` is a 103KB static route and was not a meaningful contributor to the findings.
- The audit did not test authenticated flows, form submissions, or the mailto behavior.
- The audit did not run a full Lighthouse report, because Lighthouse was not installed and installing it was out of scope.
  The CDP measurements provide the same core signals (task time, layout count, LCP, CLS, long tasks, and bytes) without a Lighthouse score.

---

*End of audit.*
