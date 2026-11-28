# Spot On Grub — Website Handoff Document

**Project:** Spot On Grub Catering
**Domain:** https://spotongrub.com (also https://www.spotongrub.com)
**Business:** BBQ & comfort food catering based in Tallahassee, FL
**Tagline:** "Catering that is Spot On, Grub that is Unforgettable — A Real Eating Experience"

---

## 1. Project Overview

A premium, editorial-style marketing website for **Spot On Grub**, a Tallahassee-based BBQ and Southern comfort food catering business. The site presents catering packages, services, the company story, and a contact channel. Booking is handled via an external Google Form; general questions route to a pre-filled email.

The aesthetic is a bright, casual-yet-refined look: white/light-gray backgrounds, gold (`#c9a84c` / `#f0d78c`) accents, dark text, and the brand logo used as a recurring background motif. A custom preloader, parallax floating elements, page transitions, and a cinematic smoke effect on the hero add motion.

---

## 2. Tech Stack

| Layer | Technology |
|------|-----------|
| Framework | React 18 + TypeScript |
| Build | Vite 5 |
| Styling | Tailwind CSS 3 (HSL design tokens in `src/index.css`) |
| Routing | react-router-dom 6 (`BrowserRouter`) |
| Animation | framer-motion 13 |
| SEO | react-helmet-async (`SEOHead` component) |
| UI primitives | shadcn/ui (Radix-based) in `src/components/ui/*` |
| Icons | lucide-react |
| Fonts | DM Serif Display, Fira Sans, Great Vibes (Google Fonts) |

**No backend.** The site is fully frontend. The contact form does not submit anywhere (see §9 Known Issues). Booking is an external Google Form link.

---

## 3. Routes & Pages

Defined in `src/App.tsx`. All routes are wrapped in `<PageTransition>` for fade/slide transitions.

| Route | Page file | Purpose |
|------|-----------|---------|
| `/` | `src/pages/Index.tsx` | Home — hero, marquee, story snippet, FAQ |
| `/our-story` | `src/pages/OurStory.tsx` | Full company history write-up |
| `/menus` | `src/pages/Menus.tsx` | Catering packages: BBQ, Morning Grub, Grub by Request |
| `/services` | `src/pages/Services.tsx` | Event types catered (5 categories) |
| `/contact` | `src/pages/Contact.tsx` | Contact info, map, contact form |
| `*` | `src/pages/NotFound.tsx` | 404 (noindex) |

The Events page was removed earlier in the project (no longer routed).

---

## 4. Design System

### Color Tokens (`src/index.css`)
All tokens are raw HSL channel values; `tailwind.config.ts` wraps them as `hsl(var(--token))`.

| Token | Value | Usage |
|------|-------|-------|
| `--background` | `0 0% 98%` | Page background (near-white) |
| `--foreground` | `0 0% 10%` | Body text (near-black) |
| `--card` | `0 0% 100%` | Card surfaces (white) |
| `--primary` | `44 70% 50%` | Gold accent (`#c9a84c` family) |
| `--primary-foreground` | `0 0% 100%` | Text on gold |
| `--secondary` | `0 0% 94%` | Light gray |
| `--muted` | `0 0% 90%` | Muted surfaces |
| `--border` | `0 0% 85%` | Borders |
| `--radius` | `0rem` | Sharp corners (no rounding) |

> Note: The `.dark` class duplicates the light values — the site is effectively light-mode only. The original Noir & Gold dark theme was replaced with the brighter casual theme per client request.

### Fonts (`tailwind.config.ts` + `index.html`)
| Tailwind class | Font | Usage |
|---------------|------|-------|
| `font-sans` | Fira Sans | Body text |
| `font-serif` | DM Serif Display | Headings, buttons, package names |
| `font-cursive` | Great Vibes | Selected headings only (Our Story, FAQ, Spot On Menus, Our Services, Get in Touch) |

Fonts loaded via Google Fonts `<link>` in `index.html`.

### Texture
`.bg-noise` — a fixed, low-opacity overlay using the logo image tiled as a subtle texture across all pages (defined in `src/index.css`).

---

## 5. Components

| File | Purpose |
|------|---------|
| `src/components/SEOHead.tsx` | Reusable `<Helmet>` wrapper for title, description, canonical, OG/Twitter, JSON-LD. Used at top of every page. |
| `src/components/Preloader.tsx` | 3.5s intro: gold circle draws around the logo, logo reveals via clip-path. Locks scroll while loading. |
| `src/components/PageTransition.tsx` | framer-motion fade/slide wrapper for route changes. |
| `src/components/NavLink.tsx` | react-router NavLink wrapper (currently unused by pages — pages use raw `<a>` tags). |
| `src/components/ui/*` | shadcn/ui component library (button, input, textarea, accordion, select, etc.) |

> **Note:** Navigation is duplicated inline in every page (not a shared component). Each page renders its own `<nav>` and mobile menu. If you add/remove a nav link, you must update it in **all 5 page files** (Index, OurStory, Menus, Services, Contact). A shared `Nav`/`Footer` component would be a good refactor.

---

## 6. Page-by-Page Details

### Home (`src/pages/Index.tsx`)
- **Preloader** (logo draw animation)
- **Hero**: modern kitchen background image with dark gray overlay + cinematic smoke effect; large logo; headline "Catering that is **Spot On** (gold, cursive, black outline, animated white circle), Grub that is Unforgettable"; subtext "Award-winning BBQ and comfort food catered for those who demand the extraordinary."
- **Marquee**: gold band scrolling "A Real Eating Experience ✦"
- **Our Story snippet**: short version with "Read More" button → `/our-story`; two parallax images (BBQ ribs, side dishes)
- **FAQ**: 5 questions (accordion)
- **Foreground parallax**: floating rosemary/spice/ember SVG elements (scroll-linked)
- **Footer**: logo, social icons (placeholder `#` links), copyright

### Our Story (`src/pages/OurStory.tsx`)
Full narrative: Chef Jeff's BBQ (1994) → Mr. T's BBQ (1998) → Spot On Grub. Includes "A Real Eating Experience" callout, commitment checklist (freshly prepared food, bold homemade flavors, reliable catering service).

### Menus (`src/pages/Menus.tsx`)
Three sections rendered as cards:
1. **BBQ** — Classic / Master Pit / Premium packages (cost ranges, includes, delivery, beverage)
2. **Morning Grub** — Morning Meeting / Executive Breakfast / Spot On Brunch packages (starting-at pricing)
3. **Grub by Request** — Custom catering, à la carte, seasonal grub (no fixed packages)
- Each BBQ/Morning section: optional serving staff note, disclaimer, "Ask a question" email link
- Bottom CTA: "Ask a Question" → `mailto:info@spotongrub.com`

### Services (`src/pages/Services.tsx`)
Five event categories with images:
1. Private Celebrations
2. Corporate Events
3. Family Reunions
4. Church Events
5. Sporting Events
- Bottom CTA: "Ask a Question" → email
- **Images are AI-generated** (diverse groups). See §9.

### Contact (`src/pages/Contact.tsx`)
- Contact info: Tallahassee, FL; **850-273-8892**; **info@spotongrub.com**
- Embedded Google Map of Tallahassee (grayscale/inverted filter to match theme)
- Contact form: Name, Email, Phone (optional), Message → **Submit** button (currently `e.preventDefault()`, does not send)

### 404 (`src/pages/NotFound.tsx`)
Simple 404 with `noIndex`.

---

## 7. External Integrations & Links

| What | Where | Value |
|------|-------|-------|
| Booking (intake form) | All "Book With Us" buttons | `https://forms.gle/AiGoyA3QxQCAnHXc7` (opens new tab) |
| General questions | "Ask a Question" buttons | `mailto:info@spotongrub.com?subject=Question%20for%20Spot%20On%20Grub` |
| Phone | Contact page | `850-273-8892` |
| Map | Contact page | Google Maps embed (Tallahassee) |
| Social | Footer (all pages) | Instagram, Facebook, Twitter — **all `href="#"` placeholders** |

---

## 8. SEO Setup

- **`SEOHead` component** (`src/components/SEOHead.tsx`) sets title, description, canonical, OG, Twitter, and optional JSON-LD per page.
- **`index.html`** still contains static title/description/OG/Twitter tags (duplicates of what SEOHead sets). These were flagged for removal in a prior task but remain — see §9.
- **`public/sitemap.xml`** — lists 5 routes. Uses placeholder `https://YOURDOMAIN.com`.
- **`public/robots.txt`** — allows all bots, points to sitemap at `https://YOURDOMAIN.com/sitemap.xml`.
- **Canonical URLs** in all pages use `https://YOURDOMAIN.com/...` placeholder.
- **Favicon** — uses the brand logo PNG (`6a3bf299434307ecf75881ed.png`).
- **OG image** — generated social preview image.

---

## 9. Known Issues, Placeholders & Pre-Production Checklist

> ⚠️ **These must be addressed before going to production.**

### Domain / SEO (HIGH priority)
- [ ] **Replace `https://YOURDOMAIN.com`** with the real domain (`https://spotongrub.com`) in:
  - `public/sitemap.xml` (5 URLs)
  - `public/robots.txt` (sitemap reference)
  - All `canonical` props in `Index.tsx`, `OurStory.tsx`, `Menus.tsx`, `Services.tsx`, `Contact.tsx`
- [ ] **`index.html` duplicate meta tags**: title, description, og:*, twitter:* are set both in `index.html` AND via `SEOHead` (react-helmet-async). Remove the static ones from `index.html` `<head>` to avoid duplicates when pre-rendering. Keep only charset, viewport, favicon, font links, and `<title>` fallback.
- [ ] Verify the generated OG/social preview image URL is stable and accessible.

### Forms (HIGH priority)
- [ ] **Contact form does not submit.** `onSubmit={(e) => e.preventDefault()}` — no backend, no email send. Wire it to an email service, form backend, or redirect to the Google Form.
- [ ] **"Book With Us"** relies on the external Google Form (`forms.gle/AiGoyA3QxQCAnHXc7`). Ensure the form owner keeps this link live and that intake form fields match the package info on the site.

### Placeholders (MEDIUM priority)
- [ ] **Social media links** are `href="#"` in every footer. Replace with real Instagram/Facebook/Twitter URLs (or remove icons if not used).
- [ ] **Services page images** are AI-generated. Client mentioned wanting real photos eventually; current AI images are diverse/multi-ethnic per request.
- [ ] **Events page was removed.** Client may want to re-add it later with real event photos (weddings, reunions, church events, corporate). Route + `Events.tsx` were deleted.
- [ ] **Owner cards** ("Meet the Owners" — Todd Sanders & Jada Sanders) were on an earlier About section. Confirm whether they should be re-added to the Our Story page; they were removed during the casual redesign.
- [ ] **FAQ answers** are client-customized but client noted they may still be refining responses.

### Branding / Content
- [ ] Some footer `alt` attributes still say "Luxe Catering Logo" (legacy) — should be "Spot On Grub Logo". Found in `Services.tsx`, `Contact.tsx`, `Menus.tsx`, `Preloader.tsx`.
- [ ] `SEOHead` default OG image (`SEOHead.tsx` line 22) points to a `vibe.filesafe.space` URL — verify it persists in production.
- [ ] `.bg-noise` texture uses the logo PNG tiled — confirm this is intentional (it's subtle, opacity ~0.03).

### Code Quality / Refactor Opportunities
- [ ] **Navigation & footer are duplicated in every page** (5 copies). Extract into shared `<SiteHeader>` and `<SiteFooter>` components to avoid drift.
- [ ] **Pages use raw `<a href>` for internal links** instead of react-router `<Link>`/`<NavLink>`. This causes full page reloads and breaks SPA transitions. `src/components/NavLink.tsx` exists but is unused.
- [ ] **`Preloader` runs on Home and Contact only** (not on OurStory, Menus, Services). Inconsistent — consider making it global in `App.tsx` or removing from sub-pages.
- [ ] **`bg-noise`** is rendered per-page; could be a single fixed element in `App.tsx`.
- [ ] `src/components/CustomCursor.tsx` and `src/components/Magnetic.tsx` were removed from use but may still exist as files — safe to delete if unused.

### Performance
- [ ] Hero background and Services images are large PNGs from `vibe.filesafe.space`. Consider compressing/converting to WebP.
- [ ] Foreground parallax (8 animated SVG elements on Home) uses scroll-linked transforms — fine on desktop, test on low-end mobile.

---

## 10. Key Assets (Logo & Images)

| Asset | URL | Used for |
|-------|-----|----------|
| Logo (dark/primary) | `https://assets.cdn.filesafe.space/Nr3DCV6eQ1aDpAfy2BXv/media/6a3bf09d0cd3954cb2121080.png` | Preloader, hero logo |
| Logo (header/footer) | `https://assets.cdn.filesafe.space/Nr3DCV6eQ1aDpAfy2BXv/media/6a3bf299434307ecf75881ed.png` | Nav, footer, favicon, bg-noise |
| Hero kitchen bg | `https://vibe.filesafe.space/.../4c0bce87-...png` | Home hero |
| BBQ ribs | `.../6a41a744c492ddc24ce19a71.jpg` | Home story snippet |
| Side dishes | `.../6a41a73fc408020f97169e57.jpg` | Home story snippet |
| Services images (5) | `vibe.filesafe.space/...` | Services page (AI-generated, diverse) |
| OG/social preview | `vibe.filesafe.space/...` | SEO meta |

> All image assets are hosted on external CDNs (`assets.cdn.filesafe.space`, `vibe.filesafe.space`). Confirm these URLs remain accessible in production, or migrate to local `/public` assets.

---

## 11. Content Reference

### Menu Packages (source of truth — `src/pages/Menus.tsx`)

**BBQ Packages** (15 guest minimum):
- **Classic** — $16.99–$19.99/pp — 1 meat, 2 sides, rolls/buns, BBQ sauce, disposable dinnerware — Food Only drop-off — Beverage not included
- **Master Pit** — $22.99–$28.99/pp — 2 meats, 3 sides, rolls/buns, BBQ sauce, 1 beverage (tea OR lemonade), disposable dinnerware — disposable buffet setup
- **Premium** — $31.99–$41.99/pp — 3 meats, 4 sides, dessert, rolls/buns, BBQ sauce, tea AND lemonade, disposable dinnerware — formal buffet setup
- Optional on-site serving staff (additional fee) — all packages
- Meat upgrades available for additional cost
- Disclaimer: Cost may vary based on market price

**Morning Grub Packages:**
- **Morning Meeting** — from $12.99/pp — eggs, bacon or sausage, potatoes or grits, biscuits, coffee — Food Only
- **Executive Breakfast** — from $17.99/pp — eggs, bacon & sausage, potatoes, grits, biscuits, fruit, coffee, OJ — disposable buffet setup
- **Spot On Brunch** — from $22.99/pp — eggs, bacon & sausage, potatoes, grits, chicken & waffles, biscuits, pastries, fruit, coffee, OJ — formal buffet setup
- Optional on-site serving staff (additional fee)

**Grub by Request:** Custom catering, à la carte, seasonal grub — pricing varies; submit a request.

### Services (5 categories)
Private Celebrations · Corporate Events · Family Reunions · Church Events · Sporting Events

### FAQ (5 questions)
1. How far in advance should I book? — Large: 1–2 months; small: 2–4 weeks
2. Do you provide full staff? — Yes
3. Dietary restrictions? — Yes, alternatives available
4. Minimum guest count? — Small: 15–20; Large: 50
5. Other food options? — Yes, inquire about unlisted items

---

## 12. Build & Run

```bash
# Install
bun install   # or npm install

# Dev
bun run dev   # or npm run dev

# Build
bun run build # or npm run build

# Preview build
bun run preview
```

No environment variables required. No `VITE_*` vars are used.

---

## 13. File Map (key files)

```
index.html                     # Static shell, fonts, favicon, (duplicate meta — see §9)
public/
  sitemap.xml                  # 5 routes (placeholder domain)
  robots.txt                   # bots + sitemap ref (placeholder domain)
  placeholder.svg
src/
  App.tsx                      # Router + HelmetProvider + AnimatePresence
  main.tsx                     # Entry
  index.css                    # Design tokens (HSL), .bg-noise
  components/
    SEOHead.tsx                # Per-page meta via react-helmet-async
    Preloader.tsx              # Logo draw intro
    PageTransition.tsx         # Route fade/slide
    NavLink.tsx                # (unused)
    ui/*                        # shadcn/ui library
  pages/
    Index.tsx                  # Home
    OurStory.tsx               # /our-story
    Menus.tsx                  # /menus
    Services.tsx               # /services
    Contact.tsx                # /contact
    NotFound.tsx               # 404
tailwind.config.ts             # Fonts, colors, container, animations
```

---

## 14. Quick Wins for the Next Developer

1. **Extract shared Nav + Footer** into components (biggest maintainability win).
2. **Switch internal `<a href>` to react-router `<Link>`** to restore SPA navigation.
3. **Replace `YOURDOMAIN.com`** globally with `https://spotongrub.com`.
4. **Remove duplicate meta tags from `index.html`** (keep only SEOHead-driven ones).
5. **Wire the contact form** to a real submission endpoint.
6. **Replace social `#` links** with real profiles.
7. **Fix legacy `alt="Luxe Catering Logo"`** → "Spot On Grub Logo".

---

*Handoff prepared 2026-11-28. Site is feature-complete per client's latest requests; pending items above are content/domain/form-wiring tasks.*
