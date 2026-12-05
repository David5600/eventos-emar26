import { useCarrusel } from "../../ganchos/useCarrusel";

// Carrusel de fotos con fundido, zoom lento, puntos y marco neón. Se reutiliza en varias páginas.
export default function CarruselImagenes({
  imagenes,
  alt = "Eventos EMAR26",
  ms = 3500,
  color = "rosa",
  className = "",
}) {
  const { indice, ir, pausar, seguir } = useCarrusel(imagenes.length, ms);
  return (
    <div
      className={`carrusel-fotos marco-neon marco-${color} ${className}`}
      onMouseEnter={pausar}
      onMouseLeave={seguir}
    >
      {imagenes.map((src, i) => (
        <img
          key={src}
          src={src}
          alt={`${alt} ${i + 1}`}
          className={i === indice ? "activa" : ""}
          loading={i === 0 ? "eager" : "lazy"}
        />
      ))}
      <div className="puntos">
        {imagenes.map((_, i) => (
          <button
            key={i}
            type="button"
            className={i === indice ? "activo" : ""}
            onClick={() => ir(i)}
            aria-label={`Ver foto ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
