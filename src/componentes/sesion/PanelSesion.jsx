import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { logo } from "../../datos/imagenes";
import { servicios } from "../../datos/servicios";
import { useAvisos } from "../../contexto/ContextoAvisos";
import { useSesion } from "../../contexto/ContextoSesion";
import { useBloquearScroll } from "../../ganchos/useBloquearScroll";
import { useTecla } from "../../ganchos/useTecla";
import { fechaCorta } from "../../utilidades/almacen";
import { lanzarConfeti } from "../../utilidades/confeti";
import { Enlace } from "../../utilidades/enrutador";
import Campo from "../comunes/Campo";
import FondoFiesta from "../comunes/FondoFiesta";
import Icono from "../comunes/Iconos";
import "./sesion.css";

const fuerzaClave = (c) => {
  let puntos = 0;
  if (c.length >= 6) puntos++;
  if (c.length >= 10) puntos++;
  if (/[A-Z]/.test(c) && /[a-z]/.test(c)) puntos++;
  if (/\d/.test(c) && /[^A-Za-z0-9]/.test(c)) puntos++;
  return puntos;
};
const etiquetasFuerza = ["Muy débil", "Débil", "Buena", "Fuerte", "Excelente"];

function BotonOjo({ ver, alCambiar }) {
  return (
    <button
      type="button"
      className="ojo"
      onClick={() => alCambiar(!ver)}
      aria-label={ver ? "Ocultar contraseña" : "Mostrar contraseña"}
    >
      <Icono nombre={ver ? "ojoCerrado" : "ojo"} tam={20} />
    </button>
  );
}

export default function PanelSesion() {
  const {
    panel,
    cerrarPanel,
    cambiarVista,
    usuario,
    registrar,
    ingresar,
    recuperar,
    salir,
    claveSugerida,
    setClaveSugerida,
    misCotizaciones,
    borrarCotizacion,
  } = useSesion();
  const { avisar } = useAvisos();
  const { abierto, vista, motivo, alIngresar } = panel;

  const [datos, setDatos] = useState({
    identificador: "",
    nombre: "",
    correo: "",
    clave: "",
    repetir: "",
  });
  const [verClave, setVerClave] = useState(false);
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);
  const [temporal, setTemporal] = useState(null);

  useTecla((e) => e.key === "Escape" && cerrarPanel(), abierto);
  useBloquearScroll(abierto);

  // Al cambiar de vista se limpian los errores; si hay clave temporal, se rellena sola.
  useEffect(() => {
    setError("");
    setVerClave(false);
    if (vista === "ingreso" && claveSugerida)
      setDatos((d) => ({
        ...d,
        identificador: claveSugerida.identificador,
        clave: claveSugerida.clave,
      }));
  }, [vista, claveSugerida]);

  const poner = (campo) => (e) =>
    setDatos((d) => ({ ...d, [campo]: e.target.value }));

  function terminar(u, mensaje) {
    lanzarConfeti();
    avisar(mensaje || `¡Bienvenido, ${u.usuario}! 🎉`);
    setDatos({
      identificador: "",
      nombre: "",
      correo: "",
      clave: "",
      repetir: "",
    });
    setClaveSugerida(null);
    setTemporal(null);
    cerrarPanel();
    if (alIngresar) setTimeout(alIngresar, 450);
  }

  async function enviarIngreso(e) {
    e.preventDefault();
    setCargando(true);
    const r = await ingresar({
      identificador: datos.identificador,
      clave: datos.clave,
    });
    setCargando(false);
    if (!r.ok) return setError(r.error);
    terminar(
      r.usuario,
      r.conTemporal
        ? `Entraste con tu clave temporal, ${r.usuario.usuario}. Ya no se puede volver a usar.`
        : null,
    );
  }

  async function enviarRegistro(e) {
    e.preventDefault();
    setCargando(true);
    const r = await registrar({
      nombre: datos.nombre,
      correo: datos.correo,
      clave: datos.clave,
      repetir: datos.repetir,
    });
    setCargando(false);
    if (!r.ok) return setError(r.error);
    terminar(
      r.usuario,
      `¡Cuenta creada! Bienvenido a la familia EMAR26, ${r.usuario.usuario} 🎈`,
    );
  }

  function enviarOlvide(e) {
    e.preventDefault();
    const r = recuperar(datos.identificador);
    if (!r.ok) return setError(r.error);
    setError("");
    setTemporal(r);
  }

  async function copiar(texto) {
    try {
      await navigator.clipboard.writeText(texto);
      avisar("Clave copiada", "info");
    } catch {
      avisar("Cópiala manualmente: " + texto, "info");
    }
  }

  const fuerza = fuerzaClave(datos.clave);
  const mostrarTabs = vista === "ingreso" || vista === "registro";

  return createPortal(
    <div
      className={`panel-fondo ${abierto ? "abierto" : ""}`}
      onMouseDown={(e) => e.target === e.currentTarget && cerrarPanel()}
      aria-hidden={!abierto}
    >
      <aside
        className="panel"
        role="dialog"
        aria-modal="true"
        aria-label="Sesión de usuario"
      >
        <FondoFiesta cantidad={10} />
        <button
          type="button"
          className="boton-cerrar"
          onClick={cerrarPanel}
          aria-label="Cerrar panel"
        >
          <Icono nombre="cerrar" />
        </button>

        <div className="panel-cabecera">
          <span className="anillo-logo gigante">
            <img src={logo} alt="Logo Eventos EMAR26" />
          </span>
          <h2 className="titulo-brillo">
            {vista === "registro"
              ? "Crea tu cuenta"
              : vista === "olvide"
                ? "Recupera tu acceso"
                : vista === "perfil"
                  ? "Tu cuenta"
                  : "Bienvenido de nuevo"}
          </h2>
          {motivo && vista !== "perfil" && (
            <p className="panel-motivo">
              <Icono nombre="chispa" tam={16} /> {motivo}
            </p>
          )}
        </div>

        {mostrarTabs && (
          <div
            className={`panel-tabs ${vista === "registro" ? "derecha" : ""}`}
            role="tablist"
          >
            <span className="panel-tabs-pastilla" />
            <button
              type="button"
              role="tab"
              aria-selected={vista === "ingreso"}
              onClick={() => cambiarVista("ingreso")}
            >
              Ingresar
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={vista === "registro"}
              onClick={() => cambiarVista("registro")}
            >
              Registrarse
            </button>
          </div>
        )}

        <div className="panel-cuerpo" key={vista}>
          {vista === "ingreso" && (
            <form onSubmit={enviarIngreso} className="panel-form" noValidate>
              <Campo
                etiqueta="Usuario o correo"
                icono={<Icono nombre="usuario" tam={20} />}
                value={datos.identificador}
                onChange={poner("identificador")}
                autoComplete="username"
                required
              />
              <Campo
                etiqueta="Contraseña"
                icono={<Icono nombre="candado" tam={20} />}
                type={verClave ? "text" : "password"}
                value={datos.clave}
                onChange={poner("clave")}
                autoComplete="current-password"
                required
                derecha={<BotonOjo ver={verClave} alCambiar={setVerClave} />}
              />
              {claveSugerida && (
                <p className="panel-pista">
                  Usando tu clave temporal. ¡Solo funciona una vez!
                </p>
              )}
              {error && (
                <p className="panel-error" role="alert">
                  {error}
                </p>
              )}
              <button
                type="button"
                className="enlace-olvide"
                onClick={() => {
                  setTemporal(null);
                  cambiarVista("olvide");
                }}
              >
                ¿Olvidaste tu contraseña?
              </button>
              <button
                type="submit"
                className="boton boton-principal boton-ancho"
                disabled={cargando}
              >
                <span>{cargando ? "Entrando…" : "Ingresar"}</span>
              </button>
              <p className="panel-cambio">
                ¿Aún no tienes cuenta?{" "}
                <button type="button" onClick={() => cambiarVista("registro")}>
                  Regístrate gratis
                </button>
              </p>
            </form>
          )}

          {vista === "registro" && (
            <form onSubmit={enviarRegistro} className="panel-form" noValidate>
              <Campo
                etiqueta="Usuario"
                icono={<Icono nombre="usuario" tam={20} />}
                value={datos.nombre}
                onChange={poner("nombre")}
                autoComplete="username"
                required
              />
              <Campo
                etiqueta="Correo electrónico"
                icono={<Icono nombre="correo" tam={20} />}
                type="email"
                value={datos.correo}
                onChange={poner("correo")}
                autoComplete="email"
                required
              />
              <Campo
                etiqueta="Contraseña"
                icono={<Icono nombre="candado" tam={20} />}
                type={verClave ? "text" : "password"}
                value={datos.clave}
                onChange={poner("clave")}
                autoComplete="new-password"
                required
                derecha={<BotonOjo ver={verClave} alCambiar={setVerClave} />}
              />
              {datos.clave && (
                <div className={`fuerza fuerza-${fuerza}`}>
                  <div>
                    {[0, 1, 2, 3].map((n) => (
                      <i key={n} className={n < fuerza ? "on" : ""} />
                    ))}
                  </div>
                  <small>{etiquetasFuerza[fuerza]}</small>
                </div>
              )}
              <Campo
                etiqueta="Repite la contraseña"
                icono={<Icono nombre="candado" tam={20} />}
                type={verClave ? "text" : "password"}
                value={datos.repetir}
                onChange={poner("repetir")}
                autoComplete="new-password"
                required
              />
              {error && (
                <p className="panel-error" role="alert">
                  {error}
                </p>
              )}
              <button
                type="submit"
                className="boton boton-principal boton-ancho"
                disabled={cargando}
              >
                <span>{cargando ? "Creando…" : "Crear mi cuenta"}</span>
              </button>
              <p className="panel-cambio">
                ¿Ya tienes cuenta?{" "}
                <button type="button" onClick={() => cambiarVista("ingreso")}>
                  Ingresa aquí
                </button>
              </p>
            </form>
          )}

          {vista === "olvide" && (
            <div className="panel-form">
              {!temporal ? (
                <form onSubmit={enviarOlvide} noValidate className="panel-form">
                  <p className="panel-texto">
                    Escribe tu usuario o correo y te daremos una{" "}
                    <strong>clave alterna temporal</strong> para entrar.
                  </p>
                  <Campo
                    etiqueta="Usuario o correo"
                    icono={<Icono nombre="correo" tam={20} />}
                    value={datos.identificador}
                    onChange={poner("identificador")}
                    required
                  />
                  {error && (
                    <p className="panel-error" role="alert">
                      {error}
                    </p>
                  )}
                  <button
                    type="submit"
                    className="boton boton-principal boton-ancho"
                  >
                    <span>Generar clave temporal</span>
                  </button>
                </form>
              ) : (
                <div className="clave-temporal">
                  <p className="panel-texto">
                    ¡Listo, <strong>{temporal.usuario}</strong>! Esta es tu
                    clave alterna:
                  </p>
                  <div className="clave-caja">
                    <code>{temporal.clave}</code>
                    <button
                      type="button"
                      onClick={() => copiar(temporal.clave)}
                      aria-label="Copiar clave"
                    >
                      <Icono nombre="copiar" tam={20} />
                    </button>
                  </div>
                  <small className="panel-pista">
                    Vale por {temporal.minutos} minutos y se puede usar una sola
                    vez.
                  </small>
                  <button
                    type="button"
                    className="boton boton-principal boton-ancho"
                    onClick={() => cambiarVista("ingreso")}
                  >
                    <span>Usar esta clave para ingresar</span>
                  </button>
                </div>
              )}
              <p className="panel-cambio">
                <button type="button" onClick={() => cambiarVista("ingreso")}>
                  ← Volver a ingresar
                </button>
              </p>
            </div>
          )}

          {vista === "perfil" && usuario && (
            <div className="panel-form perfil">
              <div className="perfil-tarjeta">
                <span className="inicial grande">
                  {usuario.usuario[0].toUpperCase()}
                </span>
                <div>
                  <strong>{usuario.usuario}</strong>
                  <small>{usuario.correo}</small>
                </div>
              </div>

              <h3 className="perfil-titulo">
                Mis cotizaciones <span>{misCotizaciones.length}</span>
              </h3>
              {misCotizaciones.length === 0 ? (
                <div className="perfil-vacio">
                  <p>Aún no has cotizado ningún servicio.</p>
                  <Enlace
                    a="/servicios"
                    className="boton boton-borde"
                    alClic={cerrarPanel}
                  >
                    <span>Ver servicios</span>
                  </Enlace>
                </div>
              ) : (
                <ul className="lista-cotizaciones">
                  {misCotizaciones.map((c) => (
                    <li key={c.id}>
                      <span className="cot-icono">
                        {servicios.find((s) => s.id === c.servicioId)?.icono ||
                          "🎉"}
                      </span>
                      <div>
                        <strong>{c.titulo}</strong>
                        <small>
                          {c.fechaEvento
                            ? `Evento: ${fechaCorta(c.fechaEvento)} · `
                            : ""}
                          {c.invitados} invitados
                        </small>
                        <small className="cot-estado">
                          {c.estado} el {fechaCorta(c.creada)}
                        </small>
                      </div>
                      <button
                        type="button"
                        onClick={() => borrarCotizacion(c.id)}
                        aria-label="Eliminar cotización"
                      >
                        <Icono nombre="basura" tam={18} />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
              <button
                type="button"
                className="boton boton-borde boton-ancho"
                onClick={salir}
              >
                <span>
                  <Icono nombre="salir" tam={18} /> Cerrar sesión
                </span>
              </button>
            </div>
          )}
        </div>
      </aside>
    </div>,
    document.body,
  );
}
