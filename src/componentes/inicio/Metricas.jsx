import { aniosDeTrayectoria } from "../../datos/empresa";
import Contador from "../comunes/Contador";
import Revelar from "../comunes/Revelar";

const cifras = () => [
  {
    hasta: 500,
    prefijo: "+",
    texto: "Fiestas inolvidables",
    color: "amarillo",
  },
  {
    hasta: 100,
    sufijo: "%",
    texto: "Garantía de satisfacción",
    color: "verde",
  },
  { hasta: 5, sufijo: "★", texto: "Calificación de papás", color: "rosa" },
  {
    hasta: aniosDeTrayectoria(),
    prefijo: "+",
    texto: "Años de trayectoria",
    color: "celeste",
  },
];

export default function Metricas() {
  return (
    <section className="metricas contenedor">
      {cifras().map((c, i) => (
        <Revelar
          key={c.texto}
          retraso={i * 110}
          efecto="subir"
          className={`metrica color-${c.color}`}
        >
          <strong>
            <Contador hasta={c.hasta} prefijo={c.prefijo} sufijo={c.sufijo} />
          </strong>
          <span>{c.texto}</span>
        </Revelar>
      ))}
    </section>
  );
}
