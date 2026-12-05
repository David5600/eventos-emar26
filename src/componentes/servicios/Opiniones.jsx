import { useState } from "react";
import { servicios } from "../../datos/servicios";
import { useAvisos } from "../../contexto/ContextoAvisos";
import { useOpiniones } from "../../contexto/ContextoOpiniones";
import { useSesion } from "../../contexto/ContextoSesion";
import { lanzarConfeti } from "../../utilidades/confeti";
import Boton from "../comunes/Boton";
import Campo from "../comunes/Campo";
import Estrellas from "../comunes/Estrellas";
import Icono from "../comunes/Iconos";
import Revelar from "../comunes/Revelar";
import TituloSeccion from "../comunes/TituloSeccion";
import TarjetaOpinion from "./TarjetaOpinion";

const MAXIMO = 300;
const textosEstrellas = [
  "",
  "Muy malo",
  "Podría mejorar",
  "Bueno",
  "Muy bueno",
  "¡Excelente!",
];

export default function Opiniones() {
  const { opiniones, promedio, conteo, agregar, borrar } = useOpiniones();
  const { usuario, abrirPanel } = useSesion();
  const { avisar } = useAvisos();
  const [estrellas, setEstrellas] = useState(0);
  const [texto, setTexto] = useState("");
  const [servicio, setServicio] = useState("");
  const [error, setError] = useState("");
  const [verTodas, setVerTodas] = useState(false);

  function enviar(e) {
    e.preventDefault();
    if (!estrellas) return setError("Elige de 1 a 5 estrellas.");
    if (texto.trim().length < 10)
      return setError("Cuéntanos un poquito más (mínimo 10 letras).");
    setError("");
    agregar({ usuario, estrellas, texto, servicio });
    setEstrellas(0);
    setTexto("");
    setServicio("");
    if (estrellas >= 4) lanzarConfeti(90);
    avisar("¡Gracias por tu opinión! Ya aparece en la lista 💛");
  }

  const mostradas = verTodas ? opiniones : opiniones.slice(0, 6);
  const total = opiniones.length;

  return (
    <section className="opiniones contenedor" id="opiniones">
      <TituloSeccion
        mini="Experiencias reales"
        titulo="Lo que dicen nuestros clientes"
        texto="Cuéntanos cómo te fue con nosotros: tu opinión nos ayuda a seguir creando fiestas inolvidables."
      />

      <div className="opiniones-cabecera">
        <Revelar
          efecto="izquierda"
          className="resumen marco-neon marco-amarillo"
        >
          <div className="resumen-numero">{promedio.toFixed(1)}</div>
          <Estrellas valor={promedio} tam={26} />
          <p>
            {total} {total === 1 ? "opinión" : "opiniones"}
          </p>
          <ul className="barras">
            {conteo.map(({ n, total: t }) => (
              <li key={n}>
                <span>
                  {n} <Icono nombre="estrella" tam={12} />
                </span>
                <div className="barra-fondo">
                  <i
                    style={{ "--ancho": `${total ? (t / total) * 100 : 0}%` }}
                  />
                </div>
                <small>{t}</small>
              </li>
            ))}
          </ul>
        </Revelar>

        <Revelar
          efecto="derecha"
          className="dejar-opinion marco-neon marco-rosa"
        >
          {usuario ? (
            <form onSubmit={enviar} noValidate>
              <h3>
                Deja tu opinión, <span>{usuario.usuario}</span>
              </h3>
              <div className="dar-estrellas">
                <Estrellas valor={estrellas} cambiar={setEstrellas} tam={36} />
                <small className={estrellas ? "hay" : ""}>
                  {textosEstrellas[estrellas] || "Toca una estrella"}
                </small>
              </div>
              <Campo
                etiqueta="¿Sobre qué servicio?"
                value={servicio}
                onChange={(e) => setServicio(e.target.value)}
                opciones={[
                  { valor: "", texto: "En general" },
                  ...servicios.map((s) => ({ valor: s.id, texto: s.titulo })),
                ]}
              />
              <Campo
                etiqueta="Tu comentario"
                area
                rows="4"
                maxLength={MAXIMO}
                value={texto}
                onChange={(e) => setTexto(e.target.value)}
              />
              <small className="contador-letras">
                {texto.length}/{MAXIMO}
              </small>
              {error && (
                <p className="panel-error" role="alert">
                  {error}
                </p>
              )}
              <Boton type="submit" className="boton-ancho">
                Publicar mi opinión
              </Boton>
            </form>
          ) : (
            <div className="opinion-bloqueada">
              <div className="candado-grande">
                <Icono nombre="candado" tam={34} />
              </div>
              <h3>Tu opinión importa</h3>
              <p>
                Inicia sesión para calificar con estrellas y dejar tu
                comentario.
              </p>
              <div className="estrellas-fantasma">
                <Estrellas valor={5} tam={30} />
              </div>
              <Boton
                onClick={() =>
                  abrirPanel("ingreso", "Inicia sesión para dejar tu opinión")
                }
              >
                Iniciar sesión
              </Boton>
              <button
                type="button"
                className="enlace-olvide"
                onClick={() =>
                  abrirPanel("registro", "Crea tu cuenta para opinar y cotizar")
                }
              >
                ¿Eres nuevo? Crea tu cuenta
              </button>
            </div>
          )}
        </Revelar>
      </div>

      <div className="rejilla-opiniones">
        {mostradas.map((o, i) => (
          <Revelar key={o.id} retraso={(i % 3) * 100} efecto="zoom">
            <TarjetaOpinion
              opinion={o}
              puedeBorrar={usuario && o.usuarioId === usuario.id}
              alBorrar={borrar}
            />
          </Revelar>
        ))}
      </div>
      {opiniones.length > 6 && (
        <div className="centrado">
          <Boton variante="borde" onClick={() => setVerTodas((v) => !v)}>
            {verTodas ? "Ver menos" : `Ver las ${opiniones.length} opiniones`}
          </Boton>
        </div>
      )}
    </section>
  );
}
