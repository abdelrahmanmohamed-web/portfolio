# 💼 Abdelrhman Mohamed Portfolio

<p align="center">
  <img src="./assets/Screenshot.png" alt="Portfolio Preview" width="100%" />
</p>

<p align="center">
  A modern, responsive developer portfolio built with <strong>Next.js 16</strong>, <strong>React 19</strong>, <strong>TypeScript</strong>, and <strong>Tailwind CSS 4</strong>.
</p>

<p align="center">

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38BDF8?logo=tailwindcss&logoColor=white)
![Architecture](https://img.shields.io/badge/Architecture-Layer--Based-blueviolet)

</p>

---

## 🌐 Live Demo

**Website:** https://abdelrhman.online

---

# ✨ Features

- 🎨 Modern responsive UI
- 🏗 Layer-Based Architecture
- 📱 Mobile-first design
- 🚀 Dynamic featured projects fetched directly from GitHub
- 📧 Contact form powered by Next.js Server Actions
- ✅ Server-side validation with Zod
- 📩 Email delivery using Resend
- 🔍 Complete SEO optimization
- 🌍 Open Graph & Twitter Cards
- 📄 JSON-LD Structured Data
- 🤖 Robots.txt & Sitemap
- ⚡ Fast performance with Next.js App Router

---

# 🛠 Tech Stack

- **Frontend:** Next.js 16, React 19, TypeScript, Tailwind CSS 4, `next-intl` (EN/AR), Framer Motion, GSAP, Lenis, Lucide React, React Icons
- **Backend & Logic:** Next.js Server Actions, Resend, GitHub REST API (Octokit), Zod
- **Quality & Testing:** Biome, Playwright, Lighthouse CI

---

# 🏗 Architecture

This project follows a **Layer-Based Architecture** to separate responsibilities and keep the codebase scalable and maintainable.

```
                 User
                   │
                   ▼
             React Components
                   │
                   ▼
            Next.js Server Actions
                   │
                   ▼
               Services Layer
                   │
                   ▼
            Repository Layer
                   │
                   ▼
        GitHub API / Resend API
```

### Layers

### Components

Responsible for the presentation layer and user interface.

```
components/
```

---

### Actions

Handle user interactions and server-side form submissions.

```
lib/actions/
```

---

### Services

Contain business logic and transform data before it reaches the UI.

```
lib/services/
```

---

### Repositories

Responsible for communicating with external APIs.

```
lib/repositories/
```

---

### Data

Static application data.

```
data/
```

---

### Constants

Shared constants used throughout the application.

```
constants/
```

---

### Types

Shared TypeScript interfaces.

```
types/
```

---

## ⚡ Architecture & Performance Decisions

- **Native CSS Scroll Snap over JS `wheel` Hijacking:** Horizontal section navigation uses `scroll-snap-type: x mandatory` (`scroll-behavior: auto`) with `scroll-snap-align: start` instead of non-passive `wheel` event listeners (`{ passive: false }`). This avoids blocking the browser compositor thread, preserves native trackpad inertia and mobile touch gestures, and allows natural vertical scrolling (`overflow-y: auto`) inside each `100dvh` section.
- **`IntersectionObserver` over `scroll` Event Listeners:** Active section tracking uses `IntersectionObserver` with the horizontal container passed as `root` and `threshold: 0.6`. This avoids continuous scroll-event callbacks and layout thrashing, keeping work off the main thread.
- **GPU-Composited `transform: scaleX()` Progress Bar:** The section progress bar animates `transform: scaleX()` with `transform-origin: left` instead of mutating `width`, keeping animations on the GPU Composite stage without triggering layout reflow or repaint. It is built with a standard `<div>` carrying `role="progressbar"`, `aria-valuemin={0}`, `aria-valuemax={100}`, and `aria-valuenow` for full accessibility.
- **`@gsap/react` (`useGSAP`) over `useEffect` (Legacy / Rollback to Native CSS):** Initially, animations such as `ScrollProgressBar` were implemented with GSAP (`@gsap/react` using `useGSAP` for automatic tween cleanup in React 19 Strict Mode). To optimize performance, eliminate main-thread JS tween loops, reduce client bundle overhead, and keep animations on the browser rendering pipeline's GPU compositor stage, we are rolling back from GSAP to native CSS—using **CSS Scroll-Driven Animations** (`scroll-timeline` / `animation-timeline`) for continuous scroll progress with a **CSS `transition`** fallback via `@supports not (animation-timeline: scroll())`, alongside CSS transitions for UI state changes (`gsap` remains installed in `package.json` for potential complex timelines if ever needed).
- **Single Animation Library (Removed `motion`):** Removed the `motion` package to standardize on GSAP (`@gsap/react`), avoiding redundant bundle overhead and cognitive context-switching across multiple animation APIs.

---

# 🚀 Dynamic Featured Projects

Featured projects are fetched dynamically from the GitHub API.

Only repositories containing a topic like:

```
portfolio-order-1
portfolio-order-2
portfolio-order-3
```

will be displayed.

The order number determines the display order.

Any additional GitHub topics are automatically rendered as technology badges.

---

# 📬 Contact Form

The contact section includes:

- Next.js Server Actions
- Zod Validation
- Resend Email API
- HTML Escaping
- Loading State
- Success/Error Handling

---

# 🔍 SEO

The portfolio includes:

- Metadata API
- Open Graph
- Twitter Cards
- JSON-LD
- Sitemap
- Robots.txt
- Web Manifest

---

# 📂 Folder Structure

```
app/
 ├── [locale]/
 │   ├── layout.tsx
 │   ├── page.tsx
 │   └── projects/[slug]/
 └── globals.css
components/
 └── layout/
     ├── header.tsx
     ├── footer.tsx
     └── horizontal-scroll.tsx
constants/
data/
i18n/
lib/
 ├── actions/
 ├── repositories/
 ├── services/
 └── validations/
messages/
providers/
 └── theme-provider.tsx
public/
types/
```

---

# 🧭 Architectural & Design Decisions

Key decisions made while building the new architecture and UI:

1. **Strict Logic / UI Separation**
   - Data fetching (`lib/repositories/`), domain mapping (`lib/services/`), and form validation/actions (`lib/validations/`, `lib/actions/`) are kept completely independent of UI components so the presentation layer can be replaced without touching GitHub or email logic.

2. **Time-Based Scene System (`data-scene`)**
   - Instead of a manual theme toggle button, `ThemeProvider` (`providers/theme-provider.tsx`) automatically switches `data-scene` on `document.documentElement` based on the user's local clock (`switch`):
     - `dusk`: Sunrise (`05:00–06:59`) & Sunset (`17:00–18:59`)
     - `day`: Daytime (`07:00–16:59`)
     - `night`: Nighttime (`19:00–04:59`)
   - Placed in `providers/` (not `lib/services/`) because it manages React Context and browser DOM state, avoiding inline `dangerouslySetInnerHTML` scripts in `layout.tsx`.

3. **Scene Color Palette & Typography (`app/globals.css`, `app/[locale]/layout.tsx`)**
   - Base tokens (`--color-limestone`, `--color-teal`, `--color-night`, `--color-amber`, `--color-ink`, `--color-white`) map to semantic scene tokens (`--bg-page`, `--text-main`, `--accent`, `--nav-bg`, `--shadow-offset`, etc.) across `:root`, `html[data-scene="dusk"]`, and `html[data-scene="night"]`.
   - Fonts loaded via `next/font/google` on `<html>`: `Bricolage Grotesque` (`--font-bricolage`), `IBM Plex Sans Arabic` (`--font-arabic`), and `IBM Plex Mono` (`--font-mono`).
   - Base resets live inside `@layer base` without `!important` to preserve Tailwind v4 utility cascade.

4. **Fixed Shell with Horizontal Bilingual Scrolling (`h-dvh`)**
   - `<Header />` and `<Footer />` stay fixed at the top and bottom of the viewport (`h-dvh flex-col overflow-hidden`).
   - The middle `<HorizontalScroll />` container scrolls horizontally across **4 sections** (`hero` / Home, `projects`, `skills`, `contact`), converting vertical mouse wheel input (`deltaY`) to horizontal scroll and automatically reversing direction for Arabic (`RTL`) vs. English (`LTR`).

5. **Zero-JS Active/Focused Header Indicator**
   - The brand title is fixed as `Abdelrhman Mohamed`.
   - Section links use `.minimap-btn` with modern CSS (`scroll-target-group: auto` and `:is(:target-current, :focus-visible)`) to highlight the active/focused section with an amber box (`--color-amber`) and ink text (`--color-ink`) without JavaScript state.

---

# 🗺️ Future Updates (Next Version)

- **Dynamic Tech Stack from a Dedicated GitHub Repository:**
  - Currently, the **Tech Stack** section (`Frontend & UI`, `Tools & Workflow`, `Backend & Data`) is defined statically inside the codebase.
  - In the next version, the tech stack will be moved to a dedicated GitHub repository containing only a `README.md` file structured in the same category order (`Frontend & UI`, `Tools & Workflow`, `Backend & Data`).
  - Just like featured projects are fetched dynamically from GitHub, the portfolio will fetch and parse that repository's `README.md` via the GitHub API so the technologies can be updated anytime from GitHub without redeploying or editing application code.

---

# ⚙️ Environment Variables

Create a `.env.local` file.

```env
GITHUB_USERNAME=your_github_username
GITHUB_TOKEN=your_github_token

RESEND_API_KEY=your_resend_api_key

MY_EMAIL=your_email@example.com
```

---

# 📦 Installation

Clone the repository.

```bash
git clone https://github.com/your-username/portfolio.git
```

Move into the project.

```bash
cd portfolio
```

Install dependencies.

```bash
npm install
```

Start the development server.

```bash
npm run dev
```

Create a production build.

```bash
npm run build
```

---

# 👨‍💻 Author

**Abdelrhman Mohamed**

Frontend Developer

🌐 Portfolio  
https://abdelrhman.online

🐙 GitHub  
https://github.com/abdelrahmanmohamed-web

💼 LinkedIn  
https://www.linkedin.com/in/abdelrhman-mohammad-683632337
