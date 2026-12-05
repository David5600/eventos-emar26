import { useAparecer } from "../../ganchos/useAparecer";

// Hace aparecer su contenido con animación cuando entra en pantalla.
// efecto: subir | izquierda | derecha | zoom | girar
export default function Revelar({
  efecto = "subir",
  retraso = 0,
  como: Etiqueta = "div",
  className = "",
  children,
  ...resto
}) {
  const [ref, visible] = useAparecer();
  return (
    <Etiqueta
      ref={ref}
      className={`revelar revelar-${efecto} ${visible ? "visible" : ""} ${className}`.trim()}
      style={{ transitionDelay: `${retraso}ms` }}
      {...resto}
    >
      {children}
    </Etiqueta>
  );
}
