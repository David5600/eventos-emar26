import Boton from "../comunes/Boton";
import Inclinar from "../comunes/Inclinar";
import Revelar from "../comunes/Revelar";
import TituloSeccion from "../comunes/TituloSeccion";

const hacemos = [
  {
    icono: "🎉",
    titulo: "Eventos",
    texto: "Organizamos diferentes tipos de eventos cuidando cada detalle.",
    color: "amarillo",
  },
  {
    icono: "🎈",
    titulo: "Celebraciones",
    texto:
      "Creamos ambientes especiales para celebrar tus momentos importantes.",
    color: "rosa",
  },
  {
    icono: "🎭",
    titulo: "Shows",
    texto: "Entretenimiento para disfrutar y crear momentos inolvidables.",
    color: "verde",
  },
  {
    icono: "💡",
    titulo: "Decoración",
    texto: "Cuidamos cada detalle visual para que tu evento destaque.",
    color: "celeste",
  },
];

export default function Destacados() {
  return (
    <section className="destacados contenedor">
      <TituloSeccion
        mini="Lo que hacemos"
        titulo="✨ Lo que hacemos en EMAR26 ✨"
        texto="Creamos experiencias únicas para que cada evento sea especial e inolvidable."
      />
      <div className="rejilla-destacados">
        {hacemos.map((h, i) => (
          <Revelar key={h.titulo} retraso={i * 110} efecto="subir">
            <Inclinar className={`destacado color-${h.color}`}>
              <div className="tarjeta-borde" />
              <span className="destacado-icono">{h.icono}</span>
              <h3>{h.titulo}</h3>
              <p>{h.texto}</p>
            </Inclinar>
          </Revelar>
        ))}
      </div>
      <div className="centrado">
        <Boton a="/servicios">Conoce nuestros servicios</Boton>
      </div>
    </section>
  );
}
