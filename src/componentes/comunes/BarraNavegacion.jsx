import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { menu } from "../../datos/empresa";
import { logo } from "../../datos/imagenes";
import { useDesplazamiento } from "../../ganchos/useDesplazamiento";
import { useSesion } from "../../contexto/ContextoSesion";
import { Enlace, useRuta } from "../../utilidades/enrutador";
import Icono from "./Iconos";

export default function BarraNavegacion() {
  const { ruta } = useRuta();
  const { y, bajando, progreso } = useDesplazamiento();
  const { usuario, abrirPanel } = useSesion();
  const [abierto, setAbierto] = useState(false);
  const [sobre, setSobre] = useState(null);
  const [pastilla, setPastilla] = useState({ x: 0, w: 0, ver: false });
  const lista = useRef(null);

  // La "pastilla" de neón se desliza hasta el enlace activo o sobre el que pasa el mouse.
  const medir = useCallback(() => {
    const el = lista.current?.querySelector(`[data-ruta="${sobre ?? ruta}"]`);
    setPastilla(
      el
        ? { x: el.offsetLeft, w: el.offsetWidth, ver: true }
        : (p) => ({ ...p, ver: false }),
    );
  }, [ruta, sobre]);

  useLayoutEffect(medir, [medir]);
  useEffect(() => {
    window.addEventListener("resize", medir);
    return () => window.removeEventListener("resize", medir);
  }, [medir]);

  const compacta = y > 40;
  const oculta = bajando && y > 260 && !abierto;

  return (
    <header
      className={`barra ${compacta ? "compacta" : ""} ${oculta ? "oculta" : ""} ${abierto ? "menu-abierto" : ""}`}
    >
      <div className="barra-progreso" style={{ width: `${progreso}%` }} />
      <div className="barra-interna">
        <Enlace
          a="/"
          className="marca"
          alClic={() => setAbierto(false)}
          aria-label="Eventos EMAR26, ir al inicio"
        >
          <span className="anillo-logo">
            <img src={logo} alt="Logo Eventos EMAR26" />
          </span>
          <span className="marca-texto">
            EMAR<b>26</b>
            <small>Eventos</small>
          </span>
        </Enlace>

        <nav className="menu" aria-label="Menú principal">
          <ul ref={lista} onMouseLeave={() => setSobre(null)}>
            <span
              className={`pastilla ${pastilla.ver ? "ver" : ""}`}
              style={{
                transform: `translateX(${pastilla.x}px)`,
                width: pastilla.w,
              }}
            />
            {menu.map((m) => (
              <li key={m.ruta}>
                <Enlace
                  a={m.ruta}
                  data-ruta={m.ruta}
                  onMouseEnter={() => setSobre(m.ruta)}
                  alClic={() => setAbierto(false)}
                >
                  {m.texto}
                </Enlace>
              </li>
            ))}
          </ul>
        </nav>

        <div className="barra-acciones">
          <button
            type="button"
            className={`boton-sesion ${usuario ? "con-sesion" : ""}`}
            onClick={() => abrirPanel(usuario ? "perfil" : "ingreso")}
          >
            {usuario ? (
              <>
                <span className="inicial">
                  {usuario.usuario[0].toUpperCase()}
                </span>
                <span className="boton-sesion-texto">{usuario.usuario}</span>
              </>
            ) : (
              <>
                <Icono nombre="usuario" tam={20} />
                <span className="boton-sesion-texto">Ingresar</span>
              </>
            )}
          </button>
          <button
            type="button"
            className="hamburguesa"
            onClick={() => setAbierto((a) => !a)}
            aria-label="Abrir menú"
            aria-expanded={abierto}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
