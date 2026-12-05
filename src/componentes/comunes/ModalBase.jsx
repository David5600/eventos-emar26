import { useCallback } from "react";
import { createPortal } from "react-dom";
import { useTecla } from "../../ganchos/useTecla";
import { useBloquearScroll } from "../../ganchos/useBloquearScroll";
import Icono from "./Iconos";

// Ventana emergente reutilizable (detalle de servicio, cotización...). Se cierra con Esc o tocando afuera.
export default function ModalBase({
  abierto,
  alCerrar,
  titulo,
  ancho = 760,
  children,
}) {
  const cerrarConEsc = useCallback(
    (e) => e.key === "Escape" && alCerrar(),
    [alCerrar],
  );
  useTecla(cerrarConEsc, abierto);
  useBloquearScroll(abierto);
  if (!abierto) return null;

  return createPortal(
    <div
      className="modal-fondo"
      onMouseDown={(e) => e.target === e.currentTarget && alCerrar()}
    >
      <div
        className="modal marco-neon marco-multi"
        style={{ maxWidth: ancho }}
        role="dialog"
        aria-modal="true"
        aria-label={titulo}
      >
        <button
          type="button"
          className="boton-cerrar"
          onClick={alCerrar}
          aria-label="Cerrar"
        >
          <Icono nombre="cerrar" />
        </button>
        {children}
      </div>
    </div>,
    document.body,
  );
}
