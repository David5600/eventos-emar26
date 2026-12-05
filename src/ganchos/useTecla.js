import { useEffect } from "react";

// Ejecuta una función al presionar una tecla (por ejemplo Escape o las flechas).
export function useTecla(manejador, activo = true) {
  useEffect(() => {
    if (!activo) return;
    const alPresionar = (e) => manejador(e);
    window.addEventListener("keydown", alPresionar);
    return () => window.removeEventListener("keydown", alPresionar);
  }, [manejador, activo]);
}
