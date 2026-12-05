import { fotosNosotros } from "../../datos/imagenes";
import CarruselImagenes from "../comunes/CarruselImagenes";
import Revelar from "../comunes/Revelar";

export default function QuienesSomos() {
  return (
    <section className="quienes contenedor">
      <Revelar efecto="izquierda" className="quienes-texto">
        <p className="mini-titulo">
          <span>Sobre nosotros</span>
        </p>
        <h2 className="titulo-brillo">Quiénes somos</h2>
        <p>
          En <strong>Eventos EMAR</strong> nos dedicamos a convertir cada
          celebración en una experiencia inolvidable. Organizamos eventos
          infantiles, shows, decoraciones, animación y producción con
          creatividad, compromiso y atención personalizada.
        </p>
        <p>
          Nuestro propósito es que cada cliente viva un evento único, lleno de
          alegría, color y momentos especiales, cuidando cada detalle desde el
          inicio hasta el final.
        </p>
      </Revelar>
      <Revelar efecto="derecha" className="quienes-foto">
        <CarruselImagenes
          imagenes={fotosNosotros}
          alt="Nosotros"
          color="rosa"
          ms={2800}
        />
      </Revelar>
    </section>
  );
}
