/* ==========================================================================
   gallery.js — lightbox vanilla para la galería
   Abre con click/Enter, navega con flechas, cierra con Esc o cliqueo fuera,
   atrapa el foco y devuelve el foco al disparador. Crea el modal en JS:
   sin JS no hay modal, pero las fotos siguen visibles.
   ========================================================================== */

import { icon } from "./icons.js";

function crearLightbox(root) {
  const lb = root.createElement("div");
  lb.className = "lightbox";
  lb.id = "lightbox";
  lb.setAttribute("role", "dialog");
  lb.setAttribute("aria-modal", "true");
  lb.setAttribute("aria-label", "Foto ampliada");
  lb.hidden = true;
  lb.innerHTML = `
    <button class="lightbox__btn lightbox__btn--close" type="button"
            data-lb="close" aria-label="Cerrar la foto">${icon("cerrar")}</button>
    <button class="lightbox__btn lightbox__btn--prev" type="button"
            data-lb="prev" aria-label="Foto anterior">${icon("anterior")}</button>
    <button class="lightbox__btn lightbox__btn--next" type="button"
            data-lb="next" aria-label="Foto siguiente">${icon("siguiente")}</button>
    <figure class="lightbox__figure">
      <div class="lightbox__frame">
        <img class="lightbox__image" alt="" />
      </div>
      <figcaption class="lightbox__caption"></figcaption>
    </figure>`;
  root.body.appendChild(lb);
  return lb;
}

export function initGallery(root = document) {
  const disparadores = Array.from(
    root.querySelectorAll("[data-gallery-trigger]")
  );
  if (!disparadores.length) return;

  const lb = root.getElementById("lightbox") || crearLightbox(root);
  const imagen = lb.querySelector(".lightbox__image");
  const caption = lb.querySelector(".lightbox__caption");
  const btnClose = lb.querySelector('[data-lb="close"]');
  const btnPrev = lb.querySelector('[data-lb="prev"]');
  const btnNext = lb.querySelector('[data-lb="next"]');

  let indice = 0;
  let ultimoFoco = null;

  const datos = (i) => {
    const el = disparadores[i];
    const img = el.querySelector("img");
    return {
      src: el.dataset.gallerySrc || (img ? img.getAttribute("src") : ""),
      alt: el.dataset.galleryAlt || (img ? img.getAttribute("alt") : ""),
      titulo: el.dataset.galleryTitle || "",
    };
  };

  const mostrar = (i) => {
    indice = (i + disparadores.length) % disparadores.length;
    const d = datos(indice);
    imagen.setAttribute("src", d.src);
    imagen.setAttribute("alt", d.alt);
    caption.innerHTML = d.titulo
      ? `<b>${d.titulo}</b>Imagen de referencia — se reemplazará por una foto real del negocio.`
      : `Imagen de referencia — se reemplazará por una foto real del negocio.`;
  };

  const abrir = (i, origen) => {
    ultimoFoco = origen || null;
    mostrar(i);
    lb.hidden = false;
    lb.classList.add("is-open");
    root.body.style.overflow = "hidden";
    btnClose.focus();
  };

  const cerrar = () => {
    lb.classList.remove("is-open");
    lb.hidden = true;
    root.body.style.overflow = "";
    if (ultimoFoco && typeof ultimoFoco.focus === "function") {
      ultimoFoco.focus();
    }
  };

  disparadores.forEach((el, i) => {
    el.addEventListener("click", () => abrir(i, el));
  });

  btnClose.addEventListener("click", cerrar);
  btnPrev.addEventListener("click", () => mostrar(indice - 1));
  btnNext.addEventListener("click", () => mostrar(indice + 1));

  // Clic fuera de la figura cierra
  lb.addEventListener("click", (e) => {
    if (!e.target.closest(".lightbox__figure, .lightbox__btn")) cerrar();
  });

  // Teclado: Esc cierra, flechas navegan, Tab queda atrapado en el modal
  root.addEventListener("keydown", (e) => {
    if (!lb.classList.contains("is-open")) return;
    if (e.key === "Escape") {
      e.preventDefault();
      cerrar();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      mostrar(indice - 1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      mostrar(indice + 1);
    } else if (e.key === "Tab") {
      const foco = [btnClose, btnPrev, btnNext];
      const primero = foco[0];
      const ultimo = foco[foco.length - 1];
      if (e.shiftKey && root.activeElement === primero) {
        e.preventDefault();
        ultimo.focus();
      } else if (!e.shiftKey && root.activeElement === ultimo) {
        e.preventDefault();
        primero.focus();
      }
    }
  });
}

export default initGallery;