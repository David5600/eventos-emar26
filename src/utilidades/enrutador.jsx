import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react";

// Enrutador mínimo (sin librerías): navega entre páginas sin recargar el sitio.
const ContextoRuta = createContext({ ruta: "/", ir: () => {} });

const rutaActual = () => window.location.pathname.replace(/\/+$/, "") || "/";

export function ProveedorRutas({ children }) {
  const [ruta, setRuta] = useState(rutaActual);

  useEffect(() => {
    const alVolver = () => setRuta(rutaActual());
    window.addEventListener("popstate", alVolver);
    return () => window.removeEventListener("popstate", alVolver);
  }, []);

  const ir = useCallback((destino) => {
    if (destino === rutaActual()) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    window.history.pushState({}, "", destino);
    setRuta(destino);
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  return (
    <ContextoRuta.Provider value={{ ruta, ir }}>
      {children}
    </ContextoRuta.Provider>
  );
}

export const useRuta = () => useContext(ContextoRuta);

export function Enlace({ a, children, className = "", alClic, ...resto }) {
  const { ruta, ir } = useRuta();
  const activo = ruta === a;
  return (
    <a
      href={a}
      className={`${className} ${activo ? "activo" : ""}`.trim()}
      aria-current={activo ? "page" : undefined}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        alClic?.();
        ir(a);
      }}
      {...resto}
    >
      {children}
    </a>
  );
}

// Muestra solo la página que corresponde a la ruta.
export function Rutas({ paginas, noEncontrada }) {
  const { ruta } = useRuta();
  const Pagina = paginas[ruta] || noEncontrada;
  return <Pagina key={ruta} />;
}
