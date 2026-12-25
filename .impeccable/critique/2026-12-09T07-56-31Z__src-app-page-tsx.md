---
target: src/app/page.tsx
total_score: 23
p0_count: 0
p1_count: 3
timestamp: 2026-12-09T07-56-31Z
slug: src-app-page-tsx
---
# Impeccable Critique - Homepage (`src/app/page.tsx`)

Register: brand (personal portfolio). PRODUCT.md absent; register inferred from AGENTS.md.

## Design Health Score

| # | Heuristic | Score | Key Issue |
|---|-----------|-------|-----------|
| 1 | Visibility of System Status | 3 | Sent/sending states exist; no typing indicator, no gallery position, failure shown only in the input placeholder |
| 2 | Match System / Real World | 4 | iMessage metaphor and plain voice land immediately |
| 3 | User Control and Freedom | 2 | Five-question chat with no skip or back; gallery categories unreachable on touch |
| 4 | Consistency and Standards | 2 | 3 cards use `<a>`, 3 use `<g onClick>`; two h1s; LinkedIn announced as GitHub; white vs #f7f7f9 tiles |
| 5 | Error Prevention | 1 | Email and phone accept anything; phone requested with no rationale; partial leads saved silently |
| 6 | Recognition Rather Than Recall | 3 | Labels are visible, but gallery controls are hover-only and card arrows unlabeled |
| 7 | Flexibility and Efficiency | 2 | No skip, no direct email in hero, no keyboard path to half the projects |
| 8 | Aesthetic and Minimalist Design | 3 | Strong surface; decorative rainbow, cryptic hint, large empty hero band 1024-1439 |
| 9 | Error Recovery | 1 | Final send failure disables the input; only escape is a mailto icon |
| 10 | Help and Documentation | 2 | "Click around..." is the only guidance and it explains nothing |
| **Total** | | **23/40** | **Acceptable - significant improvements needed** |

## Anti-Patterns Verdict

Not AI slop. The work-card worlds, the chat, and the Cactus display face are specific enough that no one would clock this as generated. The risk is derivation, not generation: SF Pro, the six-color Apple stripe, the Photos badge, iMessage, and the glass nav make it read as an Apple homage. Cactus and the copy are the only non-Apple signifiers of the author. The "LATEST ARTICLES" uppercase tracked eyebrow is the one checklist tell.

Deterministic scan: 1 finding, `overused-font` at `src/app/globals.css:109` (`font-family: Helvetica`). False positive: Helvetica is the fallback; the brand faces are SF Pro Display and Cactus Classical Serif. The detector does not check contrast, semantics, or keyboard access.

Visual overlays: not available in this session (no mutation-capable browser tool). Evidence came from headless Chrome at 390, 768, 1024, and 1440 plus source/DOM inspection.

## Overall Impression

A confident, premium surface with two genuinely memorable ideas: the chat and the work cards. The weakness is the journey and the edges. The contact flow is a five-question exam in the top right, while the bottom of the page (where the visitor finishes) has no way to reach out. The work grid is six equal tiles with no featured project, no section heading, and half of the CTAs are mouse-only. Fix the contact path, make every project keyboard-reachable, and give the work a point of view.

## What's Working

1. **The iMessage card.** Real microcopy ("aight, bet"), real states (sending, sent, error), and a familiar metaphor. It converts a form into a conversation and is the most personal thing on the page.
2. **The work cards as miniature product worlds.** Each card is a live little demo rather than a screenshot in a box: streaming CLI output, a document search, phones, a paste tool, a terminal, a video. This is more craft than most portfolios.
3. **The type and surface system.** Cactus + SF Pro is a real contrast pairing; #f7f7f9, 24/32px radii, and restrained motion hold the page together. Reduced-motion is handled.

## Priority Issues

### [P1] The contact chat is a five-question exam
**Why it matters:** Name, topic, phone, email, notes is a lot to ask before "hello", and the phone number is a trust cliff. There is no progress, no skip, no back, and no visible email fallback until something fails. The final send can fail and lock the input. Partial answers are saved on every step without telling the visitor.
**Fix:** Cut to name + message + email/phone-optional. Show "1 of 3". Put "or email me" next to the input at all times. On failure, keep the input enabled and offer retry. Save the lead only on explicit send.
**Suggested command:** `$impeccable clarify` / `$impeccable harden`

### [P1] Half the project CTAs are mouse-only, and all are too small on mobile
**Why it matters:** Paranoyar, Zoop, and BrewLSD use real `<a>` elements. Verity, Potenad, and Noah White use `<g onClick>`, so keyboard and screen-reader users cannot open them. The 100-unit circle renders at ~35px on a 390px card, below the 44px touch target. The card body looks clickable but is not.
**Fix:** Use one implementation for all six: an `<a>` with `aria-label="Open [project]"` and a rendered hit area of at least 44px. Make the whole card the link if the card has one destination.
**Suggested command:** `$impeccable audit` / `$impeccable polish`

### [P1] Secondary text fails contrast across the page
**Why it matters:** Measured on the actual surfaces: about body `#747474` on `#f7f7f9` = 4.37:1 (below AA for 18px), music artist `#89898d` = 3.26:1, Medium metadata `#aaa` = 2.17:1, "Click around..." `#a1a1a1` = 2.58:1, card subtitles `#757575` = 4.31:1. The people who most need the metadata (recruiters on laptops, low-vision users) get the least.
**Fix:** One secondary ink token around `#5f5f63` (≥5:1 on #f7f7f9), one tertiary around `#6e6e73` (≥4.5:1), and never use `#aaa` for information. Raise the widget metadata to at least 12px.
**Suggested command:** `$impeccable audit` / `$impeccable typeset`

### [P2] The gallery is not operable by keyboard or touch
**Why it matters:** It is a `div` with `onClick`; no role, no tab stop, no key handler. Category pills only appear on `group-hover`, so phones never see them. Both images have `alt=""`, and there is no counter or category label in the UI. Keyboard users and mobile visitors get a static photo they cannot filter.
**Fix:** Make the tile a real button with arrow-key support, show the category control on touch (`@media (hover: none)` or always visible), and give the image a meaningful alt or a caption.
**Suggested command:** `$impeccable adapt` / `$impeccable audit`

### [P2] The page has no closing act and the work has no hierarchy
**Why it matters:** The only contact affordance is at the top, ~3,000px above where the page ends. Work has no heading, no featured project, no year, no role, no outcome: six equal tiles flatten six different efforts. The journey peaks at the chat, then ends on an about essay and a music player.
**Fix:** Lead Work with one featured project (bigger card or a 2-column span) and order the rest deliberately. Add a compact closing strip with email, socials, and availability. Give Work and About real `h2`s.
**Suggested command:** `$impeccable layout` / `$impeccable shape`

## Persona Red Flags

**Jordan (first-timer / recruiter):** "Click around..." means nothing, and the cards do not say what Shreyansh did or what happened. The arrow is a 30px unlabeled circle. The chat asks for a phone number before Jordan can say hello. No email is visible without opening the chat or scrolling to About. He leaves for LinkedIn.

**Sam (keyboard / screen reader):** Two `h1`s and no Work heading. Three of six project links are not focusable. The gallery cannot be advanced or filtered. The LinkedIn link announces "GitHub". About body text is 4.37:1; Medium metadata is 2.17:1. Decorative photos have empty alts.

**Casey (mobile):** Work cards shrink to 350px, so the demo content inside is unreadable and the CTA is 35px. Gallery categories never appear (hover-only). The chat wants a phone number. The page ships ~353KB of gzipped HTML and a 2.3MB autoplay video with no poster. No contact at the bottom, where her thumb is.

## Minor Observations

- At 1024-1439 the rainbow is hidden, leaving a ~150px empty band in the identity card. The composition depends on a decoration most screens never see.
- The red dot on "Work" reads as an unread notification; nothing explains it.
- The gallery and 3D tiles render white while the rest of the widget grid is #f7f7f9; the grid loses its rhythm.
- The GH streak shows "1 day streak" in a huge ring; a one-day streak reads as a broken stat. Show the year grid or hide it below a meaningful number.
- GH streak and Medium use `vw` units inside container-sized cards. At 390px the metadata is ~8.8px and the footer pills ~9px. Use container queries like the music player.
- Card subtitles are 32/1000 of the card: ~19px at 1440, ~11px at 768 and 390. The card's own type does not survive mobile.
- `about.tsx` uses `<br>` for vertical rhythm, a second `<h1>`, and `border-1` (not a real utility).
- The hero `tracking-[-0.06em]` is past the -0.04em floor; the Cactus name is cramped rather than tight.
- Duplicate `id="cursor-up-left"` three times in the DOM.
- The archive card mounts a 2.3MB video only in view, with no poster, so the tile is blank until it loads.

## Questions to Consider

- Is the Apple chrome (rainbow, Photos badge, iMessage) a deliberate homage, and if so, what is the one signifier that is yours?
- Which project is the flagship? If one card were twice as large, which one earns it?
- Does the chat need five answers, or does name + a message + email get the same reply rate with less friction?
- Should the last thing on the page be a song, or a way to hire you?
