import { createContext, useContext, useEffect, useState } from "react";
import { opinionesIniciales } from "../datos/servicios";
import { guardar, leer, nuevoId } from "../utilidades/almacen";

// Opiniones de los clientes (estrellas de 1 a 5 + comentario). Compartidas por Inicio y Servicios.
const ContextoOpiniones = createContext(null);
export const useOpiniones = () => useContext(ContextoOpiniones);

export function ProveedorOpiniones({ children }) {
  const [propias, setPropias] = useState(() => leer("opiniones", []));
  useEffect(() => guardar("opiniones", propias), [propias]);

  const todas = [...propias, ...opinionesIniciales].sort(
    (a, b) => b.fecha.localeCompare(a.fecha) || (a.id < b.id ? 1 : -1),
  );

  const promedio = todas.length
    ? todas.reduce((s, o) => s + o.estrellas, 0) / todas.length
    : 0;
  const conteo = [5, 4, 3, 2, 1].map((n) => ({
    n,
    total: todas.filter((o) => o.estrellas === n).length,
  }));

  function agregar({ usuario, estrellas, texto, servicio }) {
    const nueva = {
      id: nuevoId(),
      usuarioId: usuario.id,
      nombre: usuario.usuario,
      rol: "Cliente EMAR26",
      estrellas,
      texto: texto.trim(),
      servicio,
      fecha: new Date().toISOString().slice(0, 10),
    };
    setPropias((p) => [nueva, ...p]);
  }
  const borrar = (id) => setPropias((p) => p.filter((o) => o.id !== id));

  return (
    <ContextoOpiniones.Provider
      value={{ opiniones: todas, promedio, conteo, agregar, borrar }}
    >
      {children}
    </ContextoOpiniones.Provider>
  );
}
