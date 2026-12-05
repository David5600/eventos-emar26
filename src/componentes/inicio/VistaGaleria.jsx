import { destacadas } from "../../datos/galeria";
import Boton from "../comunes/Boton";
import Revelar from "../comunes/Revelar";
import TituloSeccion from "../comunes/TituloSeccion";
import { Enlace } from "../../utilidades/enrutador";

const colores = ["rosa", "celeste", "verde", "amarillo", "morado", "rosa"];

// Mosaico de fotos en el Inicio: las mismas imágenes de la Galería, sin copias.
export default function VistaGaleria() {
  const fotos = destacadas.slice(0, 6);
  return (
    <section className="vista-galeria contenedor">
      <TituloSeccion
        mini="Nuestros eventos"
        titulo="Momentos que no se olvidan"
        texto="Una probadita de las fiestas que hemos creado junto a nuestros clientes."
      />
      <div className="bento">
        {fotos.map((f, i) => (
          <Revelar
            key={f.id}
            efecto="zoom"
            retraso={i * 90}
            className={`bento-celda bento-${i + 1}`}
          >
            <Enlace
              a="/galeria"
              className={`bento-foto marco-neon marco-${colores[i]}`}
            >
              <img src={f.src} alt={f.titulo} loading="lazy" />
              <span>
                <small>{f.categoria}</small>
                {f.titulo}
              </span>
            </Enlace>
          </Revelar>
        ))}
      </div>
      <div className="centrado">
        <Boton a="/galeria">Ver más eventos</Boton>
      </div>
    </section>
  );
}
