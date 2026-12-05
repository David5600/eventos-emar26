import { fotosEspecialistas } from "../../datos/imagenes";
import Boton from "../comunes/Boton";
import CarruselImagenes from "../comunes/CarruselImagenes";
import Revelar from "../comunes/Revelar";

const puntos = [
  "Eventos infantiles, familiares y corporativos",
  "Cada detalle cuidado de principio a fin",
  "Una experiencia especial para tus invitados",
];

export default function Especialistas() {
  return (
    <section className="especialistas contenedor">
      <Revelar efecto="izquierda" className="especialistas-foto">
        <CarruselImagenes
          imagenes={fotosEspecialistas}
          alt="Especialistas en eventos"
          color="celeste"
          ms={2600}
        />
      </Revelar>
      <Revelar efecto="derecha" className="especialistas-texto">
        <p className="mini-titulo">
          <span>Experiencia que se nota</span>
        </p>
        <h2 className="titulo-brillo">Somos especialistas</h2>
        <p>
          Contamos con experiencia en la organización y realización de
          diferentes tipos de eventos. Nos encargamos de cada detalle para
          brindar una experiencia especial.
        </p>
        <ul className="lista-check">
          {puntos.map((p) => (
            <li key={p}>
              <i>✓</i> {p}
            </li>
          ))}
        </ul>
        <Boton a="/nosotros" variante="borde">
          Conócenos
        </Boton>
      </Revelar>
    </section>
  );
}
