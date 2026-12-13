# Cybrush

Design work follows the Unvibe prompt (install it as the /unvibe skill) and the Design section of README.md: build mode for new pages, audit mode before each merge. Carousel sources live in marketing/carousels/ and never in site/.

- `site/` is the Cloudflare Pages output directory: every file in it is public. Keep drafts, frames and notes elsewhere (`marketing/`).
- No build step and no framework. Edit the HTML directly and keep links relative (except in `404.html`, which uses root-absolute paths on purpose).
- Facts in posts (limits, dates, prices, table names, KQL) stay as published. Add an `// As of <month year>` note when a date has passed instead of rewriting history, and don't add figures without a source in the post.
