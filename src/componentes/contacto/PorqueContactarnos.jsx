import Inclinar from "../comunes/Inclinar";
import Revelar from "../comunes/Revelar";
import TituloSeccion from "../comunes/TituloSeccion";

const razones = [
  {
    titulo: "Atención personalizada",
    texto: "Te ayudamos a encontrar la mejor opción para tu evento.",
    color: "amarillo",
  },
  {
    titulo: "Asesoría para eventos",
    texto:
      "Te orientamos de acuerdo con tus necesidades y el tipo de evento que deseas realizar.",
    color: "rosa",
  },
  {
    titulo: "Respuesta rápida",
    texto: "Atendemos tus consultas para ayudarte a planificar tu evento.",
    color: "verde",
  },
];

export default function PorqueContactarnos() {
  return (
    <section className="porque contenedor">
      <TituloSeccion mini="Estamos para ti" titulo="¿Por qué contactarnos?" />
      <div className="rejilla-porque">
        {razones.map((r, i) => (
          <Revelar key={r.titulo} retraso={i * 120} efecto="subir">
            <Inclinar className={`porque-item color-${r.color}`}>
              <div className="tarjeta-borde" />
              <span className="porque-check">✓</span>
              <h3>{r.titulo}</h3>
              <p>{r.texto}</p>
            </Inclinar>
          </Revelar>
        ))}
      </div>
    </section>
  );
}
