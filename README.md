# Milagros Ayul — Portfolio

Portfolio profesional de **Milagros Ayul**, Lic. en Comunicación Audiovisual (Universidad de Palermo).

## Requisitos

- Node.js 18+
- npm

## Setup

```bash
# 1. Instalar dependencias
npm install

# 2. Variables de entorno
cp .env.example .env
# Completar las keys de EmailJS si se desea el envío real de formularios

# 3. Descargar imágenes y videos
# Ir al Drive: https://drive.google.com/drive/folders/1BBpoDaVc6VS1YVkMEbyw3V77A7wXaWE8
# Copiar TODA la carpeta img/ a public/img/
# La estructura debe ser:
#   public/img/
#     baile/
#     cafeteria/
#     deporte/
#     edicion-de-videos/
#     evento/
#     foto-portada/
#     inmobiliaria/

# 4. Iniciar dev server
npm run dev
```

## Build

```bash
npm run build
```

El build se genera en `dist/`. Para deployar a Netlify con imágenes:

```bash
npm install -g netlify-cli
npm run build
netlify deploy --prod --dir=dist
```

## Estructura

```
src/
  data/content.js   → proyectos, categorías, info personal (única fuente de datos)
  pages/            → cada ruta (Home, About, Portfolio, ProjectPage, Services, Contact)
  components/       → UI, layout, home, portfolio, contact
  i18n/             → traducciones ES/EN
  index.css         → tema, colores, utilidades
```

## Deploy

Conectá el repositorio a Netlify:
- Build command: `npm run build`
- Publish directory: `dist`

Netlify lo detecta automáticamente con el preset de Vite.
