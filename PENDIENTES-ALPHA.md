# Pendientes para la Fase Alpha

No se construyen en la beta: quedan preparados (estructura lista) y señalados en el
código con `<!-- TODO(alpha): ... -->` o `// TODO(alpha):`.

| Capacidad | Estado en la beta | Siguiente paso (alpha) |
|---|---|---|
| **Fotos reales** | Galería con 9 ilustraciones de referencia marcadas como tales | Reemplazar `assets/images/demo-*.svg` por las 9 fotos del anuncio de Revolico (JPG/WebP, `width`/`height` reales) |
| **Correo / Formspree** | El formulario compone el mensaje y lo lleva a WhatsApp; en `data/negocio.json` el campo `contacto.email` está en `null` | Al confirmar el correo (o cuenta Formspree) se activa el envío por `mailto:`/Formspree sin tocar HTML (ver `js/components/form.js`) |
| **Reservas / citas online** | Contenedor reservado en la sección Contacto (`<!-- TODO(alpha): integrar calendario -->`) | Integrar calendario de turnos |
| **CMS / edición de contenido** | Todo el contenido sale de `data/negocio.json` y se liga al HTML con `data-bind` | Migrar el JSON a CMS/API sin reescribir la página |
| **Blog / noticias** | JS modular y rutas preparadas (`noticias.html` pendiente) | Crear la ruta y su sección |
| **Testimonios reales** | No hay reseñas reales: sección omitida a propósito | Añadir reseñas verificadas cuando existan |
| **Redes sociales** | Marcadas "pendientes de confirmar" en Contacto | Publicar Facebook/Instagram/Telegram al confirmarlas |
| **Google Analytics / métricas** | Marcador en el `<head>` de `index.html` | Añadir el medidor |
| **Pagos / e-commerce** | La carta ya expone platos como líneas numeradas | Añadir precio y carrito cuando el negocio lo defina |
| **Dominio propio** | GitHub Pages funciona | `CNAME` + DNS (ver README) |
| **Precios** | No se muestran (no están en el informe) | Cuando el negocio los confirme, añadirlos a la carta |
| **Multi-idioma** | Copy concentrado en HTML y JSON, sin strings largos en JS | Extraer textos a objetos de idioma si se pide |

Cada línea cumple la regla del brief: preparado, no construido.