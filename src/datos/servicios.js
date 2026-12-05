import { img } from "./imagenes";

// Cada servicio se usa en: Servicios, Inicio (marquesina), Cotizar y Opiniones.
export const categoriasServicios = [
  "Todos",
  "Decoración",
  "Shows",
  "Sonido y luces",
  "Recuerdos",
];

export const servicios = [
  {
    id: "decoraciones",
    titulo: "Decoraciones temáticas",
    categoria: "Decoración",
    color: "amarillo",
    icono: "🎈",
    imagen: img("servicio-decoracion.jpg"),
    texto:
      "Ambientamos tu evento con detalles únicos y personalizados para cada ocasión.",
    incluye: [
      "Arcos y paredes de globos",
      "Letras y números gigantes",
      "Personajes y temas a elección",
      "Montaje y desmontaje",
    ],
  },
  {
    id: "shows",
    titulo: "Shows temáticos",
    categoria: "Shows",
    color: "rosa",
    icono: "🎭",
    imagen: img("servicio-shows.jpg"),
    texto:
      "Diversión garantizada con personajes, juegos, música y mucha alegría.",
    incluye: [
      "Personajes de moda",
      "Juegos y premios",
      "Música y coreografías",
      "Animadores capacitados",
    ],
  },
  {
    id: "hora-loca",
    titulo: "Hora loca",
    categoria: "Shows",
    color: "verde",
    icono: "🎉",
    imagen: img("servicio-hora-loca.jpg"),
    texto:
      "Animación, concursos y accesorios para hacer de tu fiesta un momento inolvidable.",
    incluye: [
      "Accesorios y antifaces",
      "Luces y cañón de confeti",
      "Concursos y baile",
      "Animador y DJ",
    ],
  },
  {
    id: "luces",
    titulo: "Alquiler de luces",
    categoria: "Sonido y luces",
    color: "celeste",
    icono: "💡",
    imagen: img("servicio-luces.jpg"),
    texto:
      "Iluminación profesional para que tu evento destaque y luzca espectacular.",
    incluye: [
      "Luces robóticas y láser",
      "Bola de espejos",
      "Efectos de humo",
      "Técnico en el evento",
    ],
  },
  {
    id: "mesas",
    titulo: "Mesas temáticas",
    categoria: "Decoración",
    color: "morado",
    icono: "🧁",
    imagen: img("servicio-mesas.jpg"),
    texto:
      "Dulces, bocaditos y decoración especial que enamora a tus invitados.",
    incluye: [
      "Mesa de dulces",
      "Bocaditos y tortas personalizadas",
      "Cartas pintadas",
      "Mantelería y vajilla temática",
    ],
  },
  {
    id: "sonido",
    titulo: "Sonido profesional",
    categoria: "Sonido y luces",
    color: "verde",
    icono: "🔊",
    imagen: img("servicio-sonido.jpg"),
    texto:
      "Equipos de sonido, parlantes y micrófonos de calidad para que tu evento tenga el mejor ambiente.",
    incluye: [
      "Parlantes de alta potencia",
      "Micrófonos inalámbricos",
      "Consola y técnico",
      "Para interiores y exteriores",
    ],
  },
  {
    id: "animacion",
    titulo: "Animación infantil",
    categoria: "Shows",
    color: "celeste",
    icono: "🤹",
    imagen: img("servicio-animacion.jpg"),
    texto:
      "Juegos, dinámicas y entretenimiento para que los más pequeños disfruten una fiesta llena de alegría.",
    incluye: [
      "Juegos y dinámicas",
      "Pintacaritas y globoflexia",
      "Payasos y personajes",
      "Shows de 1 a 3 horas",
    ],
  },
  {
    id: "dj",
    titulo: "DJ y música en vivo",
    categoria: "Sonido y luces",
    color: "morado",
    icono: "🎧",
    imagen: img("servicio-dj.jpg"),
    texto:
      "Ponemos el ritmo a tu celebración con mezclas, animación y la mejor selección musical.",
    incluye: [
      "DJ profesional",
      "Orquestas y música en vivo",
      "Playlist a tu gusto",
      "Animación con micrófono",
    ],
  },
  {
    id: "foto-video",
    titulo: "Fotografía y video",
    categoria: "Recuerdos",
    color: "rosa",
    icono: "📸",
    imagen: img("servicio-foto-video.jpg"),
    texto:
      "Capturamos los mejores momentos de tu evento con recuerdos únicos para cada ocasión especial.",
    incluye: [
      "Filmaciones Full HD",
      "Fotografía del evento",
      "Video resumen",
      "Entrega digital",
    ],
  },
  {
    id: "pinateria",
    titulo: "Piñatería y sorpresas",
    categoria: "Recuerdos",
    color: "amarillo",
    icono: "🪅",
    imagen: img("servicio-pinateria.jpg"),
    texto:
      "Piñatas, detalles y sorpresas pensadas para darle un toque divertido e inolvidable a tu celebración.",
    incluye: [
      "Piñatas temáticas",
      "Bolsitas sorpresa",
      "Recuerdos para invitados",
      "Detalles personalizados",
    ],
  },
];

export const beneficios = [
  {
    titulo: "Experiencia y profesionalismo",
    texto: "Años creando momentos mágicos con total garantía.",
    color: "amarillo",
  },
  {
    titulo: "Show y animación de calidad",
    texto: "Artistas capacitados para entretener a grandes y chicos.",
    color: "rosa",
  },
  {
    titulo: "Decoraciones únicas",
    texto: "Diseños personalizados adaptados a tus ideas.",
    color: "verde",
  },
  {
    titulo: "Puntualidad y compromiso",
    texto: "Llegamos a tiempo para que disfrutes sin preocupaciones.",
    color: "celeste",
  },
  {
    titulo: "Atención personalizada",
    texto: "Te acompañamos en todo el proceso de planificación.",
    color: "morado",
  },
  {
    titulo: "Precios competitivos",
    texto: "Paquetes asequibles que se ajustan a tu presupuesto.",
    color: "amarillo",
  },
  {
    titulo: "Equipos modernos",
    texto: "Tecnología de última generación en sonido e iluminación.",
    color: "rosa",
  },
  {
    titulo: "Cobertura total",
    texto: "Llegamos a cualquier punto de la ciudad para tu evento.",
    color: "verde",
  },
];

// Opiniones que ya existían en el sitio: se mantienen como punto de partida.
export const opinionesIniciales = [
  {
    id: "o1",
    nombre: "María Fernanda",
    rol: "Mamá de Mateo",
    estrellas: 5,
    servicio: "decoraciones",
    fecha: "2026-03-14",
    texto:
      "La mejor fiesta de cumpleaños que le hemos hecho a nuestro hijo. ¡Gracias EMAR26!",
  },
  {
    id: "o2",
    nombre: "Carlos Gutierrez",
    rol: "Papá de Sofía",
    estrellas: 5,
    servicio: "shows",
    fecha: "2026-04-02",
    texto:
      "Excelente show, los niños se divirtieron muchísimo. Totalmente recomendado.",
  },
  {
    id: "o3",
    nombre: "Lucía Cegarra",
    rol: "Evento familiar",
    estrellas: 5,
    servicio: "decoraciones",
    fecha: "2026-05-21",
    texto:
      "Decoración hermosa, puntuales y muy profesionales. Superó nuestras expectativas.",
  },
];
