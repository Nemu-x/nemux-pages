# nemux.dev

Home of the open-source apps by [Nemu-x](https://github.com/Nemu-x): SlothClash, ClashFest, SwissKnife for MS Graph and ZeroLuck — project pages, release notes and dev updates.

**Live site:** [nemux.dev](https://nemux.dev/)

Built with [Litos](https://github.com/Dnzzk2/Litos) (Astro 6 + React + TailwindCSS).

## Prerequisites

- [Node.js](https://nodejs.org/) 18+
- [pnpm](https://pnpm.io/installation)

## Local development

```bash
pnpm install
pnpm dev
```

Open [http://localhost:4321/](http://localhost:4321/).

## Add a post (60 seconds)

1. Create a folder under `src/content/posts/your-slug/`
2. Add `index.mdx`:

```mdx
---
title: 'Your post title'
description: 'One-line summary for listings and SEO.'
pubDate: 2026-06-06
author: 'Nemu-x'
tags: ['release']
---

Your content here. Keep it short — link to the full GitHub release for details.
```

3. Preview locally, then push to `main` — GitHub Actions deploys automatically.

### Tags

Use: `nemux`, `slothclash`, `clashfest`, `swissknife`, `zeroluck`, `release`

## Automatic release posts

`.github/workflows/sync-releases.yml` runs every 6 hours (and on manual dispatch): it checks GitHub releases of SlothClash, ClashFest, SwissKnife-for-MS-Graph and ZeroLuck via `scripts/sync-releases.ts`, creates a post for each new release (refreshing `src/content/stats.json` along the way), commits, and triggers the Pages deploy. Without a new release nothing is committed, except once a week, when the stats are refreshed anyway (this also stops GitHub from switching the schedule off after 60 quiet days). If the stats request fails, the posts still go out. The numbers on the site are fresher than the file: `deploy.yml` fetches them before every build and rebuilds the site every 3 hours, without a commit. To refresh the file by hand: `pnpm tsx scripts/sync-releases.ts --stats`. Manually written posts are never touched — a release is skipped if a post folder with its slug already exists.

## Languages

English is the default, Russian lives under `/ru/` and Chinese under `/zh/`. Posts are English only.

- Texts: `src/i18n/en.ts`, `ru.ts`, `zh.ts`. A key missing in one language fails `pnpm check`.
- English project texts stay in `src/content/projects`; their translations are `projectText` in `ru.ts` and `zh.ts`. If you add a feature or a screenshot, add its translation too, or the build stops with a message that says which one is missing.
- Translated pages: `src/pages/[...locale]/` (home, projects, `/start`, `/desync`).

## Production build

```bash
pnpm build
pnpm preview
```

## Deploy

Push to `main` on `Nemu-x/nemux-pages`. GitHub Pages must use **GitHub Actions** as the source (Settings → Pages → Build and deployment → Source: GitHub Actions).

The custom domain `nemux.dev` is set in the same place; its DNS lives in Cloudflare.

## Configuration

- Site identity and nav: `src/config.ts`
- Purple accent theme: `src/styles/nemux-theme.css`
- Site address: `SITE.website` and `SITE.base` in `src/config.ts`

## Projects

Edit `src/content/projects/<name>/index.mdx` to update a project card and its page. The folder name in lowercase is the project id: posts tagged with it and `release` show up as that project's releases.
