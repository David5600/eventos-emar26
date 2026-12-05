import { useEffect, useRef, useState } from "react";

// Devuelve [ref, visible]: visible pasa a true cuando el elemento entra en pantalla.
export function useAparecer(margen = "0px 0px -10% 0px") {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }
    const obs = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { rootMargin: margen, threshold: 0.08 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [margen]);

  return [ref, visible];
}
