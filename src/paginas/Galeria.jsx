import { portadasDesde } from "../datos/imagenes";
import { useTitulo } from "../ganchos/useTitulo";
import Banner from "../componentes/comunes/Banner";
import MosaicoGaleria from "../componentes/galeria/MosaicoGaleria";
import "../estilos/galeria.css";

export default function Galeria() {
  useTitulo("Galería");
  return (
    <>
      <Banner
        imagenes={portadasDesde(3)}
        etiqueta="Bienvenido a Eventos EMAR"
        titulo="Creamos momentos"
        resaltado="inolvidables"
        texto="Mira, guarda tus favoritas y descarga las fotos que más te gusten."
      />
      <MosaicoGaleria />
    </>
  );
}
