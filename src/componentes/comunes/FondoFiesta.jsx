import { useMemo } from "react";

const colores = [
  "var(--rosa)",
  "var(--celeste)",
  "var(--verde)",
  "var(--amarillo)",
  "var(--morado)",
];
const formas = ["globo", "confeti", "estrella", "aro"];

// Globos, confeti y estrellitas que flotan de fondo. Pura decoración (no estorba al hacer clic).
export default function FondoFiesta({ cantidad = 18 }) {
  const piezas = useMemo(
    () =>
      Array.from({ length: cantidad }, (_, i) => {
        const azar = (n) =>
          Math.abs(Math.sin((i + 1) * 12.9898 * n) * 43758.5453) % 1;
        return {
          id: i,
          forma: formas[i % formas.length],
          estilo: {
            left: `${azar(1) * 100}%`,
            width: `${10 + azar(2) * 22}px`,
            height: `${10 + azar(2) * 22}px`,
            animationDelay: `${-azar(3) * 20}s`,
            animationDuration: `${14 + azar(4) * 16}s`,
            "--color": colores[i % colores.length],
            "--giro": `${(azar(5) - 0.5) * 360}deg`,
            "--deriva": `${(azar(6) - 0.5) * 120}px`,
          },
        };
      }),
    [cantidad],
  );
  return (
    <div className="fondo-fiesta" aria-hidden="true">
      {piezas.map((p) => (
        <span
          key={p.id}
          className={`pieza pieza-${p.forma}`}
          style={p.estilo}
        />
      ))}
    </div>
  );
}
