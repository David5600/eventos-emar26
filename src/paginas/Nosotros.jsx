import { portadasDesde } from "../datos/imagenes";
import { useTitulo } from "../ganchos/useTitulo";
import Banner from "../componentes/comunes/Banner";
import Equipo from "../componentes/nosotros/Equipo";
import Historia from "../componentes/nosotros/Historia";
import MisionVision from "../componentes/nosotros/MisionVision";
import QuienesSomos from "../componentes/nosotros/QuienesSomos";
import Valores from "../componentes/nosotros/Valores";
import "../estilos/nosotros.css";

export default function Nosotros() {
  useTitulo("Nosotros");
  return (
    <>
      <Banner
        imagenes={portadasDesde(1)}
        etiqueta="Conócenos"
        titulo="Somos la magia de tu"
        resaltado="fiesta"
        texto="Más de una década convirtiendo cada celebración en un recuerdo inolvidable."
      />
      <QuienesSomos />
      <Valores />
      <Historia />
      <MisionVision />
      <Equipo />
    </>
  );
}
