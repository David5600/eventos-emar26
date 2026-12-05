import { useMemo, useState } from "react";
import { categoriasServicios, servicios } from "../../datos/servicios";
import { useSesion } from "../../contexto/ContextoSesion";
import Icono from "../comunes/Iconos";
import TituloSeccion from "../comunes/TituloSeccion";
import DetalleServicio from "./DetalleServicio";
import FormularioCotizacion from "./FormularioCotizacion";
import TarjetaServicio from "./TarjetaServicio";

export default function ListaServicios() {
  const { exigirSesion } = useSesion();
  const [categoria, setCategoria] = useState("Todos");
  const [busqueda, setBusqueda] = useState("");
  const [detalle, setDetalle] = useState(null);
  const [cotizando, setCotizando] = useState(null);

  const visibles = useMemo(() => {
    const q = busqueda.trim().toLowerCase();
    return servicios.filter(
      (s) =>
        (categoria === "Todos" || s.categoria === categoria) &&
        (!q || `${s.titulo} ${s.texto}`.toLowerCase().includes(q)),
    );
  }, [categoria, busqueda]);

  // Cotizar exige iniciar sesión; al ingresar se abre la cotización automáticamente.
  function cotizar(servicio) {
    setDetalle(null);
    if (
      exigirSesion(`Inicia sesión para cotizar «${servicio.titulo}»`, () =>
        setCotizando(servicio),
      )
    )
      setCotizando(servicio);
  }

  return (
    <section className="servicios contenedor" id="servicios">
      <TituloSeccion
        mini="Calidad garantizada"
        titulo="Nuestros servicios"
        texto="Elige lo que necesitas, mira el detalle y cotiza en un par de clics."
      />

      <div className="filtros">
        <div className="filtros-chips">
          {categoriasServicios.map((c) => (
            <button
              key={c}
              type="button"
              className={`chip ${categoria === c ? "activo" : ""}`}
              onClick={() => setCategoria(c)}
            >
              {c}{" "}
              <span className="chip-numero">
                {c === "Todos"
                  ? servicios.length
                  : servicios.filter((s) => s.categoria === c).length}
              </span>
            </button>
          ))}
        </div>
        <label className="buscador">
          <Icono nombre="lupa" tam={18} />
          <input
            type="search"
            placeholder="Buscar servicio…"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
        </label>
      </div>

      <div className="rejilla-servicios" key={categoria + busqueda}>
        {visibles.map((s, i) => (
          <TarjetaServicio
            key={s.id}
            servicio={s}
            indice={i}
            alVer={setDetalle}
            alCotizar={cotizar}
          />
        ))}
        {visibles.length === 0 && (
          <p className="sin-resultados">
            No encontramos servicios con esa búsqueda. ¡Escríbenos y lo armamos
            para ti!
          </p>
        )}
      </div>

      <DetalleServicio
        servicio={detalle}
        alCerrar={() => setDetalle(null)}
        alCotizar={cotizar}
      />
      <FormularioCotizacion
        key={cotizando?.id}
        servicio={cotizando}
        alCerrar={() => setCotizando(null)}
      />
    </section>
  );
}
