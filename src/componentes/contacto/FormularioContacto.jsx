import { useState } from "react";
import { enlaceWhatsapp } from "../../datos/empresa";
import { fotosContacto } from "../../datos/imagenes";
import { useAvisos } from "../../contexto/ContextoAvisos";
import { useSesion } from "../../contexto/ContextoSesion";
import { guardar, leer } from "../../utilidades/almacen";
import { lanzarConfeti } from "../../utilidades/confeti";
import Boton from "../comunes/Boton";
import Campo from "../comunes/Campo";
import CarruselImagenes from "../comunes/CarruselImagenes";
import Icono from "../comunes/Iconos";
import Revelar from "../comunes/Revelar";

const tipos = [
  "Cumpleaños infantil",
  "Baby shower",
  "Quinceañera",
  "Matrimonio",
  "Aniversario",
  "Evento corporativo",
  "Otro",
];

export default function FormularioContacto() {
  const { usuario } = useSesion();
  const { avisar } = useAvisos();
  const [datos, setDatos] = useState({
    nombre: "",
    correo: "",
    telefono: "",
    tipo: tipos[0],
    mensaje: "",
  });
  const [errores, setErrores] = useState({});
  const [enviado, setEnviado] = useState(null);

  // Si ya inició sesión, se rellenan solos el nombre y el correo.
  const valor = (campo) =>
    datos[campo] ||
    (campo === "nombre"
      ? usuario?.usuario
      : campo === "correo"
        ? usuario?.correo
        : "") ||
    "";
  const poner = (campo) => (e) =>
    setDatos((d) => ({ ...d, [campo]: e.target.value }));

  function enviar(e) {
    e.preventDefault();
    const f = {
      nombre: valor("nombre").trim(),
      correo: valor("correo").trim(),
      telefono: datos.telefono.trim(),
      mensaje: datos.mensaje.trim(),
    };
    const er = {};
    if (f.nombre.length < 3) er.nombre = "Escribe tu nombre completo.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.correo))
      er.correo = "Escribe un correo válido.";
    if (f.telefono && f.telefono.replace(/\D/g, "").length < 7)
      er.telefono = "Revisa tu teléfono.";
    if (f.mensaje.length < 10)
      er.mensaje = "Cuéntanos un poco más (mínimo 10 letras).";
    setErrores(er);
    if (Object.keys(er).length) return;

    const mensaje = { ...f, tipo: datos.tipo, fecha: new Date().toISOString() };
    guardar("mensajes", [mensaje, ...leer("mensajes", [])]);
    lanzarConfeti(160);
    avisar("¡Gracias por contactarnos! EMAR26 recibió tu mensaje.");
    setEnviado(mensaje);
  }

  const textoWhatsapp = (m) =>
    `Hola EMAR26 🎉, soy ${m.nombre}. Quiero información para: ${m.tipo}.\n${m.mensaje}`;

  return (
    <section className="contacto contenedor" id="formulario">
      <Revelar efecto="izquierda" className="contacto-foto">
        <CarruselImagenes
          imagenes={fotosContacto}
          alt="Contacto"
          color="verde"
          ms={2600}
        />
        <div className="contacto-sello">
          <Icono nombre="chispa" tam={18} /> Respondemos rápido
        </div>
      </Revelar>

      <Revelar efecto="derecha" className="formulario marco-neon marco-multi">
        {enviado ? (
          <div className="cotizacion-ok">
            <div className="marca-ok">
              <Icono nombre="check" tam={44} />
            </div>
            <h3 className="titulo-brillo">¡Mensaje enviado!</h3>
            <p>
              Gracias, <strong>{enviado.nombre}</strong>. EMAR26 recibió tu
              mensaje y te contactaremos pronto. ¿Quieres adelantar la
              conversación?
            </p>
            <div className="detalle-botones centrado">
              <Boton externo={enlaceWhatsapp(textoWhatsapp(enviado))}>
                Escribir por WhatsApp
              </Boton>
              <Boton
                variante="borde"
                onClick={() => {
                  setEnviado(null);
                  setDatos({
                    nombre: "",
                    correo: "",
                    telefono: "",
                    tipo: tipos[0],
                    mensaje: "",
                  });
                }}
              >
                Enviar otro mensaje
              </Boton>
            </div>
          </div>
        ) : (
          <form onSubmit={enviar} noValidate>
            <p className="mini-titulo">
              <span>Escríbenos</span>
            </p>
            <h2 className="titulo-brillo">Formulario de contacto</h2>
            <p className="formulario-texto">
              Completa el siguiente formulario si deseas que te contactemos.
            </p>
            <Campo
              etiqueta="Nombres y apellidos"
              icono={<Icono nombre="usuario" tam={20} />}
              value={valor("nombre")}
              onChange={poner("nombre")}
              error={errores.nombre}
              autoComplete="name"
            />
            <div className="fila-campos">
              <Campo
                etiqueta="Correo electrónico"
                icono={<Icono nombre="correo" tam={20} />}
                type="email"
                value={valor("correo")}
                onChange={poner("correo")}
                error={errores.correo}
                autoComplete="email"
              />
              <Campo
                etiqueta="Teléfono"
                icono={<Icono nombre="telefono" tam={20} />}
                type="tel"
                value={datos.telefono}
                onChange={poner("telefono")}
                error={errores.telefono}
                autoComplete="tel"
              />
            </div>
            <Campo
              etiqueta="Tipo de evento"
              value={datos.tipo}
              onChange={poner("tipo")}
              opciones={tipos}
            />
            <Campo
              etiqueta="Mensaje"
              area
              rows="4"
              value={datos.mensaje}
              onChange={poner("mensaje")}
              error={errores.mensaje}
            />
            <Boton type="submit" className="boton-ancho">
              Enviar formulario
            </Boton>
          </form>
        )}
      </Revelar>
    </section>
  );
}
