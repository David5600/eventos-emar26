import { useEffect, useMemo, useState } from "react";
import {
  categoriasGaleria,
  colorDeCategoria,
  fotos,
} from "../../datos/galeria";
import { guardar, leer } from "../../utilidades/almacen";
import Icono from "../comunes/Iconos";
import Inclinar from "../comunes/Inclinar";
import Revelar from "../comunes/Revelar";
import TituloSeccion from "../comunes/TituloSeccion";
import CarruselTresD from "./CarruselTresD";
import VisorFotos from "./VisorFotos";

export default function MosaicoGaleria() {
  const [categoria, setCategoria] = useState("Todos");
  const [soloFavoritas, setSoloFavoritas] = useState(false);
  const [favoritas, setFavoritas] = useState(() => leer("favoritas", []));
  const [abierta, setAbierta] = useState(null);

  useEffect(() => guardar("favoritas", favoritas), [favoritas]);

  const visibles = useMemo(
    () =>
      fotos.filter(
        (f) =>
          (categoria === "Todos" || f.categoria === categoria) &&
          (!soloFavoritas || favoritas.includes(f.id)),
      ),
    [categoria, soloFavoritas, favoritas],
  );

  const alternar = (id) =>
    setFavoritas((f) =>
      f.includes(id) ? f.filter((x) => x !== id) : [...f, id],
    );
  const abrirPorFoto = (foto) => {
    // si la foto no está en el filtro actual, se muestra "Todos" para poder abrirla
    if (!visibles.some((f) => f.id === foto.id)) {
      setCategoria("Todos");
      setSoloFavoritas(false);
    }
    setAbierta(foto.id);
  };
  const lista =
    visibles.some((f) => f.id === abierta) || abierta === null
      ? visibles
      : fotos;
  const indiceAbierto =
    abierta === null ? null : lista.findIndex((f) => f.id === abierta);

  return (
    <>
      <section className="galeria-destacada contenedor">
        <TituloSeccion
          mini="Momentos especiales"
          titulo="Nuestra galería"
          texto="Fiestas, shows, decoraciones y mucha alegría. Toca una foto para verla en grande."
        />
        <CarruselTresD alAbrir={abrirPorFoto} />
      </section>

      <section className="galeria contenedor" id="galeria">
        <div className="filtros">
          <div className="filtros-chips">
            {categoriasGaleria.map((c) => (
              <button
                key={c}
                type="button"
                className={`chip ${categoria === c ? "activo" : ""} chip-${colorDeCategoria[c] || "amarillo"}`}
                onClick={() => setCategoria(c)}
              >
                {c}{" "}
                <span className="chip-numero">
                  {c === "Todos"
                    ? fotos.length
                    : fotos.filter((f) => f.categoria === c).length}
                </span>
              </button>
            ))}
          </div>
          <button
            type="button"
            className={`chip chip-corazon ${soloFavoritas ? "activo" : ""}`}
            onClick={() => setSoloFavoritas((s) => !s)}
          >
            <Icono nombre="corazon" tam={16} /> Mis favoritas{" "}
            <span className="chip-numero">{favoritas.length}</span>
          </button>
        </div>

        <div className="mosaico" key={categoria + soloFavoritas}>
          {visibles.map((foto, i) => (
            <Revelar
              key={foto.id}
              efecto="zoom"
              retraso={(i % 4) * 70}
              className={`mosaico-celda ${foto.vertical ? "alta" : ""}`}
            >
              <Inclinar
                className={`foto color-${colorDeCategoria[foto.categoria] || "rosa"}`}
                fuerza={7}
              >
                <div className="tarjeta-borde" />
                <button
                  type="button"
                  className="foto-boton"
                  onClick={() => setAbierta(foto.id)}
                  aria-label={`Ver ${foto.titulo}`}
                >
                  <img src={foto.src} alt={foto.titulo} loading="lazy" />
                  <span className="foto-velo">
                    <small>{foto.categoria}</small>
                    <strong>{foto.titulo}</strong>
                    <span className="foto-ampliar">
                      <Icono nombre="expandir" tam={18} />
                    </span>
                  </span>
                </button>
                <button
                  type="button"
                  className={`foto-corazon ${favoritas.includes(foto.id) ? "activo" : ""}`}
                  onClick={() => alternar(foto.id)}
                  aria-label="Me gusta"
                  aria-pressed={favoritas.includes(foto.id)}
                >
                  <Icono nombre="corazon" tam={20} />
                </button>
              </Inclinar>
            </Revelar>
          ))}
        </div>
        {visibles.length === 0 && (
          <p className="sin-resultados">
            {soloFavoritas
              ? "Aún no marcaste favoritas. Toca el ♥ en las fotos que más te gusten."
              : "No hay fotos en esta categoría todavía."}
          </p>
        )}
      </section>

      <VisorFotos
        fotos={lista}
        indice={indiceAbierto}
        alCambiar={(f) =>
          setAbierta(
            lista[typeof f === "function" ? f(indiceAbierto) : f]?.id ?? null,
          )
        }
        alCerrar={() => setAbierta(null)}
        favoritas={favoritas}
        alternarFavorita={alternar}
      />
    </>
  );
}
