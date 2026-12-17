# Cleaning & Maintenance Services - Greater Concepción (Portfolio Demo)

**Language / Idioma:** [Español](README.md) | **English**

Static landing page and interactive quote estimator for deep cleaning, post-construction finishing, and property maintenance services in Greater Concepción (Biobío Region, Chile).

**Live Demo:** [servicios-limpieza-concepcion.ashcrow13.workers.dev](https://servicios-limpieza-concepcion.ashcrow13.workers.dev)

> **Portfolio notice:** Conceptual demonstration project. Contact details, reference CLP price estimates, and gallery photos are illustrative examples.

## Tech Stack & Technical Decisions

- **Astro `^7.3.5` (SSG):** Static HTML generation with zero client-side framework runtime, local image optimization via `astro:assets` (responsive WebP), and static `sitemap.xml`.
- **Tailwind CSS `^4.3.3` (`@tailwindcss/vite`):** Typography tokens declared in `@theme` (`Fraunces` + `Plus Jakarta Sans`), clean editorial layout, and WCAG AA verified contrast.
- **Strict TypeScript + Testable Pure Logic:** Estimation math, CLP formatting, and WhatsApp message building isolated in `src/utils/cotizador.ts` and covered by native `node:test` unit tests.
- **Accessibility & Native Interactivity:** Gallery viewer built with native `<dialog>`, interactive controls with `aria-pressed` / `aria-live`, keyboard navigation, and `prefers-reduced-motion` support.
- **Local SEO:** Schema.org `HomeAndConstructionBusiness`, geographic meta tags (`CL-BI`), complete Open Graph (`og-image.png`), Twitter Card, `canonical`, and `robots.txt`.

## Project Structure

```text
├── .github/workflows/      # Automated CI (check, test, build)
├── public/                 # Favicons, og-image.png, and _headers
├── src/
│   ├── assets/gallery/     # Local images optimized with astro:assets
│   ├── components/
│   │   ├── common/         # Button, CotizadorExpress, SectionHeader, SocialIcon, WhatsAppFloat
│   │   └── sections/       # Header, Hero, Services, Process, WhyUs, Coverage, SocialFeed, FinalCTA, Footer
│   ├── config/             # Decoupled data (site.ts, services.ts, content.ts)
│   ├── layouts/            # Base layout, SEO, JSON-LD, and mobile contact bar
│   ├── pages/              # index.astro, 404.astro, robots.txt.ts, and sitemap.xml.ts
│   ├── styles/             # Global styles and Tailwind v4 @theme (global.css)
│   ├── types/              # TypeScript definitions (index.ts)
│   └── utils/              # Pure quote estimator logic (cotizador.ts)
├── tests/                  # Unit & smoke tests (cotizador.test.mjs, build-smoke.test.mjs)
├── astro.config.mjs
├── wrangler.jsonc
└── package.json
```

## Requirements & Commands

- **Node.js:** `>= 22.18.0` (declared in `package.json` `engines.node`).

| Command | Description |
| :--- | :--- |
| `npm install` | Install project dependencies |
| `npm run dev` | Start development server at `localhost:4321` |
| `npm run check` | Type-check TypeScript and `.astro` components (`astro check`) |
| `npm test` | Run native unit tests (`node --test`) |
| `npm run build` | Generate static production build in `./dist/` |
| `npm run preview` | Preview `./dist/` build locally |

## Static Deployment (Cloudflare Workers Static Assets)

- **Build command:** `npm run build`
- **Deploy command:** `npx wrangler deploy` (configured via `wrangler.jsonc` with `directory: "./dist"` and `not_found_handling: "404-page"`)
- **Environment variable:** `NODE_VERSION = 24`
- `astro.config.mjs` defaults to `https://servicios-limpieza-concepcion.ashcrow13.workers.dev` (or `SITE_URL` / `CF_PAGES_URL` if overridden) to generate `canonical`, Open Graph, and `sitemap.xml`, and `public/_headers` applies HTTP security headers.
