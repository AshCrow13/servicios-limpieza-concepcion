# Servicios de Aseo y Mantención — Gran Concepción

Landing page estática para servicios de aseo profundo, mantención y reparación de propiedades en el Gran Concepción (Región del Biobío, Chile). Incluye un **Cotizador Express** interactivo integrado con WhatsApp, catálogo técnico de servicios, metodología de trabajo, cobertura comunal y SEO local (Schema.org `HomeAndConstructionBusiness` y meta tags geográficos).

## Stack tecnológico

- **Astro** `^7.3.5`
- **Tailwind CSS** `^4.3.3` (vía `@tailwindcss/vite`)
- **TypeScript** `^6.0.3`
- **Node.js** `>=22.12.0`

## Estructura del proyecto

```text
├── public/                 # Favicons y robots.txt
├── src/
│   ├── components/
│   │   ├── common/         # Botones, CotizadorExpress, SectionHeader, WhatsAppFloat
│   │   └── sections/       # Header, Hero, Services, Process, WhyUs, Coverage, SocialFeed, FinalCTA, Footer
│   ├── config/             # Datos del sitio (site.ts, services.ts, content.ts)
│   ├── layouts/            # Layout base, SEO, JSON-LD y barra móvil de contacto
│   ├── pages/              # Página principal (index.astro)
│   ├── styles/             # Estilos globales y Tailwind (global.css)
│   └── types/              # Definiciones TypeScript (index.ts)
├── astro.config.mjs
└── package.json
```

## Personalización antes de publicar

Antes de desplegar a producción, actualiza los datos reales del negocio en:

- `src/config/site.ts`: número de WhatsApp, teléfono, correo electrónico, horario, enlaces de Instagram/Facebook y mensajes predefinidos.
- `src/config/services.ts`: catálogo de servicios de aseo y mantención.
- `src/config/content.ts`: pasos del proceso, pilares de confianza y sectores de cobertura.
- `src/components/sections/SocialFeed.astro`: reemplazar las fotografías de stock por registros reales de trabajos realizados.

## Comandos

| Comando | Descripción |
| :--- | :--- |
| `npm install` | Instala las dependencias del proyecto |
| `npm run dev` | Inicia el servidor de desarrollo en `localhost:4321` |
| `npm run build` | Genera la compilación estática de producción en `./dist/` |
| `npm run preview` | Previsualiza localmente la compilación de `./dist/` |
| `npx astro check` | Verifica tipos de TypeScript y componentes `.astro` |
