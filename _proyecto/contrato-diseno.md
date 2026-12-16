# Contrato de diseño — Leadsy

Sin sello de IA: ver skill web-sin-sello-ia.

## Dirección
Inspirado en los principios de respond.io: hero oscuro con brillo de color, maqueta grande del producto como protagonista, secciones que alternan oscuro/claro, tipografía sans en negrita, mucho aire. Todo en la paleta teal del logo de Leadsy.
Efecto protagonista (uno): la conversación de WhatsApp del hero que se arma sola y la ficha del lead que cambia de estado (Nuevo → Calificado → Visita agendada).

## Colores
- Tinta (fondos oscuros): #071A19 · tinta 2: #0D2725
- Teal marca (logo): #008080 · teal oscuro: #006666
- Menta (acentos sobre oscuro, botón principal en oscuro): #66C1C6 · menta suave: #E3F3F3
- Papel: #FFFFFF · niebla (secciones claras alternas): #F3F6F5 · línea: #E1E8E6
- Texto: #12211F · texto suave: #51615E · texto sobre oscuro: #C9D8D6
- Brillo del hero: radiales teal #008080 y azul #3B8BFF (de la paleta original de Leadsy) sobre la tinta.

## Tipografía
- Títulos: Sora 600/700 — geométrica y redondeada como las letras del logo. Interletrado -0.02em.
- Texto: Inter 400/500/600 (la misma familia sobria que usa la referencia).
- Ambas guardadas en assets/fonts (sin llamar a Google).
- Escala: h1 clamp(40px, 6vw, 72px) · h2 clamp(30px, 4vw, 48px) · h3 20px · texto 17px/1.6 · pequeño 14px.

## Espaciado y forma
- Secciones: 120px arriba/abajo en escritorio, 80px en celular. Ancho máximo 1200px.
- Radios: 12px botones, 20px tarjetas, 28px maqueta del hero.
- Sombras discretas solo en maquetas; tarjetas con borde de 1px.
- Sin vidrio: todo sólido. El menú es transparente arriba y se vuelve tinta sólida al hacer scroll.

## Componentes
- Botón principal: fondo menta, texto tinta (en oscuro) / fondo teal, texto blanco (en claro). Alto 48px.
- Botón secundario: borde 1px, sin relleno.
- Hover: sube 1px y cambia tono; :active baja escala 0.98. Foco visible con anillo menta 2px.
- Acordeón FAQ con <details>.

## Estados
- Sin formularios: todos los contactos son por WhatsApp. Si se agrega formulario → casilla de autorización (plantilla 2) sin marcar.
- Movimiento reducido: la conversación del hero se muestra completa y quieta.

## Legal en el diseño
- Aviso de cookies: tarjeta sólida tinta abajo a la izquierda, "Aceptar" y "Rechazar" del mismo tamaño.
- Pie legal en la última franja del footer, texto 13px, con enlaces a Política de datos y "Configurar cookies".
