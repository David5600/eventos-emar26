import { servicios } from "../../datos/servicios";
import { Enlace } from "../../utilidades/enrutador";
import Marquesina from "../comunes/Marquesina";

// Cinta infinita con todos los servicios (datos compartidos con la página Servicios).
export default function CintaServicios() {
  return (
    <section className="cinta">
      <Marquesina velocidad={38}>
        {servicios.map((s) => (
          <Enlace
            key={s.id}
            a="/servicios"
            className={`cinta-item color-${s.color}`}
          >
            <span>{s.icono}</span> {s.titulo}
          </Enlace>
        ))}
      </Marquesina>
    </section>
  );
}
