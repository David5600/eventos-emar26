import { servicios } from "../../datos/servicios";
import { fechaCorta } from "../../utilidades/almacen";
import Estrellas from "../comunes/Estrellas";

const colores = ["amarillo", "rosa", "verde", "celeste", "morado"];
export const colorDe = (texto) =>
  colores[[...texto].reduce((s, c) => s + c.charCodeAt(0), 0) % colores.length];
const iniciales = (nombre) =>
  nombre
    .split(" ")
    .slice(0, 2)
    .map((p) => p[0])
    .join("")
    .toUpperCase();

// Tarjeta de una opinión: se usa en Servicios (lista) y en Inicio (cinta que se mueve).
export default function TarjetaOpinion({ opinion, puedeBorrar, alBorrar }) {
  const servicio = servicios.find((s) => s.id === opinion.servicio);
  return (
    <article className={`opinion color-${colorDe(opinion.nombre)}`}>
      <header>
        <span className="avatar">{iniciales(opinion.nombre)}</span>
        <div>
          <h4>{opinion.nombre}</h4>
          <small>{opinion.rol}</small>
        </div>
        {puedeBorrar && (
          <button
            type="button"
            className="opinion-borrar"
            onClick={() => alBorrar(opinion.id)}
            aria-label="Eliminar mi opinión"
          >
            ✕
          </button>
        )}
      </header>
      <Estrellas valor={opinion.estrellas} tam={18} />
      <blockquote>“{opinion.texto}”</blockquote>
      <footer>
        {servicio ? (
          <span className="chip-mini">
            {servicio.icono} {servicio.titulo}
          </span>
        ) : (
          <span className="chip-mini">⭐ En general</span>
        )}
        <time dateTime={opinion.fecha}>{fechaCorta(opinion.fecha)}</time>
      </footer>
    </article>
  );
}
