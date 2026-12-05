// Iconos SVG propios (se pintan con el color del texto, así brillan con el neón).
const trazos = {
  facebook: (
    <path
      d="M14 9V7.6c0-.8.2-1.4 1.4-1.4H17V3h-2.6C11.7 3 10.5 4.6 10.5 7v2H8v3.2h2.5V21H14v-8.8h2.7L17 9h-3z"
      fill="currentColor"
      stroke="none"
    />
  ),
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5.5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none" />
    </>
  ),
  tiktok: (
    <path
      d="M16.2 3c.3 2.3 1.7 3.8 4 4v3.2c-1.5 0-2.9-.5-4-1.3v6.1c0 3.3-2.5 5.5-5.5 5.5s-5.2-2.2-5.2-5.2c0-3.2 2.7-5.7 6-5.3v3.3c-1.6-.5-2.8.6-2.8 2 0 1.2 1 2.2 2.2 2.2 1.4 0 2.1-1 2.1-2.4V3h3.2z"
      fill="currentColor"
      stroke="none"
    />
  ),
  whatsapp: (
    <>
      <path d="M3.2 20.8l1.5-4.5A8.8 8.8 0 1 1 8 19.5l-4.8 1.3z" />
      <path
        d="M9 8.6c0 3.4 2.4 6 5.9 6l1.2-1.5-2-1-.9.8c-1-.4-1.8-1.2-2.2-2.2l.8-.9-1-2L9 8.6z"
        fill="currentColor"
        stroke="none"
      />
    </>
  ),
  correo: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="M3.5 7.5l8.5 6 8.5-6" />
    </>
  ),
  ubicacion: (
    <>
      <path d="M12 21.5s7-6 7-11.5a7 7 0 0 0-14 0c0 5.5 7 11.5 7 11.5z" />
      <circle cx="12" cy="10" r="2.6" />
    </>
  ),
  estrella: (
    <path
      d="M12 2.5l2.9 6.1 6.6.9-4.8 4.6 1.2 6.6L12 17.5l-5.9 3.2 1.2-6.6L2.5 9.5l6.6-.9L12 2.5z"
      fill="currentColor"
      stroke="none"
    />
  ),
  corazon: (
    <path d="M12 20.5s-8.5-5.3-8.5-11A4.8 4.8 0 0 1 12 6.8a4.8 4.8 0 0 1 8.5 2.7c0 5.7-8.5 11-8.5 11z" />
  ),
  cerrar: <path d="M5 5l14 14M19 5L5 19" />,
  izquierda: <path d="M15 4l-8 8 8 8" />,
  derecha: <path d="M9 4l8 8-8 8" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  usuario: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c.8-4 4-6 8-6s7.2 2 8 6" />
    </>
  ),
  candado: (
    <>
      <rect x="4.5" y="10.5" width="15" height="10" rx="2.5" />
      <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" />
    </>
  ),
  ojo: (
    <>
      <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  ojoCerrado: (
    <>
      <path d="M3 3l18 18" />
      <path d="M10.6 5.1A9.8 9.8 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3.2 4M6.4 6.6C3.7 8.3 2 12 2 12s3.6 7 10 7a9.6 9.6 0 0 0 4-.9" />
    </>
  ),
  descargar: <path d="M12 3v12m0 0l-4.5-4.5M12 15l4.5-4.5M4 20h16" />,
  lupa: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="M16 16l5 5" />
    </>
  ),
  mas: <path d="M12 5v14M5 12h14" />,
  menos: <path d="M5 12h14" />,
  check: <path d="M4 12.5l5 5L20 6.5" />,
  calendario: (
    <>
      <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
    </>
  ),
  personas: (
    <>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 20c.7-3.5 3.2-5 6.5-5s5.8 1.5 6.5 5" />
      <path d="M16 4.8a3.5 3.5 0 0 1 0 6.4M18 15.3c2 .6 3.2 2.2 3.5 4.7" />
    </>
  ),
  copiar: (
    <>
      <rect x="8.5" y="8.5" width="12" height="12" rx="2.5" />
      <path d="M15.5 8.5V6A2.5 2.5 0 0 0 13 3.5H6A2.5 2.5 0 0 0 3.5 6v7A2.5 2.5 0 0 0 6 15.5h2.5" />
    </>
  ),
  enviar: <path d="M21 3L10 14M21 3l-7 18-4-7-7-4 18-7z" />,
  expandir: <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />,
  play: (
    <path d="M7 4.5v15l12.5-7.5L7 4.5z" fill="currentColor" stroke="none" />
  ),
  pausa: (
    <path
      d="M7 4.5h3.5v15H7zM13.5 4.5H17v15h-3.5z"
      fill="currentColor"
      stroke="none"
    />
  ),
  basura: <path d="M4 7h16M9 7V4h6v3M6.5 7l1 13h9l1-13M10 11v6M14 11v6" />,
  chispa: (
    <path
      d="M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8L12 2zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16z"
      fill="currentColor"
      stroke="none"
    />
  ),
  salir: (
    <path d="M9 4H5.5A1.5 1.5 0 0 0 4 5.5v13A1.5 1.5 0 0 0 5.5 20H9M15 8l4 4-4 4M19 12H9" />
  ),
  flechaArriba: <path d="M12 20V5M5.5 11.5L12 5l6.5 6.5" />,
  telefono: (
    <path d="M5 3.5h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 12.5l5 2v4c0 1-1 2-2 2C10.5 20.5 3.5 13.5 3.5 5.5c0-1 1-2 1.5-2z" />
  ),
};

export default function Icono({ nombre, tam = 22, className = "", ...resto }) {
  return (
    <svg
      className={`icono ${className}`.trim()}
      width={tam}
      height={tam}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...resto}
    >
      {trazos[nombre]}
    </svg>
  );
}
