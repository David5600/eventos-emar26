import { createContext, useCallback, useContext, useState } from "react";

// Avisos flotantes (toasts): "Gracias por tu comentario", "Sesión iniciada", etc.
const ContextoAvisos = createContext({ avisar: () => {} });
export const useAvisos = () => useContext(ContextoAvisos);

export function ProveedorAvisos({ children }) {
  const [avisos, setAvisos] = useState([]);

  const avisar = useCallback((texto, tipo = "ok") => {
    const id = Date.now() + Math.random();
    setAvisos((a) => [...a, { id, texto, tipo }]);
    setTimeout(() => setAvisos((a) => a.filter((x) => x.id !== id)), 4200);
  }, []);

  return (
    <ContextoAvisos.Provider value={{ avisar }}>
      {children}
      <div className="avisos" aria-live="polite">
        {avisos.map((a) => (
          <div key={a.id} className={`aviso aviso-${a.tipo}`}>
            <span className="aviso-icono">
              {a.tipo === "ok" ? "✓" : a.tipo === "error" ? "!" : "i"}
            </span>
            {a.texto}
          </div>
        ))}
      </div>
    </ContextoAvisos.Provider>
  );
}
