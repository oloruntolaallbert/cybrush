# Cybrush

Cybrush is a practitioner's cybersecurity blog about Microsoft Sentinel, Defender XDR, Entra and Microsoft Defender Threat Intelligence, with a free, open-source [Microsoft Sentinel Attack Range](https://github.com/oloruntolaallbert/MS-Attack-Range).

This repo is the standalone home of the site. It replaces the older copy in the `blog` repo (`blog/Cybrush`). The site is plain HTML and CSS with one small script: no framework, no build step.

## What is where

```
site/                  the deploy folder: everything in here is public
  index.html           homepage: newest post, dated post list, the Attack Range, about
  blog/index.html      every post by date, plus the earlier Medium posts
  blog/*.html          the six posts (same file names as the old site)
  404.html             not-found page (uses root-absolute paths, see below)
  assets/site.css      all styles, built on the tokens at the top of the file
  assets/site.js       copy buttons, table scroll hints, the 404 address line
  assets/images/       screenshots used in posts (.webp)
  fonts/               self-hosted woff2 files and OFL.txt
  favicon.svg, og.png  favicon and the site-wide share image
  _headers             security headers and caching for Cloudflare Pages
  _redirects           /blog.html (old address) to /blog/
  robots.txt
marketing/og/og.html   source frame for site/og.png (not deployed)
marketing/carousels/   LinkedIn carousel sources (not deployed)
```

## Deploy (Cloudflare Pages)

1. Create a Pages project from this repo.
2. Framework preset: **None**. Build command: leave empty. Build output directory: **`site`**.
3. Deploy. `_headers` and `_redirects` in `site/` are picked up automatically.

Links between pages are relative, so the site also works under a subpath. The one exception is `404.html`: Pages serves it at whatever address was missing (for example `/blog/a/b`), so it uses root-absolute paths (`/assets/site.css`) to keep its styles.

### Before launch (needs the live domain)

- `og:image` is a relative path (`og.png`) in every page head. LinkedIn and other sites need an absolute `https://` URL: replace it once the domain is set.
- Add `<link rel="canonical">` and `og:url` to each page.
- Add a `sitemap.xml` and the `Sitemap:` line in `robots.txt`.
- Then redirect or remove `blog/Cybrush` in the `blog` repo so the two copies don't compete in search.

## Adding a post

1. Copy an existing post in `site/blog/` and keep its structure: the post header (title, byline sentence with a `<time>`), then one `<section class="row post-section">` per `h2`.
2. Code goes in `<div class="code"><div class="code__bar"><span>KQL</span></div><pre><code>...</code></pre></div>`. The copy button is added by `site.js`. Wrap comment lines in `<span class="c">` to dim them.
3. Tables go in `<div class="table-wrap" role="region" aria-label="...">` followed by `<p class="scroll-hint">Scroll sideways to see the whole table.</p>`. Use `<wbr>` inside long table names in headings and table cells (`AADSignIn<wbr>EventsBeta`) so they break at word joins on a phone.
4. Images: `.webp`, inside `<figure class="shot">`, always with `width` and `height`.
5. Add the post to `index.html`, `blog/index.html` and `404.html`, and update the newer/older links at the end of its neighbours.

## Design

Design work follows the Unvibe prompt (build mode for new pages, audit mode before each merge). This section is the brand's own system.

**Quality line.** A practitioner's notebook for Microsoft Sentinel and Defender XDR: every claim sourced and dated, every query one tap from the clipboard, every page readable on a phone.

### Fonts

- **Atkinson Hyperlegible Next** for all text. It was drawn by the Braille Institute for low-vision readers, which matches Cybrush's aim of making security accessible.
- **Atkinson Hyperlegible Mono** for KQL, table names and the as-of mark. It is the same family, so a table name reads the same in a sentence and in a query, and it separates `l`, `1`, `I`, `0` and `O`, which matters in names like `AADSpnSignInEventsBeta`. The slashed zero is part of the design, not a bug.
- Self-hosted latin subsets in `site/fonts/` with `OFL.txt`, `font-display: swap`, and the text face preloaded. A metric-matched Arial fallback (`size-adjust: 97.3%`) keeps the layout still while the font loads.
- Two weights per screen: 400 and 700.

### Colour tokens

A lab notebook with a console beside it: cool ink on cool paper, a dark console panel for code, and one deep petrol action colour. Ratios are calculated (WCAG 2.2), not eyeballed.

| Token | Value | Job | Ratio |
|---|---|---|---|
| `--bg` | `#F1F4F3` | paper (page ground) | |
| `--surface` | `#FFFFFF` | raised: bands, panels, table cells | |
| `--surface-sunk` | `#E4EBEA` | table heads, inline code | |
| `--text` | `#0D1C1F` | ink | 15.77 on bg, 17.46 on surface, 14.44 on surface-sunk |
| `--text-muted` | `#45575A` | meta, summaries, captions | 6.87 on bg, 7.60 on surface |
| `--accent` | `#006A70` | the one action colour, the as-of mark, focus ring | 5.76 on bg, 6.37 on surface, 5.27 on surface-sunk |
| `--on-accent` | `#FFFFFF` | text on the action button | 6.37 on accent, 8.81 on accent-strong |
| `--accent-strong` | `#00535A` | button hover and press, pressed links | 7.96 on bg |
| `--line-strong` | `#6B7D80` | control borders, diagram arrows, link underlines | 3.90 on bg, 4.31 on surface (UI, needs 3:1) |
| `--line` | `#B7C4C3` | table rules and figure frames (decorative) | 1.80 on surface |
| `--console` | `#0E2226` | code panel | |
| `--console-raised` | `#1A3236` | code toolbar | |
| `--console-text` | `#DDE9E6` | code | 13.23 on console, 10.86 on console-raised, 8.97 on console-press |
| `--console-muted` | `#9AB2AF` | KQL comments, code labels | 7.34 on console, 6.03 on console-raised |
| `--console-focus` | `#6FD3C8` | "Copied" state and focus ring on dark grounds | 7.61 on console-raised, 6.29 on console-press, 9.27 on console, 9.83 on footer |
| `--console-line` | `#7E9A9C` | copy button divider | 4.50 on console-raised |
| `--footer-bg` | `#0D1C1F` | footer | console-text 14.03, console-muted 7.78 |
| `--selection` | `#B5E2DC` | `::selection` | ink 12.37 |

The accent appears in three places only: the one action button on a screen ("View the Attack Range on GitHub"), the `//` as-of mark, and focus rings. Links are ink with an underline. The dot grid behind the Attack Range diagram is `#C9D4D3` inside an SVG data URI (decorative, no text on it).

### The highlight

One idea, used sparingly: **a dated margin note written as a KQL comment.** `// As of December 2026:` hangs in the margin in the mono face and the accent colour, and the note itself stays in the text face. It is used only where a date changes what the reader should do: the passed 19 October 2026 deprecation (homepage and that post), the 512-rule limit, the 10-year vs 12-year retention figure, and the address on the 404 page.

### Layout

- A notebook page: section headings sit in a left rail (13rem) on wide screens and stay pinned while you read the section; content sits in the main column with body text held to 65ch.
- The homepage has one anchor, the newest post, set at the largest size. Everything else is a dated text list.
- Tables scroll inside their own frame and say so when they do. Code sits in a console panel with a copy button.
- Portal screenshots show at their 1x size (784px) on phones and scroll sideways inside their frame, so their text stays readable.
- The Attack Range diagram runs left to right from 75rem (1200px) up. Below that it is drawn top to bottom, because the gaps get narrower than the edge labels.
- Spacing scale: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 160 (`--s-*`). Type scale: 15, 16, 18, 22, 28, 35, 44, 55px (`--t-*`, in rem). Radii: 4, 8, 12px.

### Motion

- Hover and press: colour changes at 150ms; the action button moves 1px when pressed; "Read the post" arrows move 4px on hover.
- No scroll-triggered fades, no smooth scrolling, nothing that loops.
- Movement only runs inside `@media (prefers-reduced-motion: no-preference)`, and `reduce` cuts every transition to near zero.

### Share image

`site/og.png` (1200x630) is rendered from `marketing/og/og.html`, which loads the fonts from `site/fonts/`. To re-render after a change:

```
npx playwright screenshot --viewport-size=1200,630 --wait-for-timeout=500 \
  "file://$PWD/marketing/og/og.html" site/og.png
```

### Before each merge

Run the Unvibe audit grep list over `site/` (gradients, thick side borders, uppercase eyebrows, middots, banned fonts, numbered headings, `infinite`, `transition: all`, `outline: none`, images without width and height), recalculate any new colour pair, and check every page at 390px and 1440px wide with no sideways scroll.
