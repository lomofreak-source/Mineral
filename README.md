# Venezuela mineral — sitio web

Landing page responsive basada en la imagen de referencia. HTML, CSS y JavaScript sin framework ni dependencias de build; lista para GitHub y Vercel.

## Vista previa local
Abre `index.html` en el navegador. Para probarla con un servidor local, usa VS Code Live Server o `python -m http.server 8000`.

## Cambiar textos y contenidos
Edita **`content.js`**. Ahí están:
- Nombre del sitio, intro, fuente y ruta de imagen hero.
- Las tarjetas de minerales.
- Los pasos de transformación.
- Las filas de la tabla de recursos.

Mantén el mismo formato de cada objeto/array para que el contenido se renderice correctamente.

## Cambiar la imagen principal
1. Coloca la nueva imagen dentro de `assets/` (por ejemplo `assets/minerales-hero.jpg`).
2. Cambia `heroImage` en `content.js` por la ruta del archivo.
3. Recomendado: imagen horizontal o cuadrada de buena resolución; la web recorta automáticamente para adaptarla.

La imagen de referencia se incluye como `assets/referencia.png`, y funciona como imagen alternativa si falta la imagen principal. Añade tu imagen propia como `assets/minerales-hero.jpg` para sustituirla.

## Publicar con GitHub + Vercel
1. Crea un repositorio en GitHub y sube todos los archivos de esta carpeta.
2. En Vercel, pulsa **Add New → Project** y conecta ese repositorio.
3. Framework Preset: **Other**. Build Command: vacío / None. Output Directory: `.` (raíz del proyecto).
4. Pulsa Deploy. Al actualizar `content.js`, `styles.css`, `index.html` o imágenes y hacer push a GitHub, Vercel volverá a publicar automáticamente.

## Nota de contenido
La web reproduce el estilo y estructura visual de la referencia, pero algunos textos de minería son informativos y deben revisarse/citarse antes de usar como publicación institucional o comercial. No es un catálogo de venta ni certifica reservas o producción.
