import { destacadas } from "../../datos/galeria";
import { useCarrusel } from "../../ganchos/useCarrusel";
import Icono from "../comunes/Iconos";

// Carrusel 3D "coverflow": la foto del centro se ve grande y las demás giran a los lados.
export default function CarruselTresD({ alAbrir }) {
  const total = destacadas.length;
  const { indice, ir, siguiente, anterior, pausar, seguir } = useCarrusel(
    total,
    3200,
  );

  return (
    <section className="tresd" onMouseEnter={pausar} onMouseLeave={seguir}>
      <div className="tresd-escena">
        {destacadas.map((foto, i) => {
          let d = i - indice;
          if (d > total / 2) d -= total;
          if (d < -total / 2) d += total;
          const lejos = Math.abs(d) > 3;
          return (
            <figure
              key={foto.id}
              className={`tresd-foto ${d === 0 ? "centro" : ""}`}
              style={{
                transform: `translateX(${d * 58}%) translateZ(${-Math.abs(d) * 170}px) rotateY(${d * -38}deg) scale(${d === 0 ? 1 : 0.86})`,
                zIndex: 10 - Math.abs(d),
                opacity: lejos ? 0 : 1 - Math.abs(d) * 0.18,
                pointerEvents: lejos ? "none" : "auto",
              }}
              onClick={() => (d === 0 ? alAbrir(foto) : ir(i))}
            >
              <img src={foto.src} alt={foto.titulo} loading="lazy" />
              <figcaption>
                <small>{foto.categoria}</small>
                {foto.titulo}
              </figcaption>
            </figure>
          );
        })}
      </div>
      <button
        type="button"
        className="banner-flecha izq"
        onClick={anterior}
        aria-label="Anterior"
      >
        <Icono nombre="izquierda" />
      </button>
      <button
        type="button"
        className="banner-flecha der"
        onClick={siguiente}
        aria-label="Siguiente"
      >
        <Icono nombre="derecha" />
      </button>
      <div className="puntos">
        {destacadas.map((f, i) => (
          <button
            key={f.id}
            type="button"
            className={i === indice ? "activo" : ""}
            onClick={() => ir(i)}
            aria-label={`Foto ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
