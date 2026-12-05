// ÚNICA carpeta de imágenes del sitio: /public/imagenes
// Todas las páginas usan estas mismas fotos (nada repetido).
export const img = (nombre) => `/imagenes/${nombre}`;

export const logo = img("logo.png");
export const videoFiesta = img("video-fiesta.mp4");

export const portadas = [
  "portada-1.jpg",
  "portada-2.jpg",
  "portada-3.jpg",
  "portada-4.jpg",
].map(img);
export const fotosContacto = [
  "contacto-1.jpg",
  "contacto-2.jpg",
  "contacto-3.jpg",
  "contacto-4.jpg",
].map(img);
export const fotosEspecialistas = [
  "especialista-1.jpg",
  "especialista-2.jpg",
  "especialista-3.jpg",
].map(img);
export const fotosHistoria = [
  "historia-1.jpg",
  "historia-2.jpg",
  "historia-3.jpg",
].map(img);
export const fotosNosotros = [
  "especialista-3.jpg",
  "equipo-coordinacion.jpg",
  "portada-3.jpg",
].map(img);
export const fotosInicio = ["inicio-1.jpg", "inicio-2.jpg", "inicio-3.jpg"].map(
  img,
);
export const volante = img("volante.jpg");

// Cada página empieza el carrusel del banner en una foto distinta, con las mismas imágenes.
export const portadasDesde = (n) => [
  ...portadas.slice(n),
  ...portadas.slice(0, n),
];
