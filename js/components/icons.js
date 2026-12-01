/* ==========================================================================
   icons.js — sistema de iconos dibujados (24px, trazo 1.8, un solo estilo)
   Devuelve strings SVG listos para insertar en el HTML.
   ========================================================================== */

const PATHS = {
  criolla: `
    <rect x="5" y="11" width="14" height="7.5" rx="2"/>
    <path d="M3.5 11h17"/>
    <path d="M12 8V6"/>
    <path d="M9 5.2c0-1.1 1-1.1 1-2.2"/>
    <path d="M15 5.2c0-1.1 1-1.1 1-2.2"/>`,
  italiana: `
    <path d="M7 3v4.5a2.5 2.5 0 0 0 5 0V3"/>
    <path d="M14 3v4.5a2.5 2.5 0 0 0 5 0V3"/>
    <path d="M9.5 10v11"/>
    <path d="M14 10v3"/>`,
  mexicana: `
    <path d="M12 4.5c1.4 0 2.6 1 2.6 2.6 0 3-1.9 6.2-4.8 8.3-1.5 1.1-3.4.6-4-1-.5-1.4.4-2.8 1.9-3.8 2-1.4 3.3-3.2 4.3-6.1Z"/>
    <path d="M12 4.5c0-1.4.8-2.2 2.2-2.4"/>`,
  asiatica: `
    <path d="M4 11.5h16a8 8 0 0 1-16 0Z"/>
    <path d="M9 11.5a3 3 0 0 1 6 0"/>
    <path d="M14.5 3.5 18 9"/>
    <path d="M18 3.5 15 9"/>`,
  pescado: `
    <path d="M3.5 12c3-4.2 6.6-6 9.5-6 2.4 0 4.3 1.2 5.5 2.6-1.2 1.4-3.1 2.6-5.5 2.6-2.9 0-6.5-1.8-9.5.8Z"/>
    <path d="M20.5 8.6 22.5 12l-2 3.4"/>
    <circle cx="7.5" cy="10.6" r="0.4" fill="currentColor" stroke="none"/>`,
  pizza: `
    <path d="M12 4c4 3.2 7 9.2 7 13H5c0-3.8 3-9.8 7-13Z"/>
    <circle cx="10" cy="11.5" r="1"/>
    <circle cx="14.5" cy="13.5" r="1"/>
    <path d="M8.5 15.5h7"/>`,
  domicilio: `
    <path d="M6 9.5h12l-1.2 9.2a2 2 0 0 1-2 1.8H9.2a2 2 0 0 1-2-1.8L6 9.5Z"/>
    <path d="M9 9.5V7.2a3 3 0 0 1 6 0v2.3"/>
    <path d="M10 13.5h4"/>`,
  sarten: `
    <circle cx="10" cy="14" r="6.2"/>
    <path d="M14.8 10.2 20.5 4.5"/>
    <path d="M18.5 6.5 20 8"/>`,
  reloj: `
    <circle cx="12" cy="12" r="8.5"/>
    <path d="M12 7.2V12l3.2 2"/>`,
  chispa: `
    <path d="M12 3.2l2.3 5.4 5.6.8-4.1 4 1 5.6L12 16.2 7.2 19l1-5.6-4.1-4 5.6-.8L12 3.2Z"/>`,
  estrella: `
    <path d="M12 3.6l2.6 5.3 5.8.9-4.2 4.1 1 5.8L12 16.9l-5.2 2.8 1-5.8-4.2-4.1 5.8-.9L12 3.6Z"/>`,
  check: `
    <path d="M4.5 12.6l4.9 4.9L19.6 6.8"/>`,
  whatsapp: `
    <path d="M12.04 2C6.6 2 2.2 6.4 2.2 11.84c0 1.94.56 3.75 1.54 5.28L2 22l4.94-1.7a9.9 9.9 0 0 0 5.1 1.4c5.44 0 9.84-4.4 9.84-9.84S17.48 2 12.04 2Zm0 17.9c-1.6 0-3.09-.45-4.37-1.24l-.31-.19-3.2 1.1 1.1-3.14-.2-.33a8.06 8.06 0 0 1-1.2-4.26c0-4.46 3.63-8.09 8.09-8.09 4.46 0 8.08 3.63 8.08 8.09 0 4.46-3.62 8.06-8.08 8.06Z" fill="currentColor" stroke="none"/>
    <path d="M16.64 14.05c-.25-.13-1.4-.69-1.62-.77-.22-.08-.38-.13-.54.13-.16.25-.62.77-.76.93-.14.16-.28.18-.52.06-.25-.13-1.04-.38-1.98-1.22-.74-.66-1.23-1.47-1.37-1.72-.14-.25-.02-.39.11-.51.11-.11.25-.29.38-.43.12-.15.16-.25.25-.42.08-.16.04-.31-.02-.44-.06-.12-.54-1.3-.74-1.78-.2-.47-.4-.4-.55-.41h-.46c-.16 0-.42.06-.64.3-.22.25-.85.83-.85 2.03s.87 2.35 1 2.51c.12.17 1.7 2.72 4.13 3.72 2.43 1 2.43.68 2.87.64.44-.04 1.42-.58 1.62-1.15.2-.56.2-1.05.14-1.15-.06-.1-.22-.16-.47-.29Z" fill="currentColor" stroke="none"/>`,
  cerrar: `
    <path d="M6 6l12 12M18 6 6 18"/>`,
  anterior: `
    <path d="M14.5 5.5 8 12l6.5 6.5"/>`,
  siguiente: `
    <path d="M9.5 5.5 16 12l-6.5 6.5"/>`,
  pin: `
    <path d="M12 21s-6.2-5.4-6.2-10.2a6.2 6.2 0 1 1 12.4 0C18.2 15.6 12 21 12 21Z"/>
    <circle cx="12" cy="10.6" r="2.2"/>`,
};

/** Devuelve el SVG de un icono por nombre (string vacío si no existe). */
export function icon(nombre, { size = 24, className = "" } = {}) {
  const ruta = PATHS[nombre];
  if (!ruta) return "";
  return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" class="${className}">${ruta}</svg>`;
}

export default icon;