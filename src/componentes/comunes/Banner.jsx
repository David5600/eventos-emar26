import { useCarrusel } from "../../ganchos/useCarrusel";
import Boton from "./Boton";
import FondoFiesta from "./FondoFiesta";
import Icono from "./Iconos";

const MS = 5000;

// Banner principal de TODAS las páginas: fotos que cambian, zoom lento, texto animado y botones.
export default function Banner({
  imagenes,
  etiqueta,
  titulo,
  resaltado,
  texto,
  botones = [],
  grande = false,
  children,
}) {
  const { indice, ir, siguiente, anterior, pausar, seguir } = useCarrusel(
    imagenes.length,
    MS,
  );
  const palabras = titulo.split(" ");

  return (
    <section
      className={`banner ${grande ? "banner-grande" : ""}`}
      onMouseEnter={pausar}
      onMouseLeave={seguir}
    >
      <div className="banner-fotos">
        {imagenes.map((src, i) => (
          <div
            key={src}
            className={`banner-foto ${i === indice ? "activa" : ""}`}
            style={{ backgroundImage: `url(${src})` }}
          />
        ))}
      </div>
      <div className="banner-sombra" />
      <div className="banner-luces" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <FondoFiesta cantidad={grande ? 22 : 12} />

      <div className="banner-contenido contenedor">
        {etiqueta && <p className="banner-etiqueta">{etiqueta}</p>}
        <h1 className="banner-titulo">
          {palabras.map((p, i) => (
            <span
              key={i}
              className="palabra"
              style={{ animationDelay: `${0.15 + i * 0.12}s` }}
            >
              {p}&nbsp;
            </span>
          ))}
          {resaltado && (
            <span
              className="palabra resaltado neon-parpadeo"
              style={{ animationDelay: `${0.15 + palabras.length * 0.12}s` }}
            >
              {resaltado}
            </span>
          )}
        </h1>
        {texto && <p className="banner-texto">{texto}</p>}
        {botones.length > 0 && (
          <div className="banner-botones">
            {botones.map((b) => (
              <Boton
                key={b.texto}
                a={b.a}
                externo={b.externo}
                variante={b.variante}
                onClick={b.alClic}
              >
                {b.texto}
              </Boton>
            ))}
          </div>
        )}
        {children}
      </div>

      <button
        type="button"
        className="banner-flecha izq"
        onClick={anterior}
        aria-label="Foto anterior"
      >
        <Icono nombre="izquierda" />
      </button>
      <button
        type="button"
        className="banner-flecha der"
        onClick={siguiente}
        aria-label="Foto siguiente"
      >
        <Icono nombre="derecha" />
      </button>

      <div className="banner-pie">
        <div className="puntos">
          {imagenes.map((_, i) => (
            <button
              key={i}
              type="button"
              className={i === indice ? "activo" : ""}
              onClick={() => ir(i)}
              aria-label={`Ir a la foto ${i + 1}`}
            />
          ))}
        </div>
        <div className="banner-progreso">
          <span key={indice} style={{ animationDuration: `${MS}ms` }} />
        </div>
      </div>
    </section>
  );
}
