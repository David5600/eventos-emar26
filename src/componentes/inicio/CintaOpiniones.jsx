import { useOpiniones } from "../../contexto/ContextoOpiniones";
import Boton from "../comunes/Boton";
import Marquesina from "../comunes/Marquesina";
import TituloSeccion from "../comunes/TituloSeccion";
import TarjetaOpinion from "../servicios/TarjetaOpinion";

export default function CintaOpiniones() {
  const { opiniones } = useOpiniones();
  return (
    <section className="cinta-opiniones">
      <div className="contenedor">
        <TituloSeccion
          mini="Clientes felices"
          titulo="Lo que dicen de nosotros"
        />
      </div>
      <Marquesina velocidad={55}>
        {opiniones.map((o) => (
          <div key={o.id} className="cinta-opinion">
            <TarjetaOpinion opinion={o} />
          </div>
        ))}
      </Marquesina>
      <div className="centrado">
        <Boton a="/servicios" variante="borde">
          Deja tu opinión
        </Boton>
      </div>
    </section>
  );
}
