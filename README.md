# Wonka AI — Marketing site

**Stack:** Next.js · TypeScript · Tailwind CSS v4 · Sanity CMS · Bun

## Getting started

```bash
bun install
cp .env.example .env   # fill in your values
bun dev
```

## Commands

```bash
bun dev          # dev server (Turbopack)
bun run build    # production build
bun start        # serve production build
bun lint         # ESLint
```

## CMS

Content is managed via Sanity Studio, embedded at `/studio`. Changes reflect on the site live — no rebuild needed.

## Conventions

See [`CLAUDE.md`](./CLAUDE.md) for architecture rules, design system, and component patterns.

## Deployment smoke tests

[Website smoke tests](https://github.com/Caezarr/website/actions/workflows/website-smoke.yml) runs after each successful Vercel website deployment. It tests the deployment URL and, for production, `https://www.wonka-ai.com` as well. Chromium checks for missing Next.js scripts, visible headings, working desktop menus and mobile navigation. Failed runs keep screenshots for seven days. The checks report failures without rolling back production.

To run locally after `bun install`, use the deployment URL from Vercel. Omit `CHECK_LIVE_DOMAIN` to test only that deployment.

```bash
bunx playwright install --only-shell chromium
DEPLOYMENT_URL="https://website-<id>-repere-auto.vercel.app" CHECK_LIVE_DOMAIN=true \
  bunx playwright test --config scripts/smoke/playwright.config.mjs
```
