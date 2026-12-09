# Abdelrhman Mohamed Portfolio

<p align="center">
  <img src="./assets/Screenshot.png" alt="Portfolio Preview" width="100%" />
</p>

<p align="center">
  A bilingual (EN/AR), time-aware developer portfolio built with <strong>Next.js 16</strong>, <strong>React 19</strong>, <strong>TypeScript</strong>, and <strong>Tailwind CSS 4</strong>.
</p>

<p align="center">

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38BDF8?logo=tailwindcss&logoColor=white)
![Architecture](https://img.shields.io/badge/Architecture-Layer--Based-blueviolet)

</p>

## Live Demo

**Website:** https://abdelrhman.online

## Overview

A personal developer portfolio designed around an interactive Alexandria skyline that shifts across four time-of-day themes based on the visitor's local clock. Built with full English and Arabic (`RTL`/`LTR`) support, horizontal section navigation, and an automated GitHub-powered Case Study pipeline that turns repository READMEs into structured project pages.

## Features

- **Bilingual Support (EN/AR):** Full internationalization with `next-intl`, automatic RTL/LTR layout mirroring, and localized routes (`/en`, `/ar`).
- **Time-Based Theme System:** Automatically adapts colors, sky gradients, starfield, and city lights across 4 themes (`sunrise`, `day`, `sunset`, `night`) based on the visitor's local time.
- **Interactive Alexandria Skyline:** Custom desktop and mobile SVG skylines (Bibliotheca Alexandrina, Corniche lamps, Stanley Bridge, Qaitbay Citadel) with pure-CSS `:has()` hover/focus lighting triggers.
- **Horizontal Section Navigation:** Full-viewport (`min-h-svh`) shell with horizontal scroll-snap across 4 sections (`about`, `projects`, `tech-stack`, `contact`), fine-pointer wheel-to-horizontal stepping, and a CSS Scroll-Driven progress bar.
- **Dynamic GitHub Projects & Case Studies:** Fetches featured repositories via Octokit and renders each project's `README.md` at `/projects/[slug]` with automated noise stripping, Shiki dual-theme syntax highlighting, and a scroll-spy Table of Contents.
- **Protected Contact Form:** Powered by Next.js Server Actions, Zod validation, Resend email delivery, HTML escaping, and IP-based rate limiting in `proxy.ts`.
- **SEO & Accessibility:** Metadata API, Open Graph, Twitter Cards, JSON-LD (`Person` & `WebSite`), dynamic `sitemap.xml`, `robots.txt`, `manifest.ts`, and `prefers-reduced-motion` support.

## Tech Stack

- **Frontend:** Next.js 16 (App Router, Turbopack), React 19, TypeScript 5, Tailwind CSS 4, `next-intl`, Lucide React, React Icons, `@svgr/webpack`
- **Content & Markdown:** `react-markdown`, `remark-gfm`, `rehype-pretty-code`, Shiki
- **Backend & Integrations:** Next.js Server Actions, Octokit (GitHub REST API), Resend, Zod
- **Quality & Testing:** Biome, Lefthook, Playwright, Lighthouse CI

## Architecture

The codebase follows a **Layer-Based Architecture** to keep external integrations, domain logic, and UI presentation decoupled:

```text
User
 │
 ▼
React Components (app/, components/)
 │
 ▼
Server Actions & Proxy (lib/actions/, proxy.ts)
 │
 ▼
Services Layer (lib/services/)
 │
 ▼
Repository Layer (lib/repositories/)
 │
 ▼
GitHub REST API / Resend API
```

### Key Architectural & Performance Decisions

- **FOUC-Free Time-Based Themes (`data-theme`):** `ThemeProvider` (`providers/theme-provider.tsx`) syncs `data-theme` (`sunrise`, `day`, `sunset`, `night`) every minute based on local hours, paired with a minimal blocking script in `app/[locale]/layout.tsx` to set the attribute before first paint.
- **Hybrid Horizontal Scroll (`HorizontalScroll`):** Combines native CSS `scroll-snap-type: x mandatory` with a `pointer: fine` wheel handler that steps cleanly between sections while respecting nested vertical scroll containers and RTL direction. Active section tracking runs via `IntersectionObserver` (`threshold: 0.6`).
- **CSS-First Animations:**
  - `ScrollProgressBar` uses **CSS Scroll-Driven Animations** (`scroll-timeline` / `animation-timeline`) animating GPU-composited `transform: scaleX()`, with a CSS `transition` fallback for browsers without scroll-timeline support.
  - Skyline lamp and citadel glow effects are driven entirely by CSS `:has()` selectors without JavaScript event listeners.
- **Case Study README Pipeline (`lib/services/readme.service.ts`):** Raw GitHub READMEs are parsed to strip badges, hero noise, and developer-only sections (e.g., Installation, Environment Variables, License), rewrite relative image paths to `raw.githubusercontent.com`, and extract `h1`–`h3` headings for the sticky `TableOfContents`.
- **Edge/Proxy Rate Limiting (`proxy.ts`):** Applies an IP-based rate limit (5 requests/minute) to `/api/*` and Next.js Server Action `POST` requests before delegating locale routing to `next-intl`.

## Dynamic Featured Projects

Repositories are fetched from GitHub via `lib/repositories/github.repository.ts` and filtered in `lib/services/github.service.ts` (revalidated every hour):

- Only repositories tagged with a `portfolio-order-<n>` topic (e.g., `portfolio-order-1`, `portfolio-order-2`, `portfolio-order-3`) are displayed, sorted ascending by `<n>`.
- All other repository topics are rendered as technology badges.
- Project thumbnails are resolved from `assets/Screenshot.png` on the repository's default branch (`HEAD`).
- Clicking **Case Study** opens `/[locale]/projects/[slug]`, rendering the cleaned repository `README.md`.

## Folder Structure

```text
app/
 ├── [locale]/
 │   ├── projects/[slug]/page.tsx
 │   ├── layout.tsx
 │   └── page.tsx
 ├── globals.css
 ├── manifest.ts
 ├── robots.ts
 └── sitemap.ts
assets/                  # Desktop & mobile Alexandria skyline SVGs, preview screenshot
components/
 ├── layout/             # Header, Footer, MobileMenu, HorizontalScroll, SkyStars, ScrollProgressBar
 ├── main/               # MainContent, SkylineBg
 ├── projects/           # ProjectHero, ReadmeRenderer, TableOfContents
 └── sections/           # About, Projects, ProjectCard, TechStack, Contact
constants/               # Section IDs & progress mappings
i18n/                    # next-intl routing, request config, navigation helpers
lib/
 ├── actions/            # contact.actions.ts (Server Actions)
 ├── repositories/       # github.repository.ts (Octokit)
 ├── services/           # github.service.ts, readme.service.ts, email.service.ts
 └── validations/        # contact.schema.ts (Zod)
messages/                # en.json, ar.json
providers/               # ThemeProvider, ScrollProgressProvider
public/                  # Static assets (og-image, hero, cv)
types/                   # Shared TypeScript interfaces
proxy.ts                 # Rate limiting & next-intl routing
```

## Roadmap

- **Dynamic Tech Stack via GitHub:** Move the static `TECH_CATEGORIES` in `components/sections/tech-stack-section.tsx` to a dedicated GitHub repository `README.md` so technologies can be updated without redeploying.

## Environment Variables

Create a `.env.local` file in the root directory:

```env
GITHUB_USERNAME=your_github_username
GITHUB_TOKEN=your_github_token
RESEND_API_KEY=your_resend_api_key
MY_EMAIL=your_email@example.com
```

## Getting Started

```bash
git clone [https://github.com/abdelrahmanmohamed-web/portfolio.git](https://github.com/abdelrahmanmohamed-web/portfolio.git)
cd portfolio
npm install
npm run dev
```

### Useful Scripts

| Script               | Description                                |
| -------------------- | ------------------------------------------ |
| `npm run dev`        | Start development server                   |
| `npm run build`      | Create production build                    |
| `npm run check`      | Run Biome format & lint checks             |
| `npm run test:e2e`   | Run Playwright end-to-end tests            |
| `npm run lighthouse` | Run Lighthouse CI audits (`/en` and `/ar`) |

## Author

**Abdelrhman Mohamed** — Full-Stack Developer

- **Portfolio:** https://abdelrhman.online
- **GitHub:** https://github.com/abdelrahmanmohamed-web
- **LinkedIn:** https://www.linkedin.com/in/abdelrhman-mohammad-683632337
