import { useEffect, useState } from "react";

// Posición del scroll, dirección y porcentaje recorrido (para la barra de progreso).
export function useDesplazamiento() {
  const [estado, setEstado] = useState({ y: 0, bajando: false, progreso: 0 });

  useEffect(() => {
    let anterior = window.scrollY;
    let esperando = false;
    const alMover = () => {
      if (esperando) return;
      esperando = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        const total =
          document.documentElement.scrollHeight - window.innerHeight;
        setEstado((e) => ({
          y,
          bajando: Math.abs(y - anterior) < 6 ? e.bajando : y > anterior,
          progreso: total > 0 ? (y / total) * 100 : 0,
        }));
        anterior = y;
        esperando = false;
      });
    };
    alMover();
    window.addEventListener("scroll", alMover, { passive: true });
    window.addEventListener("resize", alMover);
    return () => {
      window.removeEventListener("scroll", alMover);
      window.removeEventListener("resize", alMover);
    };
  }, []);

  return estado;
}
