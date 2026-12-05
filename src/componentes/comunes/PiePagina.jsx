import { empresa, enlaceWhatsapp, menu } from "../../datos/empresa";
import { logo } from "../../datos/imagenes";
import { Enlace } from "../../utilidades/enrutador";
import Icono from "./Iconos";
import Revelar from "./Revelar";

const contactos = [
  {
    icono: "whatsapp",
    texto: empresa.telefonos[0],
    enlace: enlaceWhatsapp(),
    color: "verde",
  },
  {
    icono: "correo",
    texto: empresa.correo,
    enlace: `mailto:${empresa.correo}`,
    color: "amarillo",
  },
  {
    icono: "ubicacion",
    texto: empresa.ubicacion,
    enlace: empresa.mapa,
    color: "rosa",
  },
];
const redes = [
  {
    icono: "facebook",
    nombre: "Facebook",
    ...empresa.redes.facebook,
    color: "celeste",
  },
  {
    icono: "instagram",
    nombre: "Instagram",
    ...empresa.redes.instagram,
    color: "rosa",
  },
  {
    icono: "tiktok",
    nombre: "TikTok",
    ...empresa.redes.tiktok,
    color: "morado",
  },
];

export default function PiePagina() {
  return (
    <footer className="pie">
      <div className="pie-linea" />
      <Revelar className="pie-interno contenedor">
        <div className="pie-marca">
          <span className="anillo-logo grande">
            <img src={logo} alt="Logo Eventos EMAR26" />
          </span>
          <p>
            {empresa.eslogan}. Shows, decoración, sonido y luces para fiestas
            infantiles y eventos en Lima.
          </p>
        </div>

        <div className="pie-columna">
          <h4>Contáctanos</h4>
          <ul>
            {contactos.map((c) => (
              <li key={c.icono}>
                <a
                  href={c.enlace}
                  target="_blank"
                  rel="noreferrer"
                  className={`pie-enlace color-${c.color}`}
                >
                  <Icono nombre={c.icono} /> <span>{c.texto}</span>
                </a>
              </li>
            ))}
            <li className="pie-segundo-telefono">
              <Icono nombre="telefono" /> <span>{empresa.telefonos[1]}</span>
            </li>
          </ul>
        </div>

        <div className="pie-columna">
          <h4>Explora</h4>
          <ul>
            {menu.map((m) => (
              <li key={m.ruta}>
                <Enlace a={m.ruta} className="pie-navegar">
                  {m.texto}
                </Enlace>
              </li>
            ))}
          </ul>
        </div>

        <div className="pie-columna">
          <h4>Síguenos</h4>
          <ul>
            {redes.map((r) => (
              <li key={r.nombre}>
                <a
                  href={r.enlace}
                  target="_blank"
                  rel="noreferrer"
                  className={`pie-enlace color-${r.color}`}
                >
                  <Icono nombre={r.icono} /> <span>{r.texto}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Revelar>
      <p className="pie-derechos">
        © {new Date().getFullYear()} {empresa.nombre} · Hecho con mucho color y
        alegría 🎈
      </p>
    </footer>
  );
}
