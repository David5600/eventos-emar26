import { portadas } from "../datos/imagenes";
import { useTitulo } from "../ganchos/useTitulo";
import Banner from "../componentes/comunes/Banner";
import CanalesContacto from "../componentes/contacto/CanalesContacto";
import FormularioContacto from "../componentes/contacto/FormularioContacto";
import MapaUbicacion from "../componentes/contacto/MapaUbicacion";
import PorqueContactarnos from "../componentes/contacto/PorqueContactarnos";
import PreguntasFrecuentes from "../componentes/contacto/PreguntasFrecuentes";
import "../estilos/contacto.css";

export default function Contacto() {
  useTitulo("Contacto");
  return (
    <>
      <Banner
        imagenes={[...portadas].reverse()}
        etiqueta="Hablemos"
        titulo="Cuéntanos tu idea y la hacemos"
        resaltado="realidad"
        texto="Escríbenos por WhatsApp, correo o con el formulario. ¡Te respondemos muy pronto!"
      />
      <CanalesContacto />
      <FormularioContacto />
      <PorqueContactarnos />
      <MapaUbicacion />
      <PreguntasFrecuentes />
    </>
  );
}
