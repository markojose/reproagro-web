[README.md](https://github.com/user-attachments/files/30169473/README.md)
# ReproAgro — sitio web

Sitio institucional de ReproAgro Clínica Veterinaria (Next.js + TypeScript + Tailwind).

## 1. Probarlo en tu computadora (opcional, pero recomendado)

Necesitás tener instalado [Node.js](https://nodejs.org) (versión 18 o superior).

```bash
npm install
npm run dev
```

Después abrí http://localhost:3000 en el navegador. Cada vez que edites un archivo, la página se actualiza sola.

## 2. Subir el código a GitHub (sin usar la terminal)

1. Entrá a [github.com](https://github.com) y creá una cuenta (si no tenés).
2. Hacé clic en **New repository**. Ponele de nombre `reproagro-web`, dejalo en **Private** o **Public** (como prefieras) y **no** marques "Add a README" (ya tenemos uno).
3. Creá el repositorio. GitHub te va a mostrar una página con instrucciones — ignorálas por ahora.
4. Dentro del repositorio vacío, hacé clic en **uploading an existing file** (o el link que diga "upload files").
5. Arrastrá **todos** los archivos y carpetas de este proyecto a esa pantalla (podés seleccionar todo y arrastrar de una vez).
6. Abajo, escribí un mensaje como "Primera versión del sitio" y hacé clic en **Commit changes**.

Con eso ya tenés el código en GitHub, sin haber usado ni una línea de comandos.

## 3. Desplegar en Vercel

1. Entrá a [vercel.com](https://vercel.com) y creá una cuenta usando **el mismo login de GitHub** (botón "Continue with GitHub"). Así quedan conectados automáticamente.
2. Hacé clic en **Add New → Project**.
3. Elegí el repositorio `reproagro-web` de la lista y hacé clic en **Import**.
4. Vercel detecta solo que es Next.js — no toques ninguna configuración, hacé clic en **Deploy**.
5. En 1-2 minutos te da una URL de prueba (algo como `reproagro-web.vercel.app`). Entrá y fijate que se vea bien.

## 4. Conectar tu dominio (www.reproagro.com.ar)

1. En el proyecto de Vercel, andá a **Settings → Domains**.
2. Escribí `www.reproagro.com.ar` y hacé clic en **Add**. Repetí con `reproagro.com.ar` (sin www).
3. Vercel te va a mostrar uno o dos registros DNS para cargar (un `A` y/o un `CNAME`, con los valores exactos).
4. Entrá al panel donde compraste el dominio (por ejemplo NIC.ar) y cargá esos registros tal cual te los mostró Vercel.
5. Puede tardar de minutos a un par de horas en propagar. Cuando esté listo, Vercel activa el candado (HTTPS) solo — no hay que hacer nada más.

## 5. Aparecer en Google

1. Andá a [Google Search Console](https://search.google.com/search-console), agregá la propiedad `www.reproagro.com.ar` y verificala (te va a pedir cargar un registro TXT en el mismo panel de DNS, o subir un archivo).
2. Una vez verificado, en la sección **Sitemaps**, cargá: `sitemap.xml` (el sitio ya lo genera solo en `/sitemap.xml`).
3. Creá o reclamá el perfil de **Google Business Profile** para cada sucursal, con dirección, horario y fotos — es lo que hace que aparezcas en Google Maps y en búsquedas como "veterinaria en San Vicente".

## Qué falta completar en el código

Buscá `TODO` en estos archivos y reemplazá por la info real:

- `config/contacto.ts` → dirección y horario real de cada sucursal
- `app/nosotros/page.tsx` → texto definitivo de la sección Nosotros
- `app/productos/page.tsx` → catálogo real de productos y categorías
- `app/contacto/page.tsx` → dirección de email real (`contacto@reproagro.com.ar` es un valor de ejemplo)

Cualquiera de estos cambios los podés pedir acá y te los dejo hechos en el código.
