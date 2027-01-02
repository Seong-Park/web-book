---
name: web-book-publisher
description: >-
  End-to-end informative non-fiction web-book publishing workflow: 3-tier
  original/open-source research, deep 4-layer Korean drafting with must-read
  excerpts and declarative data visualizations, fact & structure review,
  anti-translationese rewriting in Yoo Si-min's idiomatic essay style,
  zero-image bookstore UI/UX assembly (28 motions + 9 platform features),
  automated validation, browser verification, and deployment to main.
---

# Web-Book Publisher (`web-book-publisher`)

## Overview
Produces publication-grade, zero-image Korean informative non-fiction web-books for `Seong-Park/web-book` through a unified 6-stage editorial and engineering pipeline:
**Research → Deep Drafting → Fact & Structure Review → Anti-Translationese & Yoo Si-min Idiomatic Polishing → Zero-Image UI/UX Assembly → Automated Validation & Deploy**.

### Scheduled Execution Protocol (Zero Turn-Yielding)
When invoked by a daily scheduled task (e.g., 05:00 AM KST), the system operates unattended. **Never pause or yield the conversation turn to wait for user input or approval.** Execute the entire pipeline end-to-end in a single continuous autonomous chain: research → parallel drafting → prose audit → schema validation (`validate.mjs`) → `git commit` → **`git push origin main`** → Gmail completion report dispatch. Waiting for user prompts like "이어해" or "push해" is strictly treated as a workflow failure.

## Dependencies
Reference and use these installed skills rather than reimplementing their capabilities:
- **`uv`**: Ensures `uv` is available to execute `scripts/webbook_cli.py` cleanly.
- **`github`**: Uses `gh search repos` and `gh api` for Tier 2 open-source study/summary verification and GitHub repository operations.
- **`web-app-development`**: Reference whenever extending or restyling shared Bookstore Hub or Reader UI/UX beyond the standard template.

## Quick Start
```bash
# 1. Search Project Gutenberg for a public-domain original text
uv run .agents/skills/web-book-publisher/scripts/webbook_cli.py search-gutenberg \
  --query "On the Origin of Species" --limit 5 --output /tmp/gutenberg_search.json

# 2. Download the original text to a file (rate-limited 1 req/s)
uv run .agents/skills/web-book-publisher/scripts/webbook_cli.py fetch-gutenberg \
  --id 1228 --output /tmp/origin_1228.txt

# 3. Scaffold the canonical zero-image /<slug>/index.html
uv run .agents/skills/web-book-publisher/scripts/webbook_cli.py scaffold \
  --slug origin-of-species --title "종의 기원" \
  --description "찰스 다윈의 《종의 기원》 원문 기반 유시민식 의역 심층 웹북" \
  --book-dir ./origin-of-species --output /tmp/scaffold.json

# 4. Audit prose for translationese, casual speech, highlights & density
uv run .agents/skills/web-book-publisher/scripts/webbook_cli.py audit-prose \
  --file ./origin-of-species/content.js --output /tmp/prose_audit.json

# 5. Validate entire library schema & syntax
node scripts/validate.mjs
```

## Utility Scripts
All programmatic helpers live in `scripts/webbook_cli.py` (stdlib-only Python, executed via `uv run`, writing structured outputs to `--output` files):
- `search-gutenberg --query <q> --limit <N> --output <file.json>`: Searches Gutendex (`https://gutendex.com/books/`) for public-domain originals.
- `fetch-gutenberg --id <ID> --output <file.txt>`: Downloads full Project Gutenberg plain text and reports character count & detected chapter headings.
- `scaffold --slug <slug> --title <ko-title> --description <desc> --book-dir <dir> --output <file.json>`: Generates `/<slug>/index.html` pre-wired to `../manifest.json`, `../books.js`, `../reader/reader.css`, `../reader/motion.js`, `../reader/features.js`, `../reader/visuals.js`, `../reader/widgets.js`, and `../reader/reader.js`.
- `audit-prose --file <content.js> --output <report.json>`: Scans Korean text for hard/soft translationese patterns, casual `~해요` endings, highlight counts, paragraph density, and exits non-zero if hard issues remain.

## 6-Stage End-to-End Workflow

### Stage 1: 3-Tier Source Acquisition & Topic Selection
1. Read `books.js` to confirm existing slugs and determine the next 3-digit book number (`004`, `005`, ...). Never duplicate an existing slug or title.
2. Pick an informative non-fiction book belonging to one of the 11 categories in `books.js` (`tech-ai`, `science`, `psychology`, `economics`, `business`, `history`, `philosophy`, `health`, `engineering`, `culture-design`, `theology`).
3. Acquire verified primary/open material strictly by tier:
   - **Tier 1 (`sourceTier: 'original'`)**: Legally open full texts (Project Gutenberg via `webbook_cli.py`, Standard Ebooks, OpenStax, LibreTexts, MIT Press Open, author-published web/GitHub books). Read the actual chapters and extract real chapter structure, numbers, and verbatim public-domain passages.
   - **Tier 2 (`sourceTier: 'oss'`)**: For copyrighted modern classics, NEVER copy copyrighted prose verbatim. Cross-verify at least 3 independent open sources (`gh search repos`, Wikipedia, author lectures/Nobel lectures, official TOC, academic reviews).
   - **Fallback Rule (Automatic Swap)**: If a candidate lacks both accessible original text and 3 verifiable open sources (or an upstream API fails repeatedly), automatically drop it and switch to another verifiable high-value book in the same category.

### Stage 2: Deep 4-Layer Drafting & Zero-Image Visualization Design
Create `/<slug>/content.js` defining `window.BOOK_DATA` (zero raster images!):
- **`cover`**: `thesis`, `takeaways` (3 items), `highlights` (4 cards).
- **`chapters`** (minimum 7: `prologue`, 5–6 substantive core chapters, `playbook` with a `checklist` widget):
  - Every core chapter must follow the **4-layer depth structure** (4–6 rich paragraphs):
    1. **장면 열기 (Hook)** — relatable human question or vivid historical/experimental episode.
    2. **원리 해부 (Core Logic)** — clear cause-and-effect explanation of the author's framework.
    3. **구체적 증거 (Evidence)** — exact years, numbers, experiments, and idiomatic `<blockquote>` passages.
    4. **비판적 성찰과 오늘의 의미 (Critique & Today)** — counter-arguments, modern scientific/academic updates, and relevance to today's reader.
  - Embed **at least 4 declarative widgets** across **at least 3 distinct types** (`flow`, `chart`, `quadrant`, `stepper`, `myth-fact`, `slider-sim`, `compare`, `checklist`, `dialogue`) via `{{WIDGET_0}}`, `{{WIDGET_1}}`, etc.
  - Place **3–4 highlights per chapter** using `<mark class="hl">...</mark>` (core thesis sentences) and `<mark class="hl-key">...</mark>` (key concepts).
- **`excerpts`** (4–5 Must-Read Passages): `{ location, quote, original, why, sourceNote }`. Use exact public-domain originals for Tier 1, or fair-use iconic lines + exact chapter reading pointers for Tier 2.
- **`appendix`**: `glossary` (8–10 terms), `quiz` (4–5 questions), `copyrightNote`, and `references` (3+ verified URLs).

### Stage 3: Fact, Citation & Structure Cross-Review
Before stylistic polishing, audit the draft against primary sources:
- Verify all names, dates, experiment sample sizes, chapter citations, and quote accuracy.
- Verify balanced treatment (include limitations, contemporary criticism, or modern replication/update context).
- Check that every `{{WIDGET_i}}` placeholder maps to a valid widget object and no emoji clutter appears in UI chrome/headings.

### Stage 4: Anti-Translationese & Yoo Si-min Idiomatic Prose Polishing
Read `references/yoo_simin_style_guide.md` (and `docs/STYLE_GUIDE.md` when in repo) and run:
```bash
uv run .agents/skills/web-book-publisher/scripts/webbook_cli.py audit-prose \
  --file ./<slug>/content.js --output /tmp/prose_audit.json
```
Revise every flagged sentence and perform a full rhythmic read-through:
- Eliminate all 8 translationese pollutants (무생물 주어, `~에서의 / ~으로의 / ~에 있어서`, 이중 피동 `~되어지다`, `~에 대한 / ~을 통해` overuse, inanimate `-들`, past-perfect `~했었다`, literal pronouns, hollow modifiers).
- Apply Yoo Si-min's prose cadence: short punchy declarative conclusions after lucid explanations (`~때문이다`, `~셈이다`, `~뿐이다`, `~않겠는가?`), human subjects + vivid Korean verbs, cross-disciplinary analogies (통섭), and consistent written Korean (`~한다 / ~이다`).
- Re-run `audit-prose` until `hard_translationese_count == 0` and `pass == true`.

### Stage 5: UI/UX, 28 Motions & 9 Platform Features Assembly
Read `references/uiux_motion_checklist.md` and run `scaffold`:
- Generate `/<slug>/index.html` using `scripts/webbook_cli.py scaffold` (strictly 2 files in `/<slug>/`: `index.html` and `content.js`, zero raster images).
- Append the new book entry to root `books.js` in sequential 3-digit `number` order, omitting `cover`, choosing a fitting `visualMotif`, and crafting a Yoo Si-min-style `featuredQuote` and `summary`.

### Stage 6: Automated Validation, Browser Verification & Direct Deploy
1. Run `node scripts/validate.mjs` — must exit `0` with zero errors.
2. Start a temporary local server (`python3 -m http.server <PORT> --bind 127.0.0.1` with `IsDaemon: true`) and verify `/`, `/<slug>/` in the browser subagent:
   - Confirm `0` console errors and `0` uncaught page errors.
   - Verify 2:3 SVG cover rendering, infinite scroll + Liquid Glass floating remote + circular progress ring + Dynamic Island pill, highlighter sweep, widgets, Must-Read Excerpts + Quote Card PNG modal, Related Books, and `Cmd+K` search.
3. Kill the temporary preview server cleanly.
4. Commit and push directly to `origin main` (auto-deploys to Cloudflare Pages at `https://web-book-aud.pages.dev/`).

## Rate Limiting
`scripts/webbook_cli.py` enforces **1 request/second** against Gutendex and Project Gutenberg using a cross-process `fcntl.flock` file lock + `time.monotonic()`, with exponential backoff on HTTP 429 and 5xx errors and full response body reporting on 4xx errors.

## Common Mistakes
- **Leaving subtle translationese behind**: Passing the hard regex check isn't enough — always check for inanimate subjects ("이 이론은 ~을 보여준다") and rewrite with human actors ("다윈은 ~을 밝혀냈다").
- **Adding raster images or forgetting `../books.js` / `../reader/features.js`**: Always use `scripts/webbook_cli.py scaffold` so `validate.mjs` and all 9 platform features work automatically.
- **Shallow bullet-point summaries**: Never write thin 2-paragraph summaries. Each core chapter must feel like a rich, cohesive non-fiction essay with real data and counter-arguments.
