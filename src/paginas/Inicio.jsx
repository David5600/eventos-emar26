import { empresa } from "../datos/empresa";
import { portadas } from "../datos/imagenes";
import { useTitulo } from "../ganchos/useTitulo";
import Banner from "../componentes/comunes/Banner";
import CintaOpiniones from "../componentes/inicio/CintaOpiniones";
import CintaServicios from "../componentes/inicio/CintaServicios";
import Destacados from "../componentes/inicio/Destacados";
import Especialistas from "../componentes/inicio/Especialistas";
import LlamadoContacto from "../componentes/inicio/LlamadoContacto";
import Metricas from "../componentes/inicio/Metricas";
import VideoFiesta from "../componentes/inicio/VideoFiesta";
import VistaGaleria from "../componentes/inicio/VistaGaleria";
import PorQueElegirnos from "../componentes/servicios/PorQueElegirnos";
import "../estilos/inicio.css";

export default function Inicio() {
  useTitulo("");
  return (
    <>
      <Banner
        grande
        imagenes={portadas}
        etiqueta="🎉 Fiestas infantiles y eventos en Lima"
        titulo="Tu fiesta, un momento"
        resaltado="inolvidable"
        texto={`${empresa.eslogan}: shows, decoración temática, hora loca, sonido y luces.`}
        botones={[
          { texto: "Cotizar mi fiesta", a: "/servicios" },
          { texto: "Ver galería", a: "/galeria", variante: "borde" },
        ]}
      />
      <Metricas />
      <CintaServicios />
      <Especialistas />
      <Destacados />
      <VideoFiesta />
      <VistaGaleria />
      <PorQueElegirnos limite={4} titulo="¿Por qué elegir EMAR26?" />
      <CintaOpiniones />
      <LlamadoContacto />
    </>
  );
}
