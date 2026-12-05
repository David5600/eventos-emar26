import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useBloquearScroll } from "../../ganchos/useBloquearScroll";
import { useTecla } from "../../ganchos/useTecla";
import Icono from "../comunes/Iconos";

// Visor a pantalla completa: flechas, teclado, deslizar con el dedo, zoom, presentación automática y descarga.
export default function VisorFotos({
  fotos,
  indice,
  alCambiar,
  alCerrar,
  favoritas,
  alternarFavorita,
}) {
  const abierto = indice !== null && fotos[indice];
  const [zoom, setZoom] = useState(false);
  const [presentando, setPresentando] = useState(false);
  const inicioX = useRef(null);

  const ir = useCallback(
    (paso) => {
      setZoom(false);
      alCambiar((i) => (i + paso + fotos.length) % fotos.length);
    },
    [alCambiar, fotos.length],
  );

  useTecla((e) => {
    if (e.key === "Escape") alCerrar();
    if (e.key === "ArrowRight") ir(1);
    if (e.key === "ArrowLeft") ir(-1);
  }, Boolean(abierto));
  useBloquearScroll(Boolean(abierto));

  useEffect(() => {
    if (!presentando || !abierto) return;
    const t = setInterval(() => ir(1), 3500);
    return () => clearInterval(t);
  }, [presentando, abierto, ir]);

  useEffect(() => {
    if (!abierto) setPresentando(false);
  }, [abierto]);

  if (!abierto) return null;
  const foto = fotos[indice];
  const esFavorita = favoritas.includes(foto.id);

  const alTocar = (e) => {
    inicioX.current = e.touches[0].clientX;
  };
  const alSoltar = (e) => {
    if (inicioX.current === null) return;
    const dx = e.changedTouches[0].clientX - inicioX.current;
    if (Math.abs(dx) > 50) ir(dx < 0 ? 1 : -1);
    inicioX.current = null;
  };

  return createPortal(
    <div
      className="visor"
      onMouseDown={(e) => e.target === e.currentTarget && alCerrar()}
      onTouchStart={alTocar}
      onTouchEnd={alSoltar}
    >
      <header className="visor-barra">
        <span className="visor-contador">
          {indice + 1} / {fotos.length}
        </span>
        <div className="visor-acciones">
          <button
            type="button"
            className={esFavorita ? "activo" : ""}
            onClick={() => alternarFavorita(foto.id)}
            aria-label="Me gusta"
          >
            <Icono nombre="corazon" tam={22} />
          </button>
          <button
            type="button"
            className={presentando ? "activo" : ""}
            onClick={() => setPresentando((p) => !p)}
            aria-label={
              presentando ? "Pausar presentación" : "Iniciar presentación"
            }
          >
            <Icono nombre={presentando ? "pausa" : "play"} tam={22} />
          </button>
          <button
            type="button"
            onClick={() => setZoom((z) => !z)}
            aria-label="Zoom"
          >
            <Icono nombre={zoom ? "menos" : "mas"} tam={22} />
          </button>
          <a
            href={foto.src}
            download={`emar26-${foto.titulo.toLowerCase().replace(/\s+/g, "-")}.jpg`}
            aria-label="Descargar"
          >
            <Icono nombre="descargar" tam={22} />
          </a>
          <button type="button" onClick={alCerrar} aria-label="Cerrar visor">
            <Icono nombre="cerrar" tam={22} />
          </button>
        </div>
      </header>

      <button
        type="button"
        className="visor-flecha izq"
        onClick={() => ir(-1)}
        aria-label="Anterior"
      >
        <Icono nombre="izquierda" tam={28} />
      </button>
      <button
        type="button"
        className="visor-flecha der"
        onClick={() => ir(1)}
        aria-label="Siguiente"
      >
        <Icono nombre="derecha" tam={28} />
      </button>

      <figure className="visor-figura">
        <img
          key={foto.id}
          src={foto.src}
          alt={foto.titulo}
          className={zoom ? "zoom" : ""}
          onClick={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            e.currentTarget.style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`;
            setZoom((z) => !z);
          }}
          draggable="false"
        />
        <figcaption>
          <small>{foto.categoria}</small>
          {foto.titulo}
        </figcaption>
      </figure>

      <div className="visor-tira">
        {fotos.map((f, i) => (
          <button
            key={f.id}
            type="button"
            className={i === indice ? "activo" : ""}
            onClick={() => {
              setZoom(false);
              alCambiar(i);
            }}
            aria-label={f.titulo}
          >
            <img src={f.src} alt="" loading="lazy" />
          </button>
        ))}
      </div>
    </div>,
    document.body,
  );
}
