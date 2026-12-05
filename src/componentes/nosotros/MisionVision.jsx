import { useState } from "react";
import { img } from "../../datos/imagenes";
import Revelar from "../comunes/Revelar";
import TituloSeccion from "../comunes/TituloSeccion";

const tarjetas = [
  {
    id: "mision",
    titulo: "Misión",
    icono: "🚀",
    color: "amarillo",
    imagen: img("mision.jpg"),
    texto:
      "Brindar servicios integrales de producción de eventos, ofreciendo sonido, iluminación, infraestructura, animación y decoración con calidad, creatividad y responsabilidad, para crear experiencias memorables y llenas de alegría.",
  },
  {
    id: "vision",
    titulo: "Visión",
    icono: "🔭",
    color: "celeste",
    imagen: img("vision.jpg"),
    texto:
      "Ser una empresa reconocida en la producción de eventos, destacando por nuestra innovación, compromiso y excelencia en cada detalle, logrando superar las expectativas de nuestros clientes en cada celebración.",
  },
];

// Tarjetas que giran en 3D al tocarlas (antes se desplegaba el texto).
export default function MisionVision() {
  const [volteadas, setVolteadas] = useState({});
  const girar = (id) => setVolteadas((v) => ({ ...v, [id]: !v[id] }));

  return (
    <section className="mision-vision contenedor">
      <TituloSeccion
        mini="Nuestra esencia"
        titulo="Misión y visión"
        texto="Toca cada tarjeta para descubrirla."
      />
      <div className="mision-cajas">
        {tarjetas.map((t, i) => (
          <Revelar key={t.id} efecto="zoom" retraso={i * 150}>
            <button
              type="button"
              className={`giro color-${t.color} ${volteadas[t.id] ? "volteada" : ""}`}
              onClick={() => girar(t.id)}
              aria-pressed={Boolean(volteadas[t.id])}
            >
              <span className="giro-interno">
                <span className="giro-cara giro-frente">
                  <img src={t.imagen} alt={t.titulo} loading="lazy" />
                  <span className="giro-titulo">
                    <b>{t.icono}</b> {t.titulo}
                    <small>Toca para leer</small>
                  </span>
                </span>
                <span className="giro-cara giro-reverso">
                  <b className="giro-icono">{t.icono}</b>
                  <strong>{t.titulo}</strong>
                  <span>{t.texto}</span>
                </span>
              </span>
            </button>
          </Revelar>
        ))}
      </div>
    </section>
  );
}
