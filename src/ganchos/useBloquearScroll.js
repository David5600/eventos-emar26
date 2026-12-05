import { useEffect } from "react";

// Evita que la página de fondo se mueva mientras hay un panel o ventana abierta.
export function useBloquearScroll(activo) {
  useEffect(() => {
    if (!activo) return;
    const anterior = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = anterior;
    };
  }, [activo]);
}
