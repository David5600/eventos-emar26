import { useEffect } from "react";

export function useTitulo(titulo) {
  useEffect(() => {
    document.title = titulo
      ? `${titulo} | Eventos EMAR26`
      : "Eventos EMAR26 | Fiestas infantiles inolvidables";
  }, [titulo]);
}
