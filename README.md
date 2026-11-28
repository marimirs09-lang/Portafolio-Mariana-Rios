# Mariana UGC — Portafolio Web Comercial

Portafolio editorial y comercial diseñado para **Mariana UGC** (*Beauty · Travel · Lifestyle*), desarrollado con **React, Vite, TypeScript, Tailwind CSS, Framer Motion y Lucide**.

## Cómo ejecutar el proyecto

```bash
npm install
npm run dev
```

Para generar la versión optimizada de producción:

```bash
npm run build
npm run preview
```

## Cómo personalizar fotografías, videos y contacto

Todo el contenido está desacoplado del código de interfaz en `src/data/`:

1. **Perfil, fotografías personales y contacto (`src/data/profile.ts`)**:
   - Coloca tus fotografías optimizadas (preferiblemente `.webp` o `.avif`) en:
     - `public/images/hero/` (retrato principal del Hero)
     - `public/images/portraits/` (retratos de *Sobre mí* y *Por qué trabajar conmigo*)
     - `public/images/lifestyle/` (detalle cotidiano en *Sobre mí*)
   - Actualiza las rutas `src` y cambia `isPlaceholder: false` en `src/data/profile.ts`.
   - Edita `contact.email`, `contact.instagram` y `contact.tiktok` (puedes ocultar TikTok cambiando `enabled: false`).

2. **Videos verticales 9:16 y portadas (`src/data/portfolio.ts`)**:
   - Guarda tus videos `.mp4` en `public/videos/{beauty,travel,lifestyle,products}/`.
   - Guarda las portadas `9:16` (`.webp`) en `public/images/{beauty,travel,lifestyle,products}/`.
   - En `src/data/portfolio.ts`, actualiza `posterSrc`, `videoSrc` y cambia `isPlaceholder: false` para activar la reproducción nativa del archivo `.mp4` en el visor modal.

3. **Servicios (`src/data/services.ts`)**:
   - Edita títulos, descripciones o etiquetas de formato de los 6 servicios comerciales.

