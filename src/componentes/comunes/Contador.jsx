import { useEffect, useState } from "react";
import { useAparecer } from "../../ganchos/useAparecer";

// Número que sube de 0 hasta "hasta" cuando se ve en pantalla.
export default function Contador({
  hasta,
  prefijo = "",
  sufijo = "",
  duracion = 1800,
}) {
  const [ref, visible] = useAparecer();
  const [valor, setValor] = useState(0);

  useEffect(() => {
    if (!visible) return;
    let cuadro;
    const inicio = performance.now();
    const paso = (ahora) => {
      const t = Math.min((ahora - inicio) / duracion, 1);
      setValor(Math.round(hasta * (1 - Math.pow(1 - t, 3))));
      if (t < 1) cuadro = requestAnimationFrame(paso);
    };
    cuadro = requestAnimationFrame(paso);
    return () => cancelAnimationFrame(cuadro);
  }, [visible, hasta, duracion]);

  return (
    <span ref={ref}>
      {prefijo}
      {valor}
      {sufijo}
    </span>
  );
}
