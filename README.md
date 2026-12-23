# Una aventura de Navidad

Regalo digital interactivo para Sara. Es una web estática hecha con React, Vite y TypeScript, lista para desplegar en Vercel.

## Cómo verla en local

```bash
npm install
npm run dev
```

## Cambiar las preguntas

Edita `src/data/questions.ts`. Cada pregunta tiene el enunciado, cuatro opciones, el identificador de la respuesta correcta y una explicación breve.

## Cambiar el relato de bienvenida

Edita `src/data/intro.ts`. Ahí están la pre-intro, la historia de los agentes H y V, las frases de la narración inicial, el texto para saltarla y la indicación para continuar.

La imagen de esa historia está en `public/images/agentes-hv.png`. Si quieres usar otra, sustituye ese archivo o cambia `imageSrc` en `src/data/intro.ts`.

El vídeo de la pre-intro va en `public/video/preintro.mp4`. Cuando termina, aparece el botón Continuar. Mientras el vídeo carga o se reproduce, también hay un botón Saltar vídeo por si no arranca o se queda cargando.

## Cambiar la carta

Edita `src/data/letter.ts`. Ahí están el título, el saludo, los párrafos, la despedida y la firma.

## Añadir las imágenes del tesoro

Coloca estos archivos, sin recortarlos:

- `public/images/cartel.png`
- `public/images/mugiwara-crew.png`
- `public/images/la-cena.png`
- `public/images/eterna-capitana.png`

Si todavía no existen, la galería muestra un marcador elegante con el nombre del archivo esperado.

Cuando las imágenes estén en su sitio, cada cartel tendrá un botón para descargarlo. También se puede descargar desde el visor a pantalla completa.

## Sonido opcional

El control de sonido permanece oculto si no hay audio local. Para activarlo, añade uno de estos archivos:

- `public/audio/ambient.mp3`
- `public/audio/ambient.ogg`
- `public/audio/ambient.wav`

El sonido está desactivado por defecto y nunca se reproduce solo.

## Desplegar en Vercel

1. Importa el repositorio en Vercel.
2. Framework Preset: Vite.
3. Build Command: `npm run build`.
4. Output Directory: `dist`.
5. Install Command: `npm install`.

No hace falta configurar variables de entorno.
