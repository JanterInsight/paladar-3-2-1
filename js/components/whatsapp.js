/* ==========================================================================
   whatsapp.js — construcción de enlaces wa.me
   Normaliza el número (sin +, espacios ni guiones) y añade el texto opcional.
   ========================================================================== */

/** Construye una URL de wa.me a partir de un número en cualquier formato. */
export function construirEnlaceWhatsApp(numero, mensaje = "") {
  const soloDigitos = String(numero ?? "").replace(/[^\d]/g, "");
  if (!soloDigitos) return "#";
  const texto = mensaje.trim()
    ? `?text=${encodeURIComponent(mensaje.trim())}`
    : "";
  return `https://wa.me/${soloDigitos}${texto}`;
}

/**
 * Convierte cada elemento con `data-wa="NUMERO"` en un enlace real a WhatsApp.
 * `data-wa-mensaje` (opcional) precarga el texto del chat.
 */
export function initWhatsApp(root = document) {
  root.querySelectorAll("[data-wa]").forEach((el) => {
    const numero = el.getAttribute("data-wa");
    const mensaje = el.getAttribute("data-wa-mensaje") || "";
    const enlace = construirEnlaceWhatsApp(numero, mensaje);

    if (el.tagName === "A") {
      el.setAttribute("href", enlace);
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener");
      if (!el.querySelector(".u-visually-hidden, .btn__wa-text")) {
        // Asegura un texto accesible cuando el botón es solo icono
        const nombre = el.getAttribute("aria-label") || "";
        if (nombre) el.setAttribute("aria-label", nombre);
      }
    } else {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        window.open(enlace, "_blank", "noopener");
      });
    }
  });
}

export default initWhatsApp;