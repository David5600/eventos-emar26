import { useRef } from "react";

// Efecto 3D: la tarjeta se inclina hacia el mouse y deja un brillo que la sigue.
export default function Inclinar({
  fuerza = 8,
  className = "",
  children,
  ...resto
}) {
  const ref = useRef(null);

  const mover = (e) => {
    const el = ref.current;
    if (!el || e.pointerType === "touch") return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--ry", `${(x - 0.5) * fuerza * 2}deg`);
    el.style.setProperty("--rx", `${(0.5 - y) * fuerza * 2}deg`);
    el.style.setProperty("--mx", `${x * 100}%`);
    el.style.setProperty("--my", `${y * 100}%`);
  };
  const salir = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };

  return (
    <div
      ref={ref}
      className={`inclinar ${className}`.trim()}
      onPointerMove={mover}
      onPointerLeave={salir}
      {...resto}
    >
      {children}
    </div>
  );
}
