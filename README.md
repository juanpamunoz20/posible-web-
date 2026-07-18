# Studio JPM — Juan Pablo Muñoz

Plataforma personal de marca para **Juan Pablo Muñoz** (Diseñador Gráfico + Ingeniero de Diseño Industrial).
Construida con **Astro** (HTML estático + islas de React) y **Tailwind CSS v4**.

## Stack

- **Astro 7** — generación de sitio estático y routing basado en archivos.
- **React 19** (islas) — asistente multi-paso de proyecto y panel de administración.
- **Tailwind CSS v4** — diseño con tokens en `src/styles/global.css`.
- **Framer Motion / lucide-react / react-hook-form / zod / @tanstack/react-query** — interactividad y formularios.
- **Supabase** (`@supabase/ssr`) — cliente listo en `src/lib/supabase.ts`; los datos actuales son demo hasta conectar la DB.
- **@astrojs/sitemap** — `sitemap-index.xml` automático.

## Estructura

```
src/
  layouts/        Base.astro, Dashboard.astro
  components/
    layout/       SiteHeader, SiteFooter, WhatsAppButton, BackToTop
    sections/     Hero, ServiceGrid, FeaturedEditorial, ShowcaseBand, ProjectCard, TestimonialGrid, Faq, Cta
    ui/           Button
    react/        Parallax, ProcessSteps, Lightbox, Markdown, ProjectWizard
    react/admin/  LoginForm, RequestsTable
  lib/            types, utils, site, supabase, data, case-studies, posts, testimonials, demo-requests
  pages/          index, sobre-mi, servicios, portafolio, portafolio/[slug], blog, blog/[slug],
                  contacto, iniciar-proyecto, privacidad, terminos, 404, login, dashboard/*
public/           favicon.svg, robots.txt
supabase/schema.sql   Esquema de base de datos (10 tablas, RLS, storage)
```

## Comandos

```bash
npm run dev        # servidor local en :4321
npm run build      # build estático en dist/
npm run preview    # previsualiza el build
npm run check      # chequeo de tipos (astro check)
```

## Supabase

1. Crea el proyecto y ejecuta `supabase/schema.sql`.
2. Define las variables de entorno `PUBLIC_SUPABASE_URL` y `PUBLIC_SUPABASE_ANON_KEY` (en `.env`).
3. El cliente en `src/lib/supabase.ts` se activa automáticamente cuando existen.

## Deploy

Optimizado para **Vercel**: el build estático (`dist/`) se sirve directo. El panel `/dashboard` es demo (auth en `localStorage`); conectar a Supabase para producción.
