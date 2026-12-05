import { useState } from "react";
import Revelar from "../comunes/Revelar";
import TituloSeccion from "../comunes/TituloSeccion";

const preguntas = [
  {
    p: "¿Cómo puedo cotizar mi evento?",
    r: "Entra a Servicios, inicia sesión y toca “Cotizar” en el servicio que te interesa. También puedes escribirnos por WhatsApp o llenar el formulario de esta página.",
  },
  {
    p: "¿Qué tipos de eventos atienden?",
    r: "Cumpleaños y shows infantiles, baby showers, quinceañeras, matrimonios, aniversarios y eventos en general, cuidando cada detalle.",
  },
  {
    p: "¿Atienden en toda la ciudad?",
    r: "Sí. Tenemos cobertura total: llegamos a cualquier punto de la ciudad para tu evento.",
  },
  {
    p: "¿Puedo personalizar la decoración?",
    r: "¡Claro! Diseñamos decoraciones únicas adaptadas a tus ideas, tema y colores favoritos.",
  },
  {
    p: "¿Puedo combinar varios servicios?",
    r: "Sí. Puedes sumar decoración, show, hora loca, sonido, luces y más. Armamos paquetes que se ajustan a tu presupuesto.",
  },
];

export default function PreguntasFrecuentes() {
  const [abierta, setAbierta] = useState(0);
  return (
    <section className="faq contenedor">
      <TituloSeccion
        mini="Resolvemos tus dudas"
        titulo="Preguntas frecuentes"
      />
      <Revelar className="faq-lista">
        {preguntas.map((x, i) => (
          <div
            key={x.p}
            className={`faq-item ${abierta === i ? "abierta" : ""}`}
          >
            <button
              type="button"
              onClick={() => setAbierta(abierta === i ? -1 : i)}
              aria-expanded={abierta === i}
            >
              <span>{x.p}</span>
              <i aria-hidden="true">+</i>
            </button>
            <div className="faq-respuesta">
              <p>{x.r}</p>
            </div>
          </div>
        ))}
      </Revelar>
    </section>
  );
}
