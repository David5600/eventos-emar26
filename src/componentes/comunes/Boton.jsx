import { Enlace } from "../../utilidades/enrutador";

// Botón neón reutilizable. Con "a" navega dentro del sitio, con "externo" abre otro sitio.
export default function Boton({
  a,
  externo,
  variante = "principal",
  className = "",
  children,
  ...resto
}) {
  const clases = `boton boton-${variante} ${className}`.trim();
  if (a)
    return (
      <Enlace a={a} className={clases} {...resto}>
        <span>{children}</span>
      </Enlace>
    );
  if (externo)
    return (
      <a
        href={externo}
        className={clases}
        target="_blank"
        rel="noreferrer"
        {...resto}
      >
        <span>{children}</span>
      </a>
    );
  return (
    <button type="button" className={clases} {...resto}>
      <span>{children}</span>
    </button>
  );
}
