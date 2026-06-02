# WealthDelay — Project Notes for Claude

> Engineering & research collaboration doctrine is global — see `~/.claude/CLAUDE.md`.

## What this is
Static HTML/JS finance decision-engine — 30-tool portfolio showing the true cost of
financial decisions (debt, subscriptions, habits). SEO-compound strategy; each tool
is a standalone page. No backend, no build step.

## Stack
- **Pure static:** HTML + vanilla JS (no framework, no npm, no build)
- **Hosting:** Vercel (static site)
- **Package manager:** none
- **Styling:** inline CSS / vanilla CSS per file

## File structure
```
wealthdelay/
├── index.html          ← Tool 01: Lifetime Financial Impact Simulator
├── vercel.json         ← security headers, clean URLs, caching
├── robots.txt          ← SEO
├── sitemap.xml         ← SEO (submit to Google Search Console)
├── ads.txt             ← ad network verification
├── api/                ← Vercel serverless functions (if any)
└── [tool-name].html    ← each additional tool is a standalone .html file
```

## Adding a new tool
- Create `[tool-name].html` at repo root (or subdir for grouping).
- Add to `sitemap.xml`.
- No build step — changes go live on next `git push` / Vercel deploy.

## Key constraints
- **No npm, no build step, no framework** — keep it static. Any new tool is plain HTML/JS.
- Each page must be self-contained (no shared bundle to break).
- Vercel config (`vercel.json`) sets security headers — don't remove them.

## Dangerous areas
- `sitemap.xml` — must stay valid XML; broken sitemap = Google stops crawling.
- `vercel.json` — misconfiguration can break routing or remove security headers.
- `ads.txt` — must match ad network requirements exactly.

## Deployment
```bash
git push   # Vercel auto-deploys on push (if connected)
# or
npx vercel --prod
```
