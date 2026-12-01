/* ==========================================================================
   main.js — inicio y orquestación (type="module")
   1. Carga data/negocio.json (fuente única de verdad del contenido).
   2. Si carga, liga sus valores al HTML ya servido (data-bind / -href / -src /
      -attr / -svg). Si no carga, el HTML estático se queda tal cual.
   3. Enciende los componentes: menú, WhatsApp, galería y formulario.
   ========================================================================== */

import { icon } from "./components/icons.js";
import { initWhatsApp } from "./components/whatsapp.js";
import { initMenu } from "./components/menu.js";
import { initGallery } from "./components/gallery.js";
import { initForm } from "./components/form.js";

const DATA_URL = "./data/negocio.json";

async function cargarDatos() {
  try {
    const respuesta = await fetch(DATA_URL, { cache: "no-cache" });
    if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`);
    return await respuesta.json();
  } catch (error) {
    // Sin JSON (p. ej. abierto por file://) el contenido estático del HTML
    // sigue siendo válido: nada se rompe.
    console.warn(
      "[paladar] data/negocio.json no disponible; se mantiene el contenido estático.",
      error
    );
    return null;
  }
}

function porRuta(objeto, ruta) {
  return ruta.split(".").reduce((acc, clave) => {
    return acc == null ? acc : acc[clave];
  }, objeto);
}

/** Liga los valores del JSON al HTML ya servido (nunca al revés: sin JSON
 *  el HTML estático es el contenido de respaldo). */
function ligarDatos(datos, root = document) {
  if (!datos) return;

  root.querySelectorAll("[data-bind]").forEach((el) => {
    const valor = porRuta(datos, el.dataset.bind);
    if (valor != null && typeof valor !== "object") el.textContent = valor;
  });

  root.querySelectorAll("[data-bind-href]").forEach((el) => {
    const valor = porRuta(datos, el.dataset.bindHref);
    if (valor) el.setAttribute("href", valor);
  });

  root.querySelectorAll("[data-bind-src]").forEach((el) => {
    const valor = porRuta(datos, el.dataset.bindSrc);
    if (valor) el.setAttribute("src", valor);
  });

  root.querySelectorAll("[data-bind-attr]").forEach((el) => {
    const [ruta, ...atributos] = el.dataset.bindAttr.split(":");
    const valor = porRuta(datos, ruta);
    if (valor != null) el.setAttribute(atributos.join(":"), valor);
  });

  root.querySelectorAll("[data-bind-svg]").forEach((el) => {
    const valor = porRuta(datos, el.dataset.bindSvg);
    el.innerHTML = valor ? icon(valor) : "";
  });
}

/** Detalles menores: año del pie y compactado del botón flotante cerca del pie. */
function initExtras(root = document) {
  const anio = root.querySelector("#anio");
  if (anio) anio.textContent = String(new Date().getFullYear());

  const flotante = root.querySelector(".wa-float");
  const pie = root.querySelector(".site-footer");
  if (flotante && pie && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      ([entrada]) => flotante.classList.toggle("is-compact", entrada.isIntersecting),
      { threshold: 0 }
    );
    observer.observe(pie);
  }
}

async function main(root = document) {
  const datos = await cargarDatos();
  ligarDatos(datos, root);
  initMenu(root);
  initWhatsApp(root);
  initGallery(root);
  initForm(datos, root);
  initExtras(root);
}

main();