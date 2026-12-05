import { enlaceWhatsapp } from "../../datos/empresa";
import { fotosContacto } from "../../datos/imagenes";
import Boton from "../comunes/Boton";
import CarruselImagenes from "../comunes/CarruselImagenes";
import Revelar from "../comunes/Revelar";

export default function LlamadoContacto() {
  return (
    <section className="llamado contenedor">
      <Revelar efecto="izquierda" className="llamado-foto">
        <CarruselImagenes
          imagenes={fotosContacto}
          alt="Contacto EMAR26"
          color="verde"
          ms={2400}
        />
      </Revelar>
      <Revelar efecto="derecha" className="llamado-texto">
        <p className="mini-titulo">
          <span>Hablemos de tu evento</span>
        </p>
        <h2 className="titulo-brillo">Contacta con nosotros</h2>
        <p>
          Si tienes un proyecto por realizar y necesitas alguno de nuestros
          servicios, estamos para asesorarte y brindarte el equipamiento
          adecuado.
        </p>
        <p>
          Comunícate con nosotros y descubre todo lo que EMAR26 puede ofrecer
          para hacer de tu evento un momento especial.
        </p>
        <p>
          Trabajamos junto a nuestros clientes para conocer sus ideas y
          convertirlas en una experiencia especial.
        </p>
        <div className="botones">
          <Boton a="/contacto">Contacto</Boton>
          <Boton
            variante="borde"
            externo={enlaceWhatsapp(
              "Hola EMAR26, quiero información para mi evento 🎉",
            )}
          >
            WhatsApp
          </Boton>
        </div>
      </Revelar>
    </section>
  );
}
