import { enlaceWhatsapp } from "../../datos/empresa";
import { useDesplazamiento } from "../../ganchos/useDesplazamiento";
import Icono from "./Iconos";

// WhatsApp siempre a la mano + botón para volver arriba.
export default function BotonesFlotantes() {
  const { y } = useDesplazamiento();
  return (
    <div className="flotantes">
      <button
        type="button"
        className={`flotante-subir ${y > 500 ? "ver" : ""}`}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Volver arriba"
      >
        <Icono nombre="flechaArriba" />
      </button>
      <a
        className="flotante-whatsapp"
        href={enlaceWhatsapp(
          "Hola EMAR26, quiero información para mi evento 🎉",
        )}
        target="_blank"
        rel="noreferrer"
        aria-label="Escribir por WhatsApp"
      >
        <Icono nombre="whatsapp" tam={30} />
      </a>
    </div>
  );
}
