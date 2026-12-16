# leadsy-web

Rediseño de la web de [Leadsy](https://www.leadsy.com.co): agentes comerciales con IA para WhatsApp. Sitio estático de una sola página.

## Estructura
- `index.html`: página principal
- `politica-de-datos/`: política de tratamiento de datos (Ley 1581 de 2012)
- `404.html`, `robots.txt`, `sitemap.xml`
- `assets/`: CSS, JS (GSAP local), fuentes (Sora e Inter) e imágenes
- `_proyecto/`: brief, contrato de diseño, pendientes, bitácora y capturas. GitHub Pages no publica carpetas que empiezan por `_`.

## Ver en local
```bash
python3 -m http.server 8000
```
Y abrir http://localhost:8000

## Antes de publicar
Revisar `pendientes.md`: faltan los datos legales (razón social, NIT, dirección, correo) y el ID de Google Analytics (`GA_ID` en `assets/js/main.js`).

## Publicación (GitHub Pages)
1. Ahora: GitHub Pages desde `main` / raíz, en la dirección temporal `https://soysebastianrincon-del.github.io/leadsy-web/`, con `noindex`.
2. Al conectar el dominio: agregar el archivo `CNAME` con `www.leadsy.com.co`, apuntar el DNS a GitHub Pages y quitar las etiquetas `noindex` marcadas como TEMPORAL en `index.html` y `politica-de-datos/index.html`.
