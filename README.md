# leadsy-web

Rediseño de la web de [Leadsy](https://www.leadsy.com.co): agentes comerciales con IA para WhatsApp. Sitio estático de una sola página.

## Estructura
- `index.html`: página principal
- `politica-de-datos/`: política de tratamiento de datos (Ley 1581 de 2012)
- `404.html`, `robots.txt`, `sitemap.xml`
- `assets/`: CSS, JS (GSAP local), fuentes (Sora e Inter) e imágenes
- `brief.md`, `contrato-diseno.md`, `pendientes.md`, `bitacora.md`: documentos del proyecto
- `capturas/`: capturas de revisión

## Ver en local
```bash
python3 -m http.server 8000
```
Y abrir http://localhost:8000

## Antes de publicar
Revisar `pendientes.md`: faltan los datos legales (razón social, NIT, dirección, correo) y el ID de Google Analytics (`GA_ID` en `assets/js/main.js`).
