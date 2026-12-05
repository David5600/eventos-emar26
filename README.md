# EMAR26 | Eventos y Servicios

Sitio web de **EMAR26**, desarrollado para presentar los servicios de organización de eventos, información de la empresa, galería de imágenes y medios de contacto.

El proyecto reúne en una sola aplicación las cinco secciones que originalmente estaban separadas: Inicio, Nosotros, Servicios, Galería y Contacto.

## Tecnologías

- React 19
- Vite
- JavaScript
- CSS
- pnpm

## Características

- Navegación entre las diferentes secciones del sitio.
- Presentación de la empresa y sus servicios.
- Galería de imágenes con categorías.
- Formulario y medios de contacto.
- Panel de sesión con opciones de ingreso y registro.
- Recuperación demostrativa de contraseña mediante una clave temporal.
- Cotizaciones de servicios mediante WhatsApp.
- Sistema de opiniones con calificaciones de 1 a 5 estrellas.

## Instalación y ejecución

**Requisitos:** Node.js y pnpm instalados.

Clona el repositorio y entra a la carpeta del proyecto.

Instala las dependencias:

```bash
pnpm install
```

Inicia el servidor de desarrollo:

```bash
pnpm dev
```

Vite abrirá el proyecto en el navegador, normalmente en `http://localhost:5173`.

### Otros comandos

```bash
pnpm build
```

Genera la versión de producción en la carpeta `dist/`.

```bash
pnpm preview
```

Permite probar localmente la versión compilada.

## Estructura del proyecto

```text
public/
└── imagenes/          Imágenes utilizadas en el sitio

src/
├── App.jsx            Estructura principal de la aplicación
├── datos/             Información de empresa, servicios y galería
├── contexto/          Estado compartido de sesión y opiniones
├── ganchos/           Lógica reutilizable
├── utilidades/        Enrutamiento y funciones auxiliares
├── componentes/
│   ├── comunes/       Elementos compartidos
│   ├── sesion/        Panel de sesión
│   ├── inicio/
│   ├── nosotros/
│   ├── servicios/
│   ├── galeria/
│   └── contacto/
├── paginas/           Páginas principales
└── estilos/           Estilos globales y por página
```

## Personalización

Algunos archivos principales para realizar modificaciones:

| Elemento                           | Archivo                  |
| ---------------------------------- | ------------------------ |
| Teléfonos, correo y redes sociales | `src/datos/empresa.js`   |
| Servicios                          | `src/datos/servicios.js` |
| Galería y categorías               | `src/datos/galeria.js`   |
| Colores y estilos globales         | `src/estilos/base.css`   |
| Páginas                            | `src/paginas/`           |

Las nuevas imágenes deben colocarse en `public/imagenes/` y registrarse en los archivos de datos correspondientes.

## Consideraciones técnicas

Este proyecto funciona como una **demostración frontend**, sin servidor ni base de datos.

- Las cuentas, sesiones, cotizaciones y opiniones utilizan almacenamiento local del navegador (`localStorage`).
- La recuperación de contraseña es demostrativa y muestra una clave temporal en pantalla.
- Las contraseñas utilizan hash SHA-256 en esta implementación local.

Estas funcionalidades no constituyen un sistema de autenticación seguro para producción. Para un uso real se necesitaría un backend y almacenamiento seguro.

## Autoría

Proyecto académico desarrollado como sitio web para **EMAR26**.
