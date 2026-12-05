import Boton from "../comunes/Boton";
import Icono from "../comunes/Iconos";
import ModalBase from "../comunes/ModalBase";
import { enlaceWhatsapp } from "../../datos/empresa";
import { useOpiniones } from "../../contexto/ContextoOpiniones";
import Estrellas from "../comunes/Estrellas";

export default function DetalleServicio({ servicio, alCerrar, alCotizar }) {
  const { opiniones } = useOpiniones();
  if (!servicio) return null;
  const suyas = opiniones.filter((o) => o.servicio === servicio.id);
  const promedio = suyas.length
    ? suyas.reduce((s, o) => s + o.estrellas, 0) / suyas.length
    : 0;

  return (
    <ModalBase
      abierto={Boolean(servicio)}
      alCerrar={alCerrar}
      titulo={servicio.titulo}
    >
      <div className={`detalle color-${servicio.color}`}>
        <div className="detalle-imagen">
          <img src={servicio.imagen} alt={servicio.titulo} />
        </div>
        <div className="detalle-info">
          <span className="tarjeta-categoria">
            {servicio.icono} {servicio.categoria}
          </span>
          <h3 className="titulo-brillo">{servicio.titulo}</h3>
          <p>{servicio.texto}</p>
          {suyas.length > 0 && (
            <p className="detalle-valoracion">
              <Estrellas valor={promedio} tam={16} />{" "}
              <small>
                {promedio.toFixed(1)} · {suyas.length}{" "}
                {suyas.length === 1 ? "opinión" : "opiniones"}
              </small>
            </p>
          )}
          <h4>Qué incluye</h4>
          <ul className="detalle-lista">
            {servicio.incluye.map((x, i) => (
              <li key={x} style={{ animationDelay: `${i * 90}ms` }}>
                <Icono nombre="check" tam={16} /> {x}
              </li>
            ))}
          </ul>
          <div className="detalle-botones">
            <Boton onClick={() => alCotizar(servicio)}>
              Cotizar este servicio
            </Boton>
            <Boton
              variante="borde"
              externo={enlaceWhatsapp(
                `Hola EMAR26, quiero información sobre: ${servicio.titulo}`,
              )}
            >
              WhatsApp
            </Boton>
          </div>
        </div>
      </div>
    </ModalBase>
  );
}
