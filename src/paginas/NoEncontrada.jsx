import { useTitulo } from "../ganchos/useTitulo";
import Boton from "../componentes/comunes/Boton";
import FondoFiesta from "../componentes/comunes/FondoFiesta";

export default function NoEncontrada() {
  useTitulo("Página no encontrada");
  return (
    <section className="no-encontrada">
      <FondoFiesta cantidad={14} />
      <h1 className="neon-parpadeo">404</h1>
      <p>¡Ups! Esta fiesta no existe… todavía.</p>
      <Boton a="/">Volver al inicio</Boton>
    </section>
  );
}
