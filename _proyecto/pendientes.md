# Pendientes — Leadsy

## Datos que confirmar con Leadsy
- [ ] Logos reales de clientes (la web actual dice "Empresas que venden más gracias a Leadsy" pero no muestra ninguno). Sin logos no se pone esa sección.
- [ ] "620+ reseñas en G2": no se encontró perfil de Leadsy en G2. Se quitó del rediseño hasta tener el enlace.
- [ ] "Más de 1.000 empresas activas": se dejó en una sola frase (cierre). Confirmar que es real.
- [ ] CTA final: se cambió "Tu asistente de IA, totalmente garantizado" por "Tu próximo cliente ya está escribiendo. Que alguien le responda." Si Leadsy ofrece una garantía concreta (ej. devolución), se puede volver a mencionar con sus condiciones.
- [x] Precios: se dejan tal cual, sin nota de moneda (pedido de Sebastián, 2026-12-16).
- [ ] Ejemplos por industria (una línea por sector): los escribimos nosotros como guía; Leadsy debe validarlos o dar los 3 agentes reales de cada sector.
- [ ] La conversación del hero es un ejemplo ilustrativo (inmobiliaria). Confirmar que les sirve o dar un caso real.
- [ ] Integraciones: ¿se pueden mostrar logos oficiales de WhatsApp, Instagram, Shopify, etc.? Por ahora van íconos genéricos.

## Página Trafficker Digital y mejoras por competencia (2026-12-16)
- [ ] Proceso de pauta (Diagnóstico → Estrategia y creativos → Lanzamiento → Optimización → Informe): lo escribimos nosotros como guía; validar que así trabaja Leadsy y con qué frecuencia se entrega el informe.
- [ ] Plataformas de pauta: se pusieron solo Instagram, Facebook y WhatsApp (Meta). ¿También Google Ads o TikTok?
- [ ] ¿La pauta se vende sola o solo junto al agente? (FAQ marcada PENDIENTE en la página).
- [ ] ¿La inversión en anuncios va aparte del valor del servicio? (FAQ marcada PENDIENTE). ¿Se quiere mostrar precio del servicio?
- [ ] Paso a una persona (el agente transfiere a un asesor con resumen): confirmar que Leadsy lo hace así. Ejemplo de "Andrea, asesora" es ilustrativo.
- [ ] "Cómo funciona" en 3 pasos y entrenamiento con web/catálogo/PDF: confirmar.
- [ ] Ideas de la competencia que NO se pusieron por falta de datos reales: logos de clientes, testimonios con cifras, sello de proveedor oficial de la API de WhatsApp (evita bloqueos), calculadora de retorno. Si Leadsy tiene alguno, se agrega.

## Legales (bloquean publicación)
- [x] Pie y política: por decisión de Sebastián (2026-12-16) van solo como "Leadsy", sin NIT ni dirección; correo crmleadsy@gmail.com. Nota: la Ley 1581 pide identificar al responsable del tratamiento; si un cliente o abogado lo exige, agregar razón social y NIT en la política.
- [ ] Gmail dueño de Search Console y Google Analytics; ID de medición G-XXXXXXX (va en assets/js/main.js, constante GA_ID).
- [ ] Dominio definitivo para canonical, sitemap y Open Graph (se asumió https://www.leadsy.com.co).

## Publicación
- [ ] Activar GitHub Pages: Settings → Pages → Deploy from a branch → main / (root). Si el repo es privado y la cuenta es gratuita, Pages no está disponible: hay que hacerlo público como las otras webs.
- [ ] Al pasar a www.leadsy.com.co: archivo CNAME, DNS hacia GitHub Pages, quitar noindex TEMPORAL, activar HTTPS en Settings → Pages.

## Cambios pedidos 2026-12-16 (tarde) — hechos
- [x] "Pauta" en el menú después de Plataforma (lleva a /trafficker-digital/).
- [x] ROAS de 5x a 35x (dato de Sebastián) en la sección de pauta del inicio y en la página de pauta, con nota "Cada negocio es distinto".
- [x] Pie: Leadsy, correo (el bloque de medios de pago se quitó después por pedido de Sebastián).
- [x] Conversación del hero dentro de una caja de alto fijo: ya no hace saltar la página.
- [x] Audios, imágenes, agenda y automatizaciones: bloque nuevo + nota de voz en la conversación del hero.
- [x] Quitado todo lo de "14 días de prueba" y "sin tarjeta".

## Comentario del cliente 2026-12-17 (audio): "la página es muy larga, ¿se puede con pestañitas?" — hecho
- [x] "Plataforma" en 5 pestañas (Responde 24/7, Califica leads, Da seguimiento, Pasa a tu equipo, Audios e imágenes).
- [x] "Cómo funciona" en 2 pestañas (Los 3 pasos / Lo que cambia en tu negocio).
- [x] Celular: barra fija de temas debajo del menú que marca la sección actual; industrias y planes se deslizan de lado.
- Resultado: escritorio de ~11.400 px a ~8.800 px; celular de ~18.400 px a ~10.500 px.

## Google (2026-12-18)
- [x] Google Analytics: propiedad "Leadsy" (G-1VW5YD4VB0) dentro de la cuenta Since de soysebastianrincon@gmail.com; solo carga si la persona acepta cookies. Cuenta clic_whatsapp por botón.
- [x] Search Console: propiedad de dominio leadsy.com.co (cuenta soysebastianrincon@gmail.com), verificada con registro TXT en mi.com.co.
- [ ] Si se quiere que crmleadsy@gmail.com sea dueño/usuario, agregarlo en Search Console y Analytics.
