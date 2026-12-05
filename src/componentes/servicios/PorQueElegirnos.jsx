import { beneficios } from "../../datos/servicios";
import Inclinar from "../comunes/Inclinar";
import Revelar from "../comunes/Revelar";
import TituloSeccion from "../comunes/TituloSeccion";

// Se usa en Inicio (3 razones) y en Servicios (las 8). Mismo componente, mismos datos.
export default function PorQueElegirnos({
  limite = beneficios.length,
  titulo = "¿Por qué elegirnos?",
}) {
  return (
    <section className="elegirnos contenedor">
      <TituloSeccion
        mini="Lo que nos diferencia"
        titulo={titulo}
        texto="Lo que nos hace distintos en cada evento."
      />
      <ul className="rejilla-beneficios">
        {beneficios.slice(0, limite).map((b, i) => (
          <Revelar
            como="li"
            key={b.titulo}
            efecto={i % 2 ? "derecha" : "izquierda"}
            retraso={(i % 4) * 90}
          >
            <Inclinar className={`beneficio color-${b.color}`} fuerza={6}>
              <span className="beneficio-numero">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h4>{b.titulo}</h4>
                <p>{b.texto}</p>
              </div>
            </Inclinar>
          </Revelar>
        ))}
      </ul>
    </section>
  );
}
