# Pendientes — Leadsy

## Datos que confirmar con Leadsy
- [ ] Logos reales de clientes (la web actual dice "Empresas que venden más gracias a Leadsy" pero no muestra ninguno). Sin logos no se pone esa sección.
- [ ] "620+ reseñas en G2": no se encontró perfil de Leadsy en G2. Se quitó del rediseño hasta tener el enlace.
- [ ] "Más de 1.000 empresas activas": se dejó en una sola frase (cierre). Confirmar que es real.
- [ ] CTA final: se cambió "Tu asistente de IA, totalmente garantizado" por "Tu próximo cliente ya está escribiendo. Que alguien le responda." Si Leadsy ofrece una garantía concreta (ej. devolución), se puede volver a mencionar con sus condiciones.
- [ ] Moneda de los precios ($ — ¿USD o COP?) y si el precio tachado es una promoción con fecha.
- [ ] Ejemplos por industria (una línea por sector): los escribimos nosotros como guía; Leadsy debe validarlos o dar los 3 agentes reales de cada sector.
- [ ] La conversación del hero es un ejemplo ilustrativo (inmobiliaria). Confirmar que les sirve o dar un caso real.
- [ ] Integraciones: ¿se pueden mostrar logos oficiales de WhatsApp, Instagram, Shopify, etc.? Por ahora van íconos genéricos.

## Legales (bloquean publicación)
- [ ] Razón social y NIT de Leadsy.
- [ ] Dirección y ciudad.
- [ ] Correo para temas de datos personales.
- [ ] Gmail dueño de Search Console y Google Analytics; ID de medición G-XXXXXXX (va en assets/js/main.js, constante GA_ID).
- [ ] Dominio definitivo para canonical, sitemap y Open Graph (se asumió https://www.leadsy.com.co).

## Publicación
- [ ] Activar GitHub Pages: Settings → Pages → Deploy from a branch → main / (root). Si el repo es privado y la cuenta es gratuita, Pages no está disponible: hay que hacerlo público como las otras webs.
- [ ] Al pasar a www.leadsy.com.co: archivo CNAME, DNS hacia GitHub Pages, quitar noindex TEMPORAL, activar HTTPS en Settings → Pages.
