import { useState } from "react";
import { volante } from "../../datos/imagenes";
import { useSesion } from "../../contexto/ContextoSesion";
import Boton from "../comunes/Boton";
import ModalBase from "../comunes/ModalBase";
import Revelar from "../comunes/Revelar";
import TituloSeccion from "../comunes/TituloSeccion";

const pasos = [
  {
    n: 1,
    titulo: "Elige tu servicio",
    texto: "Mira el detalle de cada servicio y escoge el que necesitas.",
  },
  {
    n: 2,
    titulo: "Inicia sesión",
    texto: "Crea tu cuenta gratis o ingresa con tu usuario y contraseña.",
  },
  {
    n: 3,
    titulo: "Cotiza en un clic",
    texto: "Dinos fecha e invitados y te respondemos con tu propuesta.",
  },
];

export default function PasosCotizar() {
  const { usuario, abrirPanel } = useSesion();
  const [verVolante, setVerVolante] = useState(false);
  return (
    <section className="pasos contenedor">
      <TituloSeccion mini="Es muy fácil" titulo="¿Cómo cotizar?" />
      <div className="pasos-cuerpo">
        <Revelar efecto="izquierda" className="pasos-volante">
          <button
            type="button"
            className="marco-neon marco-multi"
            onClick={() => setVerVolante(true)}
            aria-label="Ver volante en grande"
          >
            <img
              src={volante}
              alt="Volante de servicios de Eventos EMAR26"
              loading="lazy"
            />
            <span>Ver volante completo</span>
          </button>
        </Revelar>
        <ol className="pasos-lista">
          {pasos.map((p, i) => (
            <Revelar como="li" key={p.n} efecto="derecha" retraso={i * 140}>
              <span className="paso-numero">{p.n}</span>
              <div>
                <h4>{p.titulo}</h4>
                <p>{p.texto}</p>
              </div>
            </Revelar>
          ))}
          {!usuario && (
            <Revelar como="li" className="pasos-boton" retraso={420}>
              <Boton
                onClick={() =>
                  abrirPanel("registro", "Crea tu cuenta para cotizar y opinar")
                }
              >
                Crear mi cuenta gratis
              </Boton>
            </Revelar>
          )}
        </ol>
      </div>
      <ModalBase
        abierto={verVolante}
        alCerrar={() => setVerVolante(false)}
        titulo="Volante de servicios"
        ancho={640}
      >
        <img
          className="volante-grande"
          src={volante}
          alt="Volante de servicios de Eventos EMAR26"
        />
      </ModalBase>
    </section>
  );
}
