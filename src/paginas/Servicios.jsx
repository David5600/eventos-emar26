import { portadasDesde } from "../datos/imagenes";
import { useTitulo } from "../ganchos/useTitulo";
import Banner from "../componentes/comunes/Banner";
import ListaServicios from "../componentes/servicios/ListaServicios";
import Opiniones from "../componentes/servicios/Opiniones";
import PasosCotizar from "../componentes/servicios/PasosCotizar";
import PorQueElegirnos from "../componentes/servicios/PorQueElegirnos";
import "../estilos/servicios.css";

export default function Servicios() {
  useTitulo("Servicios");
  return (
    <>
      <Banner
        imagenes={portadasDesde(2)}
        etiqueta="Calidad garantizada"
        titulo="Todo para tu evento,"
        resaltado="en un solo lugar"
        texto="Decoración, shows, sonido, luces, fotografía y más. Elige, cotiza y celebra."
      />
      <ListaServicios />
      <PasosCotizar />
      <PorQueElegirnos />
      <Opiniones />
    </>
  );
}
