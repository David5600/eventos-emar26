import { img } from "./imagenes";

export const categoriasGaleria = [
  "Todos",
  "Decoración",
  "Shows",
  "Luces",
  "Mesas",
  "Música",
  "Fotografía",
];

const f = (n) => img(`galeria-${String(n).padStart(2, "0")}.jpg`);

// vertical: true -> la foto es alta (tarjeta alta en el mosaico)
export const fotos = [
  {
    id: 1,
    src: f(1),
    titulo: "Cumpleaños con los invitados",
    categoria: "Decoración",
  },
  { id: 2, src: f(2), titulo: "Show temático granja", categoria: "Shows" },
  {
    id: 3,
    src: f(12),
    titulo: "Decoración de cumpleaños",
    categoria: "Decoración",
  },
  { id: 4, src: f(3), titulo: "Baby shower", categoria: "Decoración" },
  {
    id: 5,
    src: f(4),
    titulo: "Quinceañera con globos",
    categoria: "Decoración",
  },
  {
    id: 6,
    src: f(16),
    titulo: "Show con payaso",
    categoria: "Shows",
    vertical: true,
  },
  {
    id: 7,
    src: img("servicio-decoracion.jpg"),
    titulo: "Circo de colores",
    categoria: "Decoración",
  },
  { id: 8, src: f(22), titulo: "DJ en vivo", categoria: "Música" },
  {
    id: 9,
    src: f(5),
    titulo: "Salón bajo las estrellas",
    categoria: "Luces",
    vertical: true,
  },
  { id: 10, src: f(17), titulo: "Bola de disco", categoria: "Luces" },
  {
    id: 11,
    src: f(6),
    titulo: "Aniversario número 50",
    categoria: "Decoración",
  },
  { id: 12, src: f(18), titulo: "Mesa de postres", categoria: "Mesas" },
  { id: 13, src: f(20), titulo: "Tabla de bocaditos", categoria: "Mesas" },
  { id: 14, src: f(15), titulo: "Primer añito", categoria: "Decoración" },
  { id: 15, src: f(19), titulo: "Letras gigantes", categoria: "Decoración" },
  { id: 16, src: f(21), titulo: "DJ en una van", categoria: "Música" },
  { id: 17, src: f(13), titulo: "DJ en la fiesta", categoria: "Música" },
  {
    id: 18,
    src: f(14),
    titulo: "Decoración con carrito",
    categoria: "Decoración",
    vertical: true,
  },
  {
    id: 19,
    src: f(23),
    titulo: "Decoración al aire libre",
    categoria: "Decoración",
  },
  {
    id: 20,
    src: f(7),
    titulo: "Torta de princesa",
    categoria: "Mesas",
    vertical: true,
  },
  {
    id: 21,
    src: f(8),
    titulo: "Cumpleaños con globos",
    categoria: "Decoración",
    vertical: true,
  },
  {
    id: 22,
    src: f(9),
    titulo: "Arco de globos",
    categoria: "Decoración",
    vertical: true,
  },
  {
    id: 23,
    src: f(10),
    titulo: "Decoración azul y dorada",
    categoria: "Decoración",
    vertical: true,
  },
  { id: 24, src: f(11), titulo: "Fiesta con confeti", categoria: "Música" },
  {
    id: 25,
    src: img("equipo-animacion.jpg"),
    titulo: "Show y animación",
    categoria: "Shows",
  },
  {
    id: 26,
    src: img("equipo-produccion.jpg"),
    titulo: "Producción en vivo",
    categoria: "Luces",
  },
  {
    id: 27,
    src: img("historia-1.jpg"),
    titulo: "Show de Mario y sus amigos",
    categoria: "Shows",
  },
  {
    id: 28,
    src: img("historia-2.jpg"),
    titulo: "Patrulla de héroes",
    categoria: "Shows",
  },
  {
    id: 29,
    src: img("historia-3.jpg"),
    titulo: "Fiesta con Plim Plim",
    categoria: "Shows",
  },
  {
    id: 30,
    src: img("servicio-foto-video.jpg"),
    titulo: "Fotografía y video",
    categoria: "Fotografía",
  },
  {
    id: 31,
    src: img("servicio-luces.jpg"),
    titulo: "Luces y láser",
    categoria: "Luces",
  },
  {
    id: 32,
    src: img("servicio-hora-loca.jpg"),
    titulo: "Hora loca",
    categoria: "Shows",
  },
];

// Fotos que aparecen en el carrusel 3D (y en la vista previa del Inicio).
export const idsDestacados = [11, 5, 2, 7, 22, 6, 28, 3];
export const destacadas = idsDestacados.map((id) =>
  fotos.find((f) => f.id === id),
);

export const colorDeCategoria = {
  Decoración: "rosa",
  Shows: "amarillo",
  Luces: "celeste",
  Mesas: "verde",
  Música: "morado",
  Fotografía: "celeste",
};
