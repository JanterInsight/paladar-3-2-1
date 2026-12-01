/* ==========================================================================
   form.js — validación y envío del formulario de contacto (sin backend)
   Si el correo del negocio está confirmado en data/negocio.json, envía por
   mailto: con asunto y cuerpo prellenados. Mientras no lo esté, compone el
   mensaje y lo lleva a WhatsApp (canal real y funcional hoy).
   ========================================================================== */

import { construirEnlaceWhatsApp } from "./whatsapp.js";

const REGLAS = {
  nombre: {
    test: (v) => v.trim().length >= 3,
    error: "Escribe tu nombre (al menos 3 letras).",
  },
  telefono: {
    test: (v) => v.replace(/[^\d]/g, "").length >= 6,
    error: "Escribe un teléfono válido, con al menos 6 dígitos.",
  },
  email: {
    test: (v) => v.trim() === "" || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()),
    error: "Ese correo no parece válido (o déjalo vacío).",
  },
  mensaje: {
    test: (v) => v.trim().length >= 10,
    error: "Cuéntanos qué necesitas en al menos 10 caracteres.",
  },
};

function limpiarEstado(campo) {
  campo.classList.remove("has-error");
  campo.setAttribute("data-invalid", "");
  const input = campo.querySelector("input, textarea");
  if (input) input.removeAttribute("aria-invalid");
}

function marcarError(campo, mensaje) {
  campo.classList.add("has-error");
  campo.setAttribute("data-invalid", "true");
  campo.querySelector(".field__error").textContent = mensaje;
  const input = campo.querySelector("input, textarea");
  if (input) input.setAttribute("aria-invalid", "true");
}

export function initForm(datos, root = document) {
  const form = root.querySelector("#contacto-form");
  if (!form) return;

  const estado = form.querySelector(".form__status");
  const emailDestino =
    (datos && datos.contacto && datos.contacto.email) || null;
  const numero = form.getAttribute("data-wa-numero") || "5359753413";

  const campos = Array.from(form.querySelectorAll("[data-campo]"));
  campos.forEach((campo) => {
    const input = campo.querySelector("input, textarea");
    if (!input) return;
    input.addEventListener("input", () => {
      if (campo.classList.contains("has-error")) limpiarEstado(campo);
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    estado.classList.remove("is-visible");

    // Validación campo a campo
    let primerError = null;
    campos.forEach((campo) => {
      const nombre = campo.getAttribute("data-campo");
      const input = campo.querySelector("input, textarea");
      const regla = REGLAS[nombre];
      if (!regla || !input) return;
      if (!regla.test(input.value)) {
        marcarError(campo, regla.error);
        if (!primerError) primerError = input;
      } else {
        limpiarEstado(campo);
      }
    });

    if (primerError) {
      estado.textContent = "Revisa los campos marcados y vuelve a enviar.";
      estado.classList.add("is-visible");
      primerError.focus();
      return;
    }

    const get = (n) => form.querySelector(`[data-campo="${n}"] input, [data-campo="${n}"] textarea`).value.trim();
    const nombre = get("nombre");
    const telefono = get("telefono");
    const email = get("email");
    const mensaje = get("mensaje");

    const asunto = `Mensaje desde la web de Paladar 3.2.1 — ${nombre}`;
    const cuerpo = [
      `Hola Paladar 3.2.1,`,
      ``,
      mensaje,
      ``,
      `— Nombre: ${nombre}`,
      `— Teléfono: ${telefono}`,
      email ? `— Correo: ${email}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    if (emailDestino) {
      // Ruta prevista cuando se confirme el correo del negocio (o Formspree)
      window.location.href = `mailto:${emailDestino}?subject=${encodeURIComponent(
        asunto
      )}&body=${encodeURIComponent(cuerpo)}`;
      estado.textContent =
        "Abrimos tu correo con el mensaje listo: solo dale a Enviar.";
    } else {
      // Sin correo confirmado: el mensaje viaja por WhatsApp, canal real hoy
      const enlace = construirEnlaceWhatsApp(
        numero,
        `${asunto}\n\n${cuerpo}`
      );
      window.open(enlace, "_blank", "noopener");
      estado.textContent =
        "Listo: te abrimos WhatsApp con el mensaje escrito. Solo dale a enviar.";
      form.reset();
    }
    estado.classList.add("is-visible");
  });
}

export default initForm;