import { empresa, enlaceWhatsapp } from "../../datos/empresa";
import Icono from "../comunes/Iconos";
import Inclinar from "../comunes/Inclinar";
import Revelar from "../comunes/Revelar";

const canales = [
  {
    icono: "whatsapp",
    titulo: "WhatsApp",
    texto: empresa.telefonos.join(" · "),
    enlace: enlaceWhatsapp("Hola EMAR26 🎉"),
    color: "verde",
  },
  {
    icono: "correo",
    titulo: "Correo",
    texto: empresa.correo,
    enlace: `mailto:${empresa.correo}`,
    color: "amarillo",
  },
  {
    icono: "ubicacion",
    titulo: "Ubicación",
    texto: empresa.ubicacion,
    enlace: empresa.mapa,
    color: "rosa",
  },
  {
    icono: "instagram",
    titulo: "Instagram",
    texto: empresa.redes.instagram.texto,
    enlace: empresa.redes.instagram.enlace,
    color: "morado",
  },
  {
    icono: "facebook",
    titulo: "Facebook",
    texto: empresa.redes.facebook.texto,
    enlace: empresa.redes.facebook.enlace,
    color: "celeste",
  },
  {
    icono: "tiktok",
    titulo: "TikTok",
    texto: empresa.redes.tiktok.texto,
    enlace: empresa.redes.tiktok.enlace,
    color: "rosa",
  },
];

export default function CanalesContacto() {
  return (
    <section className="canales contenedor">
      {canales.map((c, i) => (
        <Revelar key={c.titulo} efecto="subir" retraso={i * 80}>
          <Inclinar className={`canal color-${c.color}`} fuerza={9}>
            <a href={c.enlace} target="_blank" rel="noreferrer">
              <span className="canal-icono">
                <Icono nombre={c.icono} tam={30} />
              </span>
              <strong>{c.titulo}</strong>
              <small>{c.texto}</small>
            </a>
          </Inclinar>
        </Revelar>
      ))}
    </section>
  );
}
