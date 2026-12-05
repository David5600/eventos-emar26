import { empresa } from "../../datos/empresa";
import Boton from "../comunes/Boton";
import Revelar from "../comunes/Revelar";

export default function MapaUbicacion() {
  return (
    <section className="mapa contenedor">
      <Revelar efecto="zoom" className="mapa-marco marco-neon marco-celeste">
        <iframe
          title="Ubicación de Eventos EMAR26"
          src="https://www.google.com/maps?q=Lima,+Per%C3%BA&output=embed"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </Revelar>
      <div className="centrado">
        <Boton variante="borde" externo={empresa.mapa}>
          Abrir en Google Maps
        </Boton>
      </div>
    </section>
  );
}
