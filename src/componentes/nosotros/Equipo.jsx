import { img } from "../../datos/imagenes";
import Inclinar from "../comunes/Inclinar";
import Revelar from "../comunes/Revelar";
import TituloSeccion from "../comunes/TituloSeccion";

const equipo = [
  {
    area: "Coordinación",
    color: "amarillo",
    foto: img("equipo-coordinacion.jpg"),
    texto:
      "Planificamos cada detalle del evento para que todo salga de forma organizada y especial.",
  },
  {
    area: "Animación",
    color: "rosa",
    foto: img("equipo-animacion.jpg"),
    texto:
      "Llevamos alegría, dinamismo y diversión a cada fiesta con shows y actividades pensadas para todos.",
  },
  {
    area: "Decoración",
    color: "verde",
    foto: img("equipo-decoracion.jpg"),
    texto:
      "Diseñamos espacios temáticos y creativos para que cada celebración luzca única y memorable.",
  },
  {
    area: "Producción",
    color: "celeste",
    foto: img("equipo-produccion.jpg"),
    texto:
      "Nos encargamos del sonido, iluminación y montaje para darle vida a cada momento del evento.",
  },
];

export default function Equipo() {
  return (
    <section className="equipo contenedor">
      <TituloSeccion
        mini="Quienes hacen posible la magia"
        titulo="Nuestro equipo"
      />
      <div className="rejilla-equipo">
        {equipo.map((e, i) => (
          <Revelar key={e.area} retraso={i * 120} efecto="subir">
            <Inclinar className={`miembro color-${e.color}`}>
              <div className="tarjeta-borde" />
              <div className="miembro-foto">
                <img src={e.foto} alt={e.area} loading="lazy" />
              </div>
              <h3
                className="color-cambiante"
                style={{ animationDelay: `${-i * 1.2}s` }}
              >
                {e.area}
              </h3>
              <p>{e.texto}</p>
            </Inclinar>
          </Revelar>
        ))}
      </div>
    </section>
  );
}
