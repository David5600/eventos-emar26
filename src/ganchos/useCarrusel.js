import { useCallback, useEffect, useState } from "react";

// Carrusel automático con pausa. Devuelve el índice actual y los controles.
export function useCarrusel(total, ms = 4000, activo = true) {
  const [indice, setIndice] = useState(0);
  const [pausado, setPausado] = useState(false);

  const siguiente = useCallback(
    () => setIndice((i) => (i + 1) % total),
    [total],
  );
  const anterior = useCallback(
    () => setIndice((i) => (i - 1 + total) % total),
    [total],
  );

  useEffect(() => {
    if (!activo || pausado || total < 2) return;
    const t = setInterval(siguiente, ms);
    return () => clearInterval(t);
  }, [activo, pausado, total, ms, siguiente, indice]);

  return {
    indice,
    ir: setIndice,
    siguiente,
    anterior,
    pausar: () => setPausado(true),
    seguir: () => setPausado(false),
  };
}
