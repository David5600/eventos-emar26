import { useState } from "react";
import Icono from "./Iconos";

// Muestra estrellas (solo lectura) o permite elegirlas de 1 a 5 (con "cambiar").
export default function Estrellas({ valor = 0, cambiar, tam = 20 }) {
  const [sobre, setSobre] = useState(0);
  const activo = sobre || valor;

  return (
    <span
      className={`estrellas ${cambiar ? "estrellas-editables" : ""}`}
      role={cambiar ? "radiogroup" : "img"}
      aria-label={`${valor} de 5 estrellas`}
      onMouseLeave={() => setSobre(0)}
    >
      {[1, 2, 3, 4, 5].map((n) => {
        const llena = n <= Math.round(activo);
        const contenido = <Icono nombre="estrella" tam={tam} />;
        return cambiar ? (
          <button
            type="button"
            key={n}
            className={`estrella ${llena ? "llena" : ""}`}
            onMouseEnter={() => setSobre(n)}
            onClick={() => cambiar(n)}
            aria-label={`${n} ${n === 1 ? "estrella" : "estrellas"}`}
            role="radio"
            aria-checked={n === valor}
          >
            {contenido}
          </button>
        ) : (
          <span key={n} className={`estrella ${llena ? "llena" : ""}`}>
            {contenido}
          </span>
        );
      })}
    </span>
  );
}
