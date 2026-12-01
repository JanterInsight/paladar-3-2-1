/* ==========================================================================
   menu.js — menú hamburguesa (<640px), cabecera con sombra al scroll
   y enlace activo según la sección visible.
   ========================================================================== */

export function initMenu(root = document) {
  const header = root.querySelector(".site-header");
  const toggle = root.querySelector(".nav-toggle");
  const panel = root.querySelector(".mobile-nav");

  /* --- Menú móvil ------------------------------------------------------- */
  if (toggle && panel) {
    const cerrar = () => {
      panel.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    };

    toggle.addEventListener("click", () => {
      const abierto = panel.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(abierto));
      toggle.setAttribute(
        "aria-label",
        abierto ? "Cerrar el menú" : "Abrir el menú"
      );
    });

    // Cerrar al tocar un enlace del panel
    panel.addEventListener("click", (e) => {
      if (e.target.closest("a")) cerrar();
    });

    // Cerrar con Escape o clic fuera de la cabecera
    root.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && panel.classList.contains("is-open")) {
        cerrar();
        toggle.focus();
      }
    });
    root.addEventListener("click", (e) => {
      if (
        panel.classList.contains("is-open") &&
        !e.target.closest(".site-header")
      ) {
        cerrar();
      }
    });

    // Al pasar a escritorio, el panel deja de aplicar
    window.matchMedia("(min-width: 60em)").addEventListener("change", (ev) => {
      if (ev.matches) cerrar();
    });
  }

  /* --- Sombra de la cabecera al bajar ----------------------------------- */
  if (header) {
    const onScroll = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* --- Enlace activo según sección visible ------------------------------ */
  const secciones = Array.from(root.querySelectorAll("main section[id]"));
  const enlaces = Array.from(
    root.querySelectorAll('.nav__link[href^="#"], .mobile-nav__link[href^="#"]')
  );
  if (secciones.length && enlaces.length && "IntersectionObserver" in window) {
    const marcar = (id) => {
      enlaces.forEach((a) => {
        const activo = a.getAttribute("href") === `#${id}`;
        if (activo) a.setAttribute("aria-current", "true");
        else a.removeAttribute("aria-current");
      });
    };
    const observer = new IntersectionObserver(
      (entradas) => {
        const visible = entradas
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) marcar(visible.target.id);
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: [0, 0.25, 0.5, 1] }
    );
    secciones.forEach((s) => observer.observe(s));
  }
}

export default initMenu;