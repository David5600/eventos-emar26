// Campo de formulario con etiqueta flotante y brillo neón al escribir.
// Sin "opciones" es un <input>; con "area" es <textarea>; con "opciones" es una lista desplegable.
export default function Campo({
  etiqueta,
  icono,
  area = false,
  opciones,
  derecha,
  error,
  className = "",
  ...resto
}) {
  return (
    <label
      className={`campo ${icono ? "con-icono" : ""} ${error ? "con-error" : ""} ${className}`.trim()}
    >
      {icono && <span className="campo-icono">{icono}</span>}
      {opciones ? (
        <select className="campo-control lleno" {...resto}>
          {opciones.map((o) =>
            typeof o === "string" ? (
              <option key={o} value={o}>
                {o}
              </option>
            ) : (
              <option key={o.valor} value={o.valor}>
                {o.texto}
              </option>
            ),
          )}
        </select>
      ) : area ? (
        <textarea className="campo-control" placeholder=" " {...resto} />
      ) : (
        <input className="campo-control" placeholder=" " {...resto} />
      )}
      <span className="campo-etiqueta">{etiqueta}</span>
      {derecha && <span className="campo-derecha">{derecha}</span>}
      <i className="campo-linea" />
      {error && <small className="campo-error">{error}</small>}
    </label>
  );
}
