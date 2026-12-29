# Sitio Web Oficial — Centro de Terapias Avanzar

Desarrollado por [VelyonSoft](https://www.velyonsoft.com/).

---

## 1. Objetivo del proyecto

Proporcionar al **Centro de Terapias Avanzar** (San Martín de Porres, Lima, Perú) una presencia web oficial clara, cálida, accesible y rápida que presente su identidad institucional, áreas terapéuticas, talleres grupales, galería de espacios/equipo y canales directos de contacto por WhatsApp para padres, madres, cuidadores, adolescentes y adultos.

---

## 2. Tecnologías utilizadas

- **Astro** (`output: 'static'`) con **Astro Assets** (`sharp`) para optimización de imágenes en WebP/AVIF y dimensiones explícitas.
- **TypeScript** en configuración estricta (`astro/tsconfigs/strict`).
- **Tailwind CSS v4** mediante `@tailwindcss/vite`.
- **Lucide Icons** (`@lucide/astro`) para iconografía SVG ligera.
- **Fontsource** (`@fontsource-variable/nunito` y `@fontsource-variable/manrope`) para tipografías alojadas localmente.
- **@astrojs/sitemap** (activado únicamente cuando se habilita la indexación).
- **Wrangler** para despliegue en **Cloudflare Workers Static Assets**.
- **pnpm** como gestor de paquetes.

---

## 3. Instalación de dependencias

Requisitos previos: Node.js `>= 22.12.0` y `pnpm`.

```bash
pnpm install
```

Opcionalmente, crea tu archivo `.env` a partir de `.env.example`:

```bash
cp .env.example .env
```

---

## 4. Ejecución local

```bash
pnpm run dev
```

El servidor de desarrollo se iniciará normalmente en `http://localhost:4321/`.

Para verificar tipos y componentes Astro:

```bash
pnpm run check
```

---

## 5. Construcción de producción

```bash
pnpm run build
```

La salida estática optimizada se genera en la carpeta `dist/`. Puedes previsualizarla localmente con:

```bash
pnpm run preview
```

---

## 6. Organización de carpetas

```text
avanzar-web/
├── public/
│   ├── favicon.svg              # Favicon basado en la identidad de Avanzar
│   └── og-avanzar.png           # Portada Open Graph (1200x630)
├── src/
│   ├── assets/
│   │   └── images/              # Imágenes aprobadas optimizadas por Astro Assets
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.astro     # Encabezado, anclas y menú móvil accesible
│   │   │   └── Footer.astro     # Pie institucional
│   │   ├── sections/
│   │   │   ├── Hero.astro       # Sección 1: Inicio
│   │   │   ├── About.astro      # Sección 2: Nosotros
│   │   │   ├── Services.astro   # Sección 3: Nuestras Terapias
│   │   │   ├── Workshops.astro  # Sección 4: Talleres y Actividades
│   │   │   ├── Gallery.astro    # Sección 5: Galería (fotos y soporte de videos verticales)
│   │   │   └── Contact.astro    # Sección 6: Contacto
│   │   └── ui/
│   │       └── WhatsAppButton.astro
│   ├── config/
│   │   └── site.ts              # Configuración centralizada del sitio y sede
│   ├── data/
│   │   ├── services.ts          # Áreas de atención y mensajes contextuales
│   │   ├── workshops.ts         # Talleres grupales
│   │   └── gallery.ts           # Galería con control explícito de autorización
│   ├── layouts/
│   │   └── BaseLayout.astro     # Metadatos SEO, Open Graph, Schema.org y estructura base
│   ├── lib/
│   │   └── whatsapp.ts          # Utilidades de enlaces WhatsApp y tel:
│   ├── pages/
│   │   ├── index.astro          # Landing page principal (6 secciones)
│   │   └── robots.txt.ts        # Generación dinámica de robots.txt según indexación
│   └── styles/
│       └── global.css           # Tipografías locales, tokens de marca y accesibilidad
├── .env.example
├── .gitignore                   # Excluye recursos-originales/, dist/, .env, etc.
├── astro.config.mjs
├── package.json
├── pnpm-workspace.yaml
├── tsconfig.json
└── wrangler.jsonc
```

> **Nota sobre `recursos-originales/`:** Esta carpeta contiene archivos sin procesar proporcionados por el cliente y está excluida del repositorio y del despliegue mediante `.gitignore`. Nunca copies archivos originales directamente a `public/`.

---

## 7. Cómo actualizar textos

Todos los textos institucionales, títulos de secciones, metadatos SEO, principios de "Nosotros", aviso de privacidad y descripciones principales están centralizados en:

- `src/config/site.ts` (nombre comercial, hero, nosotros, dirección, horarios, SEO, pie de página).
- `src/data/services.ts` (encabezado y detalle de terapias).
- `src/data/workshops.ts` (encabezado y detalle de talleres).
- `src/data/gallery.ts` (encabezado y nota de privacidad de galería).

---

## 8. Cómo actualizar fotografías

1. Verifica que la fotografía cuente con autorización de uso (y autorización expresa de padres/tutores si aparecen menores).
2. Elimina metadatos EXIF/personales antes de guardarla y exporta en formato WebP o PNG optimizado dentro de `src/assets/images/`.
3. Importa la nueva imagen en `src/data/gallery.ts`, `src/data/workshops.ts` o en la sección correspondiente (`Hero.astro`, `About.astro`), actualizando su `alt` descriptivo.
4. En `src/data/gallery.ts`, asegúrate de mantener `authorized: true` solo para piezas aprobadas.

---

## 9. Cómo reemplazar videos

La sección de Galería (`src/components/sections/Gallery.astro`) está preparada para mostrar videos verticales (`aspect-[9/16]`) con controles nativos, `playsinline`, `preload="none"`, imagen de portada (`poster`), sin reproducción automática ni bucles.

Para habilitar o reemplazar un video en `src/data/gallery.ts`:

1. Comprime el video manteniendo su relación de aspecto original (sin reescalar) con `ffmpeg`. Si el audio contiene voces o datos personales sin autorización, genera una versión **sin pista de audio** (`-an`):
   ```bash
   ffmpeg -i recursos-originales/video-01.mp4 -an -c:v libx264 -crf 26 -preset slow -movflags +faststart public/media/video-01-silencio.mp4
   ```
2. Genera una imagen de portada optimizada (`.webp`) para `poster`:
   ```bash
   ffmpeg -i public/media/video-01-silencio.mp4 -ss 00:00:02 -vframes 1 public/media/video-01-poster.webp
   ```
3. Coloca ambos archivos en `public/media/`.
4. Actualiza el registro en `galleryVideos` dentro de `src/data/gallery.ts` y cambia `authorized: true` (manteniendo `muteAudio: true` si corresponde).

---

## 10. Cómo modificar terapias y talleres

- **Terapias (`src/data/services.ts`)**: Agrega, edita o oculta elementos cambiando `published: true | false`. Cada servicio incluye `title`, `focusAreas`, `description`, `accompaniment`, `icon`, `accent` y `whatsappMessage`.
- **Talleres (`src/data/workshops.ts`)**: Modifica `workshops` o los textos de `workshopsSection`. Puedes ocultar un taller cambiando `published: false`.

---

## 11. Cómo cambiar los datos de contacto

Edita el bloque `contact` en `src/config/site.ts`:

- `phones`: lista de teléfonos mostrados en Contacto y en Schema.org.
- `address`: calle, urbanización, distrito, referencia y enlace `googleMapsUrl`.
- `schedule.summary`: horario de atención.
- `socials`: agrega las redes oficiales y cambia `published: true` para que aparezcan automáticamente en Contacto y en el Footer.

---

## 12. Cómo configurar WhatsApp

El número principal y el mensaje predeterminado se encuentran en `src/config/site.ts` dentro de `contact.whatsappPrimary` y `contact.defaultWhatsappMessage`.

- Cambiar `contact.whatsappPrimary.digits` (formato internacional sin `+`, ejemplo: `51991926015`) actualiza automáticamente **todos los botones de WhatsApp** del encabezado, hero, terapias, talleres, contacto y acceso flotante mediante `src/lib/whatsapp.ts`.

---

## 13. Cómo desplegar mediante GitHub y Cloudflare

1. Sube el repositorio a GitHub (verificando que `recursos-originales/` no esté incluido en el historial ni en el commit).
2. En el panel de **Cloudflare** -> **Workers & Pages** -> **Create** -> conecta el repositorio de GitHub.
3. Configura los comandos de construcción:
   - **Build command:** `pnpm run build`
   - **Deploy command:** `pnpm exec wrangler deploy`
   - **Build output directory:** `dist`
4. Define las variables de entorno en Cloudflare:
   - `SITE_URL=https://avanzar.velyonsoft.com/`
   - `PUBLIC_INDEX_SITE=false` (mantener en `false` durante la etapa de revisión).
5. La configuración de despliegue estático ya está definida en `wrangler.jsonc` con `"assets": { "directory": "./dist" }`.

---

## 14. Cómo cambiar al dominio definitivo

Cuando el Centro de Terapias Avanzar habilite su dominio propio (por ejemplo, `https://www.terapiasavanzar.pe/`):

1. Conecta el dominio personalizado al Worker en **Cloudflare -> Settings -> Domains & Routes**.
2. Actualiza las variables de entorno de compilación en Cloudflare:
   - `SITE_URL=https://www.tudominio.pe/`
   - `PUBLIC_INDEX_SITE=true` (solo tras aprobación final del cliente para habilitar `robots.txt` permisivo, meta `index, follow` y generación automática de `sitemap-index.xml`).
3. Ejecuta un nuevo despliegue (`pnpm run build`) para regenerar automáticamente las URLs canónicas (`<link rel="canonical">`), Open Graph (`og:url`, `og:image`), Schema.org y `sitemap-index.xml`.
4. Configura una **regla de redirección permanente (HTTP 301)** en Cloudflare (Redirect Rules) desde `avanzar.velyonsoft.com/*` hacia `https://www.tudominio.pe/${1}` para preservar enlaces previos y evitar contenido duplicado.

---

## 15. Información pendiente de confirmar

Antes de pasar a producción abierta (`PUBLIC_INDEX_SITE=true`), confirmar con el cliente:

1. **Redes sociales oficiales** (Facebook, Instagram, TikTok u otros enlaces validados para activar en `siteConfig.socials`).
2. **Enlace exacto de Google Maps / Perfil de Negocio de Google** (actualmente apunta a la búsqueda por dirección exacta `Jr. Manuel Villar 193, Urb. Ingeniería, San Martín de Porres`).
3. **Aprobación final de la fotografía grupal del equipo (`equipo.png`)** y confirmación de si desean mostrar nombres/cargos o mantenerla institucional sin nombres.
4. **Autorización expresa de fotografías y videos con menores** (ver sección 16).
5. **Aprobación del crédito discreto** `"Desarrollado por VelyonSoft"` en el pie de página (`siteConfig.credits.showDeveloperCredit`).
6. **Autorización final para habilitar indexación** (`PUBLIC_INDEX_SITE=true`) y publicación en el dominio definitivo.

---

## 16. Procedimiento de autorización y publicación de recursos audiovisuales

1. **Consentimiento informado firmado:** Todo material fotográfico o audiovisual donde aparezcan menores de edad o pacientes identificables requiere autorización escrita y expresa de madre, padre o tutor legal para su uso en la web institucional.
2. **Revisión de privacidad y datos personales:**
   - Verificar que no se muestren nombres completos, apellidos, historias clínicas, diagnósticos ni datos de ubicación domiciliaria (por ejemplo, pizarras con nombres o audios donde los menores indiquen su nombre, edad o distrito).
   - En los videos proporcionados (`video-01.mp4` y `video-02.mp4`), si no existe autorización expresa para las voces y menciones personales, publicar únicamente versiones **sin audio** (`-an`) y tras aprobación visual de los tutores.
   - Descartar fotografías con trazos o anotaciones accidentales (como `actividad-01.png`).
3. **Limpieza técnica:** Eliminar metadatos EXIF/GPS antes de incorporar cualquier imagen a `src/assets/images/`, comprimir y respetar siempre las proporciones originales.
4. **Activación controlada:** Solo después de completar los pasos anteriores, cambiar `authorized: true` en `src/data/gallery.ts` y volver a compilar el sitio.
