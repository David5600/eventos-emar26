// Guarda datos en el navegador (localStorage). Sin servidor: sirve como demo.
const prefijo = "emar26:";

export function leer(clave, porDefecto) {
  try {
    const dato = localStorage.getItem(prefijo + clave);
    return dato ? JSON.parse(dato) : porDefecto;
  } catch {
    return porDefecto;
  }
}

export function guardar(clave, valor) {
  try {
    localStorage.setItem(prefijo + clave, JSON.stringify(valor));
  } catch {
    /* sin espacio o modo privado: se ignora */
  }
}

export const nuevoId = () =>
  Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

export async function cifrar(texto) {
  try {
    const bytes = new TextEncoder().encode(texto);
    const hash = await crypto.subtle.digest("SHA-256", bytes);
    return Array.from(new Uint8Array(hash))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
  } catch {
    return "plano:" + texto;
  }
}

export const fechaCorta = (iso) =>
  new Date(iso).toLocaleDateString("es-PE", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
