import { aniosDeTrayectoria, empresa } from "../../datos/empresa";
import { fotosHistoria } from "../../datos/imagenes";
import CarruselImagenes from "../comunes/CarruselImagenes";
import Contador from "../comunes/Contador";
import Revelar from "../comunes/Revelar";

export default function Historia() {
  const { dia, mes, anio } = empresa.fundacion;
  return (
    <section className="historia contenedor">
      <Revelar efecto="izquierda" className="historia-foto">
        <CarruselImagenes
          imagenes={fotosHistoria}
          alt="Nuestra historia"
          color="amarillo"
          ms={2600}
        />
        <div className="sello-anios">
          <strong>
            <Contador hasta={aniosDeTrayectoria()} />
          </strong>
          <span>
            años
            <br />
            creando
            <br />
            sonrisas
          </span>
        </div>
      </Revelar>
      <Revelar efecto="derecha" className="historia-texto">
        <p className="mini-titulo">
          <span>Nuestra trayectoria</span>
        </p>
        <h2 className="titulo-brillo">Nuestra historia</h2>
        <p className="fecha-fundacion">
          🎂 Nacimos el {dia} de {mes} de {anio}
        </p>
        <p>
          <strong>Eventos EMAR</strong> nació el {dia} de {mes} de {anio} con el
          propósito de convertir cada evento en un momento especial. Desde
          nuestros inicios, nos hemos enfocado en la organización, producción y
          ambientación de celebraciones, ofreciendo servicios de sonido,
          iluminación, decoración y entretenimiento.
        </p>
        <p>
          A lo largo del tiempo hemos crecido gracias a la confianza de nuestros
          clientes, manteniendo siempre el compromiso de brindar calidad,
          creatividad y una atención cercana, para que cada evento se convierta
          en un recuerdo inolvidable.
        </p>
      </Revelar>
    </section>
  );
}
