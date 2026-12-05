import Boton from "../comunes/Boton";
import Icono from "../comunes/Iconos";
import Inclinar from "../comunes/Inclinar";
import Revelar from "../comunes/Revelar";

export default function TarjetaServicio({
  servicio,
  indice,
  alVer,
  alCotizar,
}) {
  return (
    <Revelar
      efecto="zoom"
      retraso={(indice % 3) * 120}
      className="celda-servicio"
    >
      <Inclinar className={`tarjeta-servicio color-${servicio.color}`}>
        <div className="tarjeta-borde" />
        <div className="tarjeta-imagen" onClick={() => alVer(servicio)}>
          <img src={servicio.imagen} alt={servicio.titulo} loading="lazy" />
          <span className="tarjeta-categoria">{servicio.categoria}</span>
          <span className="tarjeta-icono">{servicio.icono}</span>
          <span className="tarjeta-ver">
            <Icono nombre="lupa" tam={18} /> Ver detalle
          </span>
        </div>
        <div className="tarjeta-info">
          <h3>{servicio.titulo}</h3>
          <p>{servicio.texto}</p>
          <div className="tarjeta-botones">
            <Boton variante="borde" onClick={() => alVer(servicio)}>
              Ver más
            </Boton>
            <Boton onClick={() => alCotizar(servicio)}>Cotizar</Boton>
          </div>
        </div>
      </Inclinar>
    </Revelar>
  );
}
