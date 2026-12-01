# Paladar 3.2.1 — sitio web beta

Página web de demostración para **Paladar 3.2.1**, paladar en Guanabacoa, La Habana.
HTML5 + CSS3 + JavaScript vanilla, sin frameworks ni pasos de build. Lista para
GitHub Pages.

- **Fuente de contenido:** `SPEC.md` + `data/negocio.json` (datos reales del informe;
  lo desconocido queda marcado como "pendiente de confirmar", nunca inventado).
- **Canal principal de contacto:** WhatsApp `wa.me/5359753413`.

## Verla en local

- Abrir `index.html` directamente: funciona (todo el contenido está en el HTML).
- Para que además cargue `data/negocio.json` (ligado de datos en vivo) sírvela con
  un servidor estático:

```powershell
# desde esta carpeta
python -m http.server 8080
# luego abre http://localhost:8080
```

## Estructura

```
index.html            página única (inicio, carta, la casa, fotos, contacto)
404.html              página de error amistosa
robots.txt
favicon.svg
css/
  tokens.css          variables: color, tipografía, espaciado, sombras
  base.css            reset, tipografía base, utilidades
  components.css      cabecera, botones, sellos, formulario, lightbox, WhatsApp, pie
  sections.css        estilos por sección (hero, carta, galería, contacto)
  main.css            importa los anteriores (único CSS del HTML)
js/
  main.js             inicio y orquestación (type="module")
  components/
    icons.js          iconos SVG dibujados (un solo trazo)
    menu.js           menú hamburguesa, cabecera al scroll, enlace activo
    gallery.js        lightbox (Esc, flechas, foco atrapado)
    form.js           validación + composición del mensaje
    whatsapp.js       construcción de enlaces wa.me
assets/
  images/             ilustraciones de referencia (SVG) + portada og:image
  fonts/              Montserrat e Inter auto-hospedadas (woff2)
data/
  negocio.json        fuente única de verdad del contenido
PENDIENTES-ALPHA.md   lo reservado para la fase alpha
```

## Actualizar contenido

Edita `data/negocio.json`: teléfonos, horario, dirección, carta, galería.
El HTML se liga al JSON al cargar (atributos `data-bind`); si el JSON no está
disponible, el HTML estático sigue mostrando el mismo contenido.

## Desplegar en GitHub Pages

1. Crea el repo (p. ej. `paladar-3-2-1`) y sube esta carpeta.
2. En **Settings → Pages → Build and deployment**: *Deploy from a branch*,
   rama `main`, carpeta `/ (root)`.
3. Espera el deploy y abre `https://janterinsight.github.io/paladar-3-2-1/`.

Para **dominio propio** (fase alpha): crear `CNAME` con el dominio en la raíz del
repo y añadir los registros DNS; GitHub Pages ya lo admite sin cambios de código.

## Verificado / por verificar

- [x] Móvil (<640px), tablet y escritorio
- [x] Menú hamburguesa, lightbox (Esc/flechas), formulario con validación
- [x] Enlaces `wa.me` generados desde el número real
- [x] Contraste AA, foco visible, etiquetas en inputs, `aria-label` en botones de icono
- [ ] Prueba real del enlace WhatsApp desde un celular
- [ ] Prueba del deploy público y de la vista previa del enlace en WhatsApp