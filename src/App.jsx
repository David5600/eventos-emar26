import BarraNavegacion from "./componentes/comunes/BarraNavegacion";
import BotonesFlotantes from "./componentes/comunes/BotonesFlotantes";
import PiePagina from "./componentes/comunes/PiePagina";
import PanelSesion from "./componentes/sesion/PanelSesion";
import { ProveedorAvisos } from "./contexto/ContextoAvisos";
import { ProveedorOpiniones } from "./contexto/ContextoOpiniones";
import { ProveedorSesion } from "./contexto/ContextoSesion";
import Contacto from "./paginas/Contacto";
import Galeria from "./paginas/Galeria";
import Inicio from "./paginas/Inicio";
import NoEncontrada from "./paginas/NoEncontrada";
import Nosotros from "./paginas/Nosotros";
import Servicios from "./paginas/Servicios";
import { ProveedorRutas, Rutas } from "./utilidades/enrutador";

// UNA sola aplicación: todas las páginas comparten barra, pie, panel de sesión e imágenes.
const paginas = {
  "/": Inicio,
  "/nosotros": Nosotros,
  "/servicios": Servicios,
  "/galeria": Galeria,
  "/contacto": Contacto,
};

export default function App() {
  return (
    <ProveedorAvisos>
      <ProveedorSesion>
        <ProveedorOpiniones>
          <ProveedorRutas>
            <BarraNavegacion />
            <main className="pagina">
              <Rutas paginas={paginas} noEncontrada={NoEncontrada} />
            </main>
            <PiePagina />
            <PanelSesion />
            <BotonesFlotantes />
          </ProveedorRutas>
        </ProveedorOpiniones>
      </ProveedorSesion>
    </ProveedorAvisos>
  );
}
