import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { cifrar, guardar, leer, nuevoId } from "../utilidades/almacen";
import { useAvisos } from "./ContextoAvisos";

// Sesión de usuario (demo guardada en el navegador) + panel lateral + cotizaciones.
const ContextoSesion = createContext(null);
export const useSesion = () => useContext(ContextoSesion);

const MINUTOS_CLAVE_TEMPORAL = 10;
const correoValido = (c) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(c);

function crearClaveTemporal() {
  const letras = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const trozo = () =>
    Array.from(
      { length: 4 },
      () => letras[Math.floor(Math.random() * letras.length)],
    ).join("");
  return `EMAR-${trozo()}-${trozo()}`;
}

export function ProveedorSesion({ children }) {
  const { avisar } = useAvisos();
  const [usuarios, setUsuarios] = useState(() => leer("usuarios", []));
  const [idSesion, setIdSesion] = useState(() => leer("sesion", null));
  const [cotizaciones, setCotizaciones] = useState(() =>
    leer("cotizaciones", []),
  );
  const [panel, setPanel] = useState({
    abierto: false,
    vista: "ingreso",
    motivo: "",
    alIngresar: null,
  });
  const [claveSugerida, setClaveSugerida] = useState(null);

  useEffect(() => guardar("usuarios", usuarios), [usuarios]);
  useEffect(() => guardar("sesion", idSesion), [idSesion]);
  useEffect(() => guardar("cotizaciones", cotizaciones), [cotizaciones]);

  const usuario = usuarios.find((u) => u.id === idSesion) || null;

  const abrirPanel = useCallback(
    (vista = "ingreso", motivo = "", alIngresar = null) =>
      setPanel({ abierto: true, vista, motivo, alIngresar }),
    [],
  );
  const cerrarPanel = useCallback(
    () => setPanel((p) => ({ ...p, abierto: false })),
    [],
  );
  const cambiarVista = useCallback(
    (vista) => setPanel((p) => ({ ...p, vista })),
    [],
  );

  // Pide iniciar sesión si hace falta. Devuelve true cuando ya hay sesión.
  const exigirSesion = useCallback(
    (motivo, alIngresar) => {
      if (usuario) return true;
      abrirPanel("ingreso", motivo, alIngresar);
      return false;
    },
    [usuario, abrirPanel],
  );

  async function registrar({ nombre, correo, clave, repetir }) {
    nombre = nombre.trim();
    correo = correo.trim().toLowerCase();
    if (nombre.length < 3 || /\s/.test(nombre))
      return {
        ok: false,
        error: "El usuario debe tener 3 letras o más y sin espacios.",
      };
    if (!correoValido(correo))
      return { ok: false, error: "Escribe un correo válido." };
    if (clave.length < 6)
      return {
        ok: false,
        error: "La contraseña debe tener al menos 6 caracteres.",
      };
    if (clave !== repetir)
      return { ok: false, error: "Las contraseñas no coinciden." };
    if (usuarios.some((u) => u.usuario.toLowerCase() === nombre.toLowerCase()))
      return { ok: false, error: "Ese usuario ya existe." };
    if (usuarios.some((u) => u.correo === correo))
      return { ok: false, error: "Ese correo ya está registrado." };

    const nuevo = {
      id: nuevoId(),
      usuario: nombre,
      correo,
      clave: await cifrar(clave),
      creado: new Date().toISOString(),
    };
    setUsuarios((u) => [...u, nuevo]);
    setIdSesion(nuevo.id);
    return { ok: true, usuario: nuevo };
  }

  async function ingresar({ identificador, clave }) {
    const ident = identificador.trim().toLowerCase();
    const u = usuarios.find(
      (x) => x.usuario.toLowerCase() === ident || x.correo === ident,
    );
    if (!u)
      return {
        ok: false,
        error: "No encontramos esa cuenta. ¿Quieres registrarte?",
      };

    const hash = await cifrar(clave);
    const temporales = leer("temporales", []);
    const temporal = temporales.find(
      (t) =>
        t.usuarioId === u.id &&
        t.clave === clave.trim().toUpperCase() &&
        t.expira > Date.now(),
    );

    if (u.clave !== hash && !temporal)
      return { ok: false, error: "Contraseña incorrecta." };
    if (temporal)
      guardar(
        "temporales",
        temporales.filter((t) => t !== temporal),
      ); // la clave temporal se usa una sola vez
    setIdSesion(u.id);
    return { ok: true, usuario: u, conTemporal: Boolean(temporal) };
  }

  // "Olvidé mi contraseña": crea una clave alterna temporal que se muestra en la página.
  function recuperar(identificador) {
    const ident = identificador.trim().toLowerCase();
    const u = usuarios.find(
      (x) => x.usuario.toLowerCase() === ident || x.correo === ident,
    );
    if (!u)
      return {
        ok: false,
        error: "No hay ninguna cuenta con ese usuario o correo.",
      };
    const clave = crearClaveTemporal();
    const vigentes = leer("temporales", []).filter(
      (t) => t.expira > Date.now() && t.usuarioId !== u.id,
    );
    guardar("temporales", [
      ...vigentes,
      {
        usuarioId: u.id,
        clave,
        expira: Date.now() + MINUTOS_CLAVE_TEMPORAL * 60000,
      },
    ]);
    setClaveSugerida({ identificador: u.usuario, clave });
    return {
      ok: true,
      clave,
      minutos: MINUTOS_CLAVE_TEMPORAL,
      usuario: u.usuario,
    };
  }

  function salir() {
    setIdSesion(null);
    setClaveSugerida(null);
    cerrarPanel();
    avisar("Cerraste sesión. ¡Vuelve pronto!", "info");
  }

  function guardarCotizacion(datos) {
    const nueva = {
      id: nuevoId(),
      usuarioId: idSesion,
      creada: new Date().toISOString(),
      estado: "Enviada",
      ...datos,
    };
    setCotizaciones((c) => [nueva, ...c]);
    return nueva;
  }
  const borrarCotizacion = (id) =>
    setCotizaciones((c) => c.filter((x) => x.id !== id));
  const misCotizaciones = cotizaciones.filter((c) => c.usuarioId === idSesion);

  return (
    <ContextoSesion.Provider
      value={{
        usuario,
        panel,
        abrirPanel,
        cerrarPanel,
        cambiarVista,
        exigirSesion,
        registrar,
        ingresar,
        recuperar,
        salir,
        claveSugerida,
        setClaveSugerida,
        misCotizaciones,
        guardarCotizacion,
        borrarCotizacion,
      }}
    >
      {children}
    </ContextoSesion.Provider>
  );
}
