// Datos de la empresa: se cambian aquí y se actualizan en todo el sitio.
export const empresa = {
  nombre: "Eventos EMAR26",
  eslogan: "Creamos momentos inolvidables",
  fundacion: { dia: 12, mes: "marzo", anio: 2010 },
  whatsapp: "51922798605",
  telefonos: ["922 798 605", "992 366 596"],
  correo: "eventosEMAR26@hotmail.com",
  ubicacion: "Lima, Perú",
  mapa: "https://maps.app.goo.gl/wgiP2RqKpZ4nudAG8",
  redes: {
    facebook: {
      texto: "eventos EMAR26",
      enlace: "https://www.facebook.com/eventosEMAR26",
    },
    instagram: {
      texto: "eventos EMAR26",
      enlace: "https://www.instagram.com/eventosEMAR26",
    },
    tiktok: {
      texto: "@eventos EMAR26",
      enlace: "https://www.tiktok.com/@festa_producciones",
    },
  },
};

export const enlaceWhatsapp = (mensaje = "") =>
  `https://wa.me/${empresa.whatsapp}${mensaje ? `?text=${encodeURIComponent(mensaje)}` : ""}`;

export const aniosDeTrayectoria = () =>
  new Date().getFullYear() - empresa.fundacion.anio;

export const menu = [
  { ruta: "/", texto: "Inicio" },
  { ruta: "/nosotros", texto: "Nosotros" },
  { ruta: "/servicios", texto: "Servicios" },
  { ruta: "/galeria", texto: "Galería" },
  { ruta: "/contacto", texto: "Contacto" },
];
