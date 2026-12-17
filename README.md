# Servicios de Aseo y Mantención - Gran Concepción (Demo de Portafolio)

**Idioma / Language:** **Español** | [English](README.en.md)

Landing page estática y simulador interactivo de cotización para servicios de aseo profundo, terminaciones y mantención de propiedades en el Gran Concepción (Región del Biobío, Chile).

**Demo en vivo:** [servicios-limpieza-concepcion.ashcrow13.workers.dev](https://servicios-limpieza-concepcion.ashcrow13.workers.dev)

> **Nota de portafolio:** Proyecto conceptual de demostración. Los datos de contacto, estimaciones referenciales en CLP y fotografías de la galería corresponden a ejemplos ilustrativos.

## Stack y Decisiones Técnicas

- **Astro `^7.3.5` (SSG):** Generación estática de HTML sin runtime de framework JS en cliente, con optimización de imágenes locales vía `astro:assets` (WebP responsivo) y `sitemap.xml` estático.
- **Tailwind CSS `^4.3.3` (`@tailwindcss/vite`):** Tokens tipográficos declarados en `@theme` (`Fraunces` + `Plus Jakarta Sans`), diseño editorial limpio y contraste verificado bajo pautas WCAG AA.
- **TypeScript estricto + Lógica pura testeable:** Cálculos de estimación, formateo CLP y generación de mensajes aislados en `src/utils/cotizador.ts` y cubiertos por tests unitarios nativos con `node:test`.
- **Accesibilidad e Interactividad nativa:** Visor de galería implementado con `<dialog>` nativo, controles interactivos con `aria-pressed` / `aria-live`, navegación por teclado y soporte `prefers-reduced-motion`.
- **SEO Local:** Schema.org `HomeAndConstructionBusiness`, meta tags geográficos (`CL-BI`), Open Graph completo (`og-image.png`), Twitter Card, `canonical` y `robots.txt`.

## Estructura del proyecto

```text
├── .github/workflows/      # CI automático (check, test, build)
├── public/                 # Favicons, og-image.png y _headers
├── src/
│   ├── assets/gallery/     # Imágenes locales optimizadas con astro:assets
│   ├── components/
│   │   ├── common/         # Button, CotizadorExpress, SectionHeader, SocialIcon, WhatsAppFloat
│   │   └── sections/       # Header, Hero, Services, Process, WhyUs, Coverage, SocialFeed, FinalCTA, Footer
│   ├── config/             # Datos desacoplados (site.ts, services.ts, content.ts)
│   ├── layouts/            # Layout base, SEO, JSON-LD y barra móvil de contacto
│   ├── pages/              # index.astro, 404.astro, robots.txt.ts y sitemap.xml.ts
│   ├── styles/             # Estilos globales y Tailwind v4 @theme (global.css)
│   ├── types/              # Definiciones TypeScript (index.ts)
│   └── utils/              # Lógica pura del cotizador (cotizador.ts)
├── tests/                  # Pruebas unitarias y smoke (cotizador.test.mjs, build-smoke.test.mjs)
├── astro.config.mjs
├── wrangler.jsonc
└── package.json
```

## Requisitos y Comandos

- **Node.js:** `>= 22.18.0` (declarado en `package.json` `engines.node`).

| Comando | Descripción |
| :--- | :--- |
| `npm install` | Instala las dependencias del proyecto |
| `npm run dev` | Inicia el servidor de desarrollo en `localhost:4321` |
| `npm run check` | Verifica tipos de TypeScript y componentes `.astro` (`astro check`) |
| `npm test` | Ejecuta las pruebas unitarias nativas (`node --test`) |
| `npm run build` | Genera la compilación estática de producción en `./dist/` |
| `npm run preview` | Previsualiza localmente la compilación de `./dist/` |

## Despliegue estático (Cloudflare Workers Static Assets)

- **Build command:** `npm run build`
- **Deploy command:** `npx wrangler deploy` (configurado vía `wrangler.jsonc` con `directory: "./dist"` y `not_found_handling: "404-page"`)
- **Variable de entorno:** `NODE_VERSION = 24`
- `astro.config.mjs` usa por defecto `https://servicios-limpieza-concepcion.ashcrow13.workers.dev` (o `SITE_URL` / `CF_PAGES_URL` si se sobreescribe) para generar `canonical`, Open Graph y `sitemap.xml`, y `public/_headers` aplica cabeceras de seguridad HTTP.
