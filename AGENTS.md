<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Portfolio Website

Personal portfolio for **Joseph Duron Jr.** Dark aesthetic with a sticky header
and experience timeline while the Projects column scrolls. On small screens the
experience timeline stacks above the projects list. Content lives in
`lib/data.ts`.

## Stack

- Next.js 16 (App Router, TypeScript, Turbopack)
- Tailwind CSS v4 (`@import "tailwindcss"` + `@theme` tokens in `app/globals.css`)
- Static page; the client JS is `components/AccentPicker.tsx` and the
  `InlineScript` helper.
- Accent picker: visitors choose from the list in `lib/accents.ts` (terminal
  green is the default; the rest are signature colors of popular terminal
  themes). The choice persists to `localStorage`, sets
  `data-accent` on `<html>`, and an inline script in `app/layout.tsx` applies it
  before paint. To add one, add its name and label to `lib/accents.ts` plus an
  `--accent-*` value and `html[data-accent]` rule in `app/globals.css`.
- Dark only: there is no light mode or theme toggle. Color tokens live in
  `@theme` in `app/globals.css`, accent values in the `html` rule below it.

## Commands

- `npm run dev` — start the dev server (http://localhost:3000)
- `npm run build` — production build (also type-checks)
- `npm run lint` — ESLint

## Conventions

- **Content lives in `lib/data.ts`.** Edit profile copy, links, and experience
  there — do not hardcode content inside components.
- **Projects come from GitHub**, not `lib/data.ts`. `lib/github.ts` exposes
  `getRepos()` (cached via `use cache` + `cacheLife("hours")` +
  `cacheTag("repos")`), which fetches public, non-fork, non-archived repos for
  `GITHUB_USERNAME` (default `zenthiccc`), ranked by `lib/rank.ts`. On any failure
  it falls back to the committed `lib/repos.snapshot.json`, refreshed by
  `scripts/snapshot-repos.mjs` (`npm run snapshot:repos`, also runs on
  `prebuild`). Optional `GITHUB_TOKEN` env var raises the API rate limit.
- **Project order** is a score computed in `lib/rank.ts`: live demo, recent
  pushes, `focusKeywords` matches (`lib/data.ts`), stars, description, active
  time span, and topics. Coursework, practice, and profile repos lose points but
  stay listed. Ties go to the newest push. The snapshot fallback is ranked too.
- **Language icons** in the Projects meta line come from `simple-icons` via
  `components/LanguageIcon.tsx`, rendered inline as brand-colored SVGs
  (server-rendered, no client JS). The map covers ~100 common GitHub languages
  and matches exact names first, then a normalized (case/space/punctuation
  insensitive) key. Genuinely unmapped languages fall back to the plain name —
  add new mappings to `icons` in that file.
- Components live in `components/`. Presentational only; they read from
  `lib/data.ts`.
- Typography: terminal look. JetBrains Mono for all text, VT323
  (`font-display`) for the name and section headings. VT323 has a single weight
  and a small x-height: do not bold it, and size it up. The header,
  Projects, and Work Experience each sit in a `TerminalWindow` (title bar with
  macOS-colored dots and a path); the two lists use `TerminalSection`, which adds
  the `>` prompt heading. Both live in `components/TerminalWindow.tsx`. The
  experience window is capped to the viewport on `lg` and scrolls inside itself
  only when the screen is too short for it.
- The social preview (`app/opengraph-image.tsx`) mirrors the header window. It
  cannot read CSS variables or `next/font` files, so it keeps its own copy of the
  colors and loads TTFs from `assets/`.
- Experience renders as a timeline (accent dots on a left rule), not cards.
- Sticky layout: the page scrolls normally (so the wheel works over any part
  of the page) while the header (`lg:sticky lg:top-0`) and experience column
  (`lg:sticky lg:top-43`) stay pinned. The header wrapper has an opaque
  background and vertical padding, so projects disappear behind it with a small
  gap. Section title bars are sticky too (`top-0`, `lg:top-43`), so each window
  stays labeled while its content scrolls. The `top-43` offsets, the experience
  window's `max-h`, and `scroll-padding-top` in `globals.css` all assume the
  header's 172px height; update them together. Do not reintroduce a full-height
  `overflow-hidden` shell — a `flex-1` there overrides `h-screen` and makes the
  whole page grow.
- Company logos are static assets in `public/logos/`; each `Experience` entry
  references one via `logo.src`. Swap the files to update a logo — no code
  change needed if filenames stay the same.
- Styling uses Tailwind utility classes with the theme tokens below. Avoid
  ad-hoc hex values; add a token instead.
- No comments in code unless they explain non-obvious behavior.

## Theme tokens (`app/globals.css`)

| Token                     | Value     | Use                                   |
| ------------------------- | --------- | ------------------------------------- |
| `--color-background`      | `#000000` | page background                       |
| `--color-surface`         | `#0a0a0a` | window title bars, raised surfaces    |
| `--color-border`          | `#1f2937` | hairlines, window borders             |
| `--color-foreground`      | `#ededed` | primary text                          |
| `--color-muted`           | `#9ca3af` | secondary text, dates                 |
| `--color-accent`          | `#33ff33` | default; follows the accent picker    |
| `--color-window-close`    | `#ff5f57` | red window dot                        |
| `--color-window-minimize` | `#febc2e` | yellow window dot                     |
| `--color-window-zoom`     | `#28c840` | green window dot                      |

## Status

See `progress.md` for the current state and open items.

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
