# Venezuela Mineral — versión corregida

## Qué corregí
- Incluí las imágenes dentro de `assets/` y actualicé rutas para que no dependan de imágenes remotas.
- Añadí fotografías a las tarjetas de minerales.
- Arreglé una declaración CSS mal escrita.
- Hice que “Ver detalles” abra y cierre la información contextual.
- Revisé el menú móvil y navegación por anclas.
- Añadí fallbacks si una imagen falta.
- Configuración simple para Vercel como sitio estático.

## Subir a GitHub
1. Descomprime este ZIP.
2. Sube **el contenido de esta carpeta** a la raíz del repositorio, no la carpeta contenedora.
3. Verifica que `index.html`, `styles.css`, `content.js`, `script.js`, `vercel.json` y `assets/` aparezcan al mismo nivel.
4. En Vercel: Framework Preset `Other`, Build Command vacío, Output Directory `.` o vacío, Root Directory `./`.
5. Redeploy y revisa el dominio asignado.

## Editar
- Textos, tarjetas, tablas e imágenes por recurso: `content.js`.
- Imágenes: reemplaza los JPG dentro de `assets/` conservando los nombres o cambia la ruta en `content.js`.
- Diseño: `styles.css`.
