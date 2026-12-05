import { useRef, useState } from "react";
import { videoFiesta, portadas } from "../../datos/imagenes";
import Icono from "../comunes/Iconos";
import Revelar from "../comunes/Revelar";

export default function VideoFiesta() {
  const video = useRef(null);
  const [sonando, setSonando] = useState(true);
  const [silencio, setSilencio] = useState(true);

  const alternar = () => {
    const v = video.current;
    if (!v) return;
    if (v.paused) {
      v.play();
      setSonando(true);
    } else {
      v.pause();
      setSonando(false);
    }
  };

  return (
    <section className="video-fiesta contenedor">
      <Revelar efecto="zoom" className="video-marco marco-neon marco-multi">
        <video
          ref={video}
          src={videoFiesta}
          poster={portadas[1]}
          autoPlay
          muted={silencio}
          loop
          playsInline
          preload="metadata"
        />
        <div className="video-capa">
          <p className="mini-titulo">
            <span>Mira cómo se vive</span>
          </p>
          <h2 className="titulo-brillo">Así se baila una hora loca EMAR26</h2>
        </div>
        <div className="video-controles">
          <button
            type="button"
            onClick={alternar}
            aria-label={sonando ? "Pausar video" : "Reproducir video"}
          >
            <Icono nombre={sonando ? "pausa" : "play"} tam={20} />
          </button>
          <button
            type="button"
            className={silencio ? "" : "activo"}
            onClick={() => setSilencio((s) => !s)}
            aria-label={silencio ? "Activar sonido" : "Silenciar"}
          >
            {silencio ? "🔇" : "🔊"}
          </button>
        </div>
      </Revelar>
    </section>
  );
}
