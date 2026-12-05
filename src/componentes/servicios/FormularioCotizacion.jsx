import { useState } from "react";
import { enlaceWhatsapp } from "../../datos/empresa";
import { servicios } from "../../datos/servicios";
import { useAvisos } from "../../contexto/ContextoAvisos";
import { useSesion } from "../../contexto/ContextoSesion";
import { fechaCorta } from "../../utilidades/almacen";
import { lanzarConfeti } from "../../utilidades/confeti";
import Boton from "../comunes/Boton";
import Campo from "../comunes/Campo";
import Icono from "../comunes/Iconos";
import ModalBase from "../comunes/ModalBase";

const tiposEvento = [
  "Cumpleaños infantil",
  "Baby shower",
  "Quinceañera",
  "Matrimonio",
  "Aniversario",
  "Evento corporativo",
  "Otro",
];
const hoy = () => new Date().toISOString().slice(0, 10);

export default function FormularioCotizacion({ servicio, alCerrar }) {
  const { usuario, guardarCotizacion, abrirPanel } = useSesion();
  const { avisar } = useAvisos();
  const [form, setForm] = useState({
    servicioId: servicio?.id,
    fecha: "",
    invitados: 30,
    tipo: tiposEvento[0],
    mensaje: "",
    extras: [],
  });
  const [error, setError] = useState("");
  const [enviada, setEnviada] = useState(null);

  if (!servicio) return null;
  const elegido = servicios.find((s) => s.id === form.servicioId) || servicio;
  const poner = (campo) => (e) =>
    setForm((f) => ({ ...f, [campo]: e.target.value }));
  const alternarExtra = (id) =>
    setForm((f) => ({
      ...f,
      extras: f.extras.includes(id)
        ? f.extras.filter((x) => x !== id)
        : [...f.extras, id],
    }));

  function enviar(e) {
    e.preventDefault();
    if (!form.fecha) return setError("Elige la fecha de tu evento.");
    if (form.fecha < hoy())
      return setError("La fecha no puede ser anterior a hoy.");
    if (Number(form.invitados) < 1)
      return setError("Indica cuántos invitados habrá.");
    setError("");
    const extras = form.extras
      .filter((id) => id !== elegido.id)
      .map((id) => servicios.find((s) => s.id === id)?.titulo);
    const c = guardarCotizacion({
      servicioId: elegido.id,
      titulo: elegido.titulo,
      fechaEvento: form.fecha,
      invitados: Number(form.invitados),
      tipoEvento: form.tipo,
      extras,
      mensaje: form.mensaje.trim(),
    });
    lanzarConfeti();
    avisar("¡Cotización enviada! Te responderemos muy pronto.");
    setEnviada(c);
  }

  const mensajeWhatsapp = (c) =>
    `Hola EMAR26 🎉, soy ${usuario?.usuario}. Quiero cotizar: ${c.titulo}.\n` +
    `Evento: ${c.tipoEvento} el ${fechaCorta(c.fechaEvento)} para ${c.invitados} invitados.` +
    (c.extras.length ? `\nTambién me interesa: ${c.extras.join(", ")}.` : "") +
    (c.mensaje ? `\nDetalle: ${c.mensaje}` : "");

  return (
    <ModalBase
      abierto={Boolean(servicio)}
      alCerrar={alCerrar}
      titulo="Cotizar servicio"
      ancho={680}
    >
      {enviada ? (
        <div className="cotizacion-ok">
          <div className="marca-ok">
            <Icono nombre="check" tam={44} />
          </div>
          <h3 className="titulo-brillo">¡Cotización enviada!</h3>
          <p>
            Recibimos tu solicitud de <strong>{enviada.titulo}</strong> para el{" "}
            {fechaCorta(enviada.fechaEvento)}. Para responderte más rápido,
            también puedes escribirnos por WhatsApp.
          </p>
          <div className="detalle-botones centrado">
            <Boton externo={enlaceWhatsapp(mensajeWhatsapp(enviada))}>
              Enviar por WhatsApp
            </Boton>
            <Boton
              variante="borde"
              onClick={() => {
                alCerrar();
                abrirPanel("perfil");
              }}
            >
              Ver mis cotizaciones
            </Boton>
          </div>
        </div>
      ) : (
        <form className="cotizacion" onSubmit={enviar} noValidate>
          <header>
            <span className="cotizacion-icono">{elegido.icono}</span>
            <div>
              <p className="mini-titulo">
                <span>Cotización</span>
              </p>
              <h3 className="titulo-brillo">{elegido.titulo}</h3>
            </div>
          </header>
          <p className="cotizacion-usuario">
            Cotizando como <strong>{usuario?.usuario}</strong> ·{" "}
            {usuario?.correo}
          </p>

          <div className="fila-campos">
            <Campo
              etiqueta="Servicio"
              value={form.servicioId}
              onChange={poner("servicioId")}
              opciones={servicios.map((s) => ({
                valor: s.id,
                texto: s.titulo,
              }))}
            />
            <Campo
              etiqueta="Tipo de evento"
              value={form.tipo}
              onChange={poner("tipo")}
              opciones={tiposEvento}
            />
          </div>
          <div className="fila-campos">
            <Campo
              etiqueta="Fecha del evento"
              type="date"
              min={hoy()}
              value={form.fecha}
              onChange={poner("fecha")}
              icono={<Icono nombre="calendario" tam={20} />}
            />
            <Campo
              etiqueta="Número de invitados"
              type="number"
              min="1"
              value={form.invitados}
              onChange={poner("invitados")}
              icono={<Icono nombre="personas" tam={20} />}
            />
          </div>

          <fieldset className="extras">
            <legend>¿Quieres sumar algo más? (opcional)</legend>
            <div>
              {servicios
                .filter((s) => s.id !== elegido.id)
                .map((s) => (
                  <button
                    type="button"
                    key={s.id}
                    className={`chip ${form.extras.includes(s.id) ? "activo" : ""}`}
                    onClick={() => alternarExtra(s.id)}
                  >
                    {s.icono} {s.titulo}
                  </button>
                ))}
            </div>
          </fieldset>

          <Campo
            etiqueta="Cuéntanos tu idea (tema, colores, lugar…)"
            area
            rows="3"
            value={form.mensaje}
            onChange={poner("mensaje")}
          />
          {error && (
            <p className="panel-error" role="alert">
              {error}
            </p>
          )}
          <Boton type="submit" className="boton-ancho">
            Enviar cotización
          </Boton>
        </form>
      )}
    </ModalBase>
  );
}
