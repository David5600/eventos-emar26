// Cinta que se desplaza sin parar (se detiene al pasar el mouse).
export default function Marquesina({
  children,
  velocidad = 35,
  inversa = false,
}) {
  return (
    <div className="marquesina" style={{ "--velocidad": `${velocidad}s` }}>
      <div className={`marquesina-pista ${inversa ? "inversa" : ""}`}>
        <div className="marquesina-grupo">{children}</div>
        <div className="marquesina-grupo" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
