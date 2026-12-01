# Product

<!-- impeccable:product-schema 1 -->

> Inferido desde el brief explícito del proyecto (`SPEC.md` + `BETA-GUIDE.md`) porque el usuario
> indicó "procede" sin ronda de entrevista. Todo lo marcado como "pendiente de confirmar" en el
> SPEC sigue siendo desconocido y NO debe inventarse.

## Platform

web

## Stack

static HTML/CSS/JS vanilla (sin frameworks, sin build step, sin `package.json`) desplegado en
GitHub Pages. Decisión tomada por el brief del proyecto (SPEC.md): "HTML5 + CSS3 + JavaScript
vanilla (sin frameworks, sin build)"; URL objetivo
`https://janterinsight.github.io/paladar-3-2-1/`.

## Users

- **Consumidor final (la Habana / Guanabacoa y alrededores):** busca comida criolla, carnes,
  mariscos, arroces o pizzas, para comer en el local o a domicilio. Llega casi siempre desde el
  celular y su canal de confianza es WhatsApp.
- **Propietario de Paladar 3.2.1 (usuario indirecto de esta beta):** evalúa la demo para decidir
  si contrata la página. La beta existe para impresionarlo y cerrar la venta.

## Product Purpose

Página web beta de demostración para Paladar 3.2.1, un paladar en Guanabacoa (La Habana):
presentar el negocio (cocinas, horario, ubicación, contacto) con datos reales y demostrar al
cliente la calidad del trabajo para cerrar la venta.

## Positioning

Demo funcional, rápida de enviar y honesta: contenido real del negocio, canales reales
(WhatsApp), cero datos inventados. Servicio a domicilio como diferenciador frente a otros
anuncios de la zona.

## Operating Context

- Trabajo de la agencia **Zondeo** (servicio de diseño web). Flujo: investigación → informe
  (`informe_1.json`) → SPEC → beta → contacto → precios.
- Fuente de verdad de contenido: `SPEC.md` en esta misma carpeta.
- Contexto Cuba: conexión móvil limitada, WhatsApp como canal principal de contacto.

## Capabilities and Constraints

- Servicios reales: comida criolla, cocina italiana, platos mexicanos, cocina asiática, todo tipo
  de carnes y mariscos, arroces, pizzas, servicio a domicilio.
- Horario: todos los días 11:00 a.m.–10:00 p.m. Dirección: Guanabacoa, La Habana.
- WhatsApp principal: +53 5 9753413 → `https://wa.me/5359753413`. Contactos alternos:
  +53 77955188, +53 77957365, +53 77975826.
- Costo del envío: depende de la lejanía del lugar de residencia.
- Restricciones duras: vanilla only (prohibido React/Vue/Astro/Tailwind CLI); nada de datos
  inventados; Fase Alpha solo se PREPARA (no se construye) con `<!-- TODO(alpha) -->` +
  `PENDIENTES-ALPHA.md`.
- Las 9 fotos reales existen solo en el anuncio de Revolico y no son accesibles: la galería usa
  placeholders marcados para reemplazo.

## Brand Commitments

- Nombre: **Paladar 3.2.1**.
- Copy en español cubano natural, cercano.
- Dirección de color del brief: tono tierra/cocina (terracota o naranja cálido) acorde al
  paladar criollo; acento de alto contraste tipo verde WhatsApp. El brief sugiere la dirección,
  no los valores finales.
- Tipografía: sans-serif del sistema o Google Font (Inter / Poppins / Montserrat), sin bloquear
  el render.

## Evidence on Hand

- `SPEC.md` y `BETA-GUIDE.md` (este repo) = brief completo.
- `informe_1.json` (datos de negocio fuente, referenciado por el SPEC).
- Ausencias que el producto NO debe fabricar (todas "pendiente de confirmar"): persona a cargo,
  email, Facebook, Instagram, Telegram, reseñas/testimonios, fotos del local, dominio propio.
- Referencias del servicio: `Zondeo\Documentacion\precios.md`,
  `Zondeo\Documentacion\links-mis-paginas-web.md`.

## Product Principles

1. Datos reales primero: lo desconocido se marca "pendiente de confirmar", nunca se inventa.
2. Beta que vende: impresionante, funcional y rápida de enviar; la alpha se prepara, no se
   construye.
3. Vanilla y sin dependencias obligatorias: funciona en GitHub Pages sin build.
4. Móvil primero: la mayoría llega por celular y WhatsApp es el canal rey.
5. Accesible y rápido: contraste AA, foco visible, Lighthouse > 90.

## Accessibility & Inclusion

Contraste AA (4.5:1), navegación por teclado, labels en inputs, `aria-label` en botones de
icono, foco visible (`:focus-visible`), respeto a `prefers-reduced-motion`.