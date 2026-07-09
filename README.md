# Costarelli Telecomunicaciones — Sitio web

Sitio estático en **Astro** (sin base de datos, sin servidor). Pensado para durar
años con el mínimo mantenimiento.

## Correr en local

```bash
npm install
npm run dev
```
Abre http://localhost:4321

## Editar datos de contacto

Todo lo que cambia (WhatsApp, teléfono, email, dirección, mapa) está en **un solo
archivo**: `src/config.ts`. Lo que está entre `[ corchetes ]` hay que completarlo.

## Cargar fotos reales

- Obras: poné las fotos en `public/obras/` y reemplazá los marcadores en
  `src/pages/nuestras-obras.astro`.
- Logos de clientes/marcas: `public/logos/`.
- Imagen de preview al compartir (WhatsApp/redes): reemplazá `public/og.jpg`
  (1200×630 px).

## Desplegar (gratis, Cloudflare Pages)

1. Subí el proyecto a un repo de GitHub.
2. En Cloudflare Pages → **Create application → Pages → Connect to Git**.
3. Configuración de build:
   - **Framework preset:** Astro
   - **Build command:** `npm run build`
   - **Output directory:** `dist`
4. Deploy. Cada `git push` actualiza el sitio solo.
5. Dominio: en Pages → **Custom domains** agregá `costarellitele.com.ar` y seguí
   las instrucciones de DNS.

## Estructura

```
src/
  config.ts            ← datos de contacto (editar acá)
  data/services.ts     ← lista de servicios
  layouts/Base.astro   ← head, SEO, header/footer
  components/           ← Header, Footer, WhatsApp, tarjetas, ondas
  pages/                ← una página por archivo .astro
public/                 ← favicon, og.jpg, robots.txt, fotos
```
