# Sitio Web Oficial — Centro de Terapias Avanzar

Desarrollado por [VelyonSoft](https://www.velyonsoft.com/).

---

## 1. Diseño aprobado: 05 — Conexión humana

Este proyecto implementa la propuesta visual **05 — Conexión humana** aprobada para el **Centro de Terapias Avanzar** (San Martín de Porres, Lima, Perú), conservando una única landing page estática de seis secciones con enfoque cálido, humano, accesible y orientado a consultas directas por WhatsApp.

### Paleta de colores (`src/styles/global.css`)

- **Fucsia principal:** `#A71160` (`hover: #89104D`)
- **Violeta oscuro (títulos y footer):** `#382A48`
- **Rosa claro (Hero, Niños y Cómo empezar):** `#FCE8F0`
- **Rosa suave (Adultos) y rosa pastel decorativo:** `#FDF2F6` / `#F9CADB`
- **Amarillo corporativo:** `#FFD400`
- **Verde turquesa y turquesa pastel (Adolescentes):** `#087D78` / `#E8F7F3`
- **Violeta pastel (Talleres):** `#F2EAF9`
- **Amarillo crema (Talleres y Nutrición):** `#FFF6D9`
- **Blanco, texto secundario y bordes neutros:** `#FFFFFF`, `#53616B`, `#E5E1E8`

### Secciones principales (`src/pages/index.astro`)

1. **Inicio (`#inicio` — `Hero.astro`):** fondo rosa pastel `#FCE8F0`, fotografía autorizada enmarcada con círculos decorativos corporativos, titular *"Acompañar. Aprender. Avanzar."* y acceso directo a WhatsApp y servicios.
2. **Nuestros servicios (`#terapias` — `Services.astro`):** composición asimétrica de tres columnas en escritorio con tarjeta destacada de *Terapias para niños* a la izquierda (dos filas) y tarjetas diferenciadas para *Terapias para adolescentes*, *Terapias para adultos*, *Talleres grupales* y *Asesoría nutricional integral*.
3. **Talleres y actividades (`#talleres` — `Workshops.astro`):** fondo amarillo crema `#FFF6D9` con *Habilidades sociales* y *Funciones ejecutivas*, dos fotografías autorizadas y consulta directa por WhatsApp.
4. **Nosotros (`#nosotros` — `About.astro`):** fondo blanco, esencia institucional del centro a la izquierda y fotografía grupal autorizada del equipo a la derecha.
5. **¿Cómo comenzar? (`#como-empezar` — `HowToStart.astro`):** reemplaza la antigua galería independiente; fondo rosa pastel `#FCE8F0` con tres tarjetas blancas de acento fucsia (*Escríbenos*, *Resuelve tus dudas*, *Coordina tu visita*).
6. **Contacto (`#contacto` — `Contact.astro`):** bloque destacado en fucsia `#A71160` con llamado directo a WhatsApp y datos validados de sede, horarios, teléfonos y enlace a Google Maps.

*(El encabezado `Header.astro` y el pie de página `Footer.astro` son elementos globales de navegación y cierre).*

---

## 2. Tecnologías utilizadas

- **Astro** (`output: 'static'`) y **Astro Assets** (`sharp`) para optimización responsiva en WebP.
- **TypeScript** en modo estricto (`astro/tsconfigs/strict`).
- **Tailwind CSS v4** mediante `@tailwindcss/vite`.
- **Lucide Icons** (`@lucide/astro`).
- **Fontsource** (`@fontsource-variable/nunito` para títulos y `@fontsource-variable/manrope` para textos, navegación y botones).
- **@astrojs/sitemap** (activado únicamente cuando se habilita la indexación).
- **Wrangler** para despliegue en **Cloudflare Workers Static Assets**.
- **pnpm** como único gestor de paquetes.

---

## 3. Instalación y comandos

Requisitos previos: Node.js `>= 22.12.0` y `pnpm`.

```bash
pnpm install
pnpm run dev      # Servidor local en http://localhost:4321/
pnpm run check    # Verificación de tipos y componentes Astro
pnpm run build    # Compilación estática en dist/
pnpm run preview  # Vista previa local de dist/
```

---

## 4. Organización de carpetas y recursos

```text
avanzar-web/
├── public/
│   ├── favicon.svg              # Favicon basado en la identidad de Avanzar
│   ├── og-avanzar.png           # Portada Open Graph (1200x630)
│   └── media/                   # Destino futuro para videos autorizados
├── src/
│   ├── assets/images/           # Imágenes aprobadas y sin metadatos EXIF
│   │   ├── logo-avanzar.png
│   │   ├── dinamica-grupal-detalle.webp
│   │   ├── materiales-sensoriales.webp
│   │   └── equipo-avanzar.webp
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.astro
│   │   │   └── Footer.astro
│   │   ├── sections/
│   │   │   ├── Hero.astro
│   │   │   ├── Services.astro
│   │   │   ├── Workshops.astro
│   │   │   ├── About.astro
│   │   │   ├── HowToStart.astro
│   │   │   └── Contact.astro
│   │   └── ui/
│   │       └── WhatsAppButton.astro
│   ├── config/site.ts           # Datos institucionales, SEO, WhatsApp y sede
│   ├── data/
│   │   ├── services.ts          # 5 servicios y mensajes contextuales
│   │   ├── workshops.ts         # Talleres, fotos y soporte opcional de videos
│   │   └── howToStart.ts        # Pasos de "¿Cómo comenzar?"
│   ├── layouts/BaseLayout.astro # Metadatos SEO, Schema.org y scroll reveal
│   ├── lib/whatsapp.ts          # Generador centralizado de enlaces wa.me y tel:
│   ├── pages/
│   │   ├── index.astro
│   │   └── robots.txt.ts
│   └── styles/global.css        # Tokens de color, tipografías fluidas y animaciones
├── .env.example
├── .gitignore                   # Excluye recursos-originales/, dist/, .env, etc.
├── astro.config.mjs
├── wrangler.jsonc
└── package.json
```

> **Privacidad:** `recursos-originales/` está excluida del repositorio y del despliegue mediante `.gitignore`. No publiques archivos donde aparezcan menores de edad sin autorización expresa por escrito.

---

## 5. Microinteracciones incluidas

- **Scroll reveal progresivo (`BaseLayout.astro` + `global.css`):** `IntersectionObserver` de una sola ejecución (`opacity` + desplazamiento vertical sutil de `16 px`), garantizando visibilidad total si JavaScript no está disponible.
- **Entrada en Hero (`Hero.astro`):** aparición suave del texto e imagen y flotación ambiental muy discreta en los círculos decorativos.
- **Tarjetas de servicios y talleres (`Services.astro`, `Workshops.astro`, `HowToStart.astro`):** elevación máxima de `4 px`, escala sutil de iconos y zoom máximo de `1.025` en fotografías.
- **Header (`Header.astro`):** sombra discreta al desplazarse, indicador automático de sección activa en la navegación y menú móvil accesible con cierre por clic o tecla `Escape`.
- **Respeto a `prefers-reduced-motion`:** todas las transiciones y animaciones se desactivan automáticamente cuando el usuario lo prefiere.

---

## 6. Mantenimiento mensual de contenidos

### Modificar textos e información institucional

- **Textos de Hero, Nosotros, Contacto, SEO y navegación:** editar [src/config/site.ts](src/config/site.ts).
- **Pasos de "¿Cómo comenzar?":** editar [src/data/howToStart.ts](src/data/howToStart.ts).

### Actualizar servicios y talleres

- **Servicios (`src/data/services.ts`):** editar títulos, `focusAreas`, descripciones, `accompaniment`, `whatsappMessage` o controlar visibilidad con `published: true | false`.
- **Talleres (`src/data/workshops.ts`):** modificar `workshopsSection` o el arreglo `workshops`.

### Configurar WhatsApp y datos de contacto

- Todo el sitio lee `contact.whatsappPrimary` en [src/config/site.ts](src/config/site.ts) a través de `buildWhatsAppUrl` en [src/lib/whatsapp.ts](src/lib/whatsapp.ts). Al cambiar `digits` (`51987235933`), se actualizan automáticamente Header, Hero, todas las tarjetas de Servicios, Talleres, Nosotros, Cómo comenzar, Contacto y el botón flotante.
- Teléfonos, dirección, referencia, enlace de Google Maps y horario se actualizan en `contact` dentro de [src/config/site.ts](src/config/site.ts).
- Para publicar redes sociales oficiales, agrégalas en `siteConfig.socials` con `published: true`.

### Reemplazar fotografías y habilitar videos autorizados

1. Verifica que exista consentimiento expreso firmado si aparecen menores de edad.
2. Elimina metadatos EXIF/GPS antes de guardar imágenes optimizadas (WebP o PNG) en `src/assets/images/`.
3. Actualiza los imports en `Hero.astro`, `Services.astro`, `About.astro` o `src/data/workshops.ts`.
4. Si el cliente autoriza videos para **Talleres y actividades**:
   - Comprime manteniendo relación vertical sin reescalar y retira el audio (`-an`) si contiene voces o datos personales no autorizados:
     ```bash
     ffmpeg -i recursos-originales/video-01.mp4 -an -c:v libx264 -crf 26 -preset slow -movflags +faststart public/media/video-01-silencio.mp4
     ffmpeg -i public/media/video-01-silencio.mp4 -ss 00:00:02 -vframes 1 public/media/video-01-poster.webp
     ```
   - Activa `authorized: true` en `workshopVideos` dentro de [src/data/workshops.ts](src/data/workshops.ts). Los videos se mostrarán dentro de `#talleres` con controles nativos, `playsinline` y `preload="none"`.

---

## 7. Despliegue en Cloudflare y cambio de dominio

1. Conecta el repositorio de GitHub a **Cloudflare Workers & Pages** usando:
   - **Build command:** `pnpm run build`
   - **Deploy command:** `pnpm exec wrangler deploy`
   - **Build output directory:** `dist`
2. Variables de entorno iniciales (etapa de revisión):
   - `SITE_URL=https://avanzar.velyonsoft.com/`
   - `PUBLIC_INDEX_SITE=false`
3. Para pasar al dominio definitivo del centro:
   - Vincula el dominio personalizado en Cloudflare Workers (`Settings -> Domains & Routes`).
   - Actualiza `SITE_URL` al dominio definitivo y establece `PUBLIC_INDEX_SITE=true` únicamente tras aprobación final del cliente (esto habilita `index, follow`, `robots.txt` permisivo y `sitemap-index.xml`).
   - Configura una regla de redirección HTTP 301 desde `avanzar.velyonsoft.com/*` hacia el dominio definitivo.

---

## 8. Información pendiente de confirmar con el cliente

- Enlaces oficiales de redes sociales (`siteConfig.socials`).
- Enlace exacto del perfil de Google Business / Google Maps (actualmente apunta a la búsqueda verificada de `Jr. Manuel Villar 193, Urb. Ingeniería, San Martín de Porres`).
- Autorización expresa por escrito para fotografías con rostros de menores y versiones sin audio de `video-01.mp4` / `video-02.mp4`.
- Confirmación del número principal único en caso de preferir `993 749 996` en lugar de `987 235 933`.
- Aprobación final para habilitar indexación (`PUBLIC_INDEX_SITE=true`) y migrar al dominio definitivo.
