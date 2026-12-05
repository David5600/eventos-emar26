// Lluvia de confeti en pantalla completa para celebrar acciones (cotizar, enviar, ingresar).
const colores = [
  "#ff2bd6",
  "#00f0ff",
  "#39ff14",
  "#ffe600",
  "#a855ff",
  "#ff8a00",
];

export function lanzarConfeti(cantidad = 140) {
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
  const lienzo = document.createElement("canvas");
  lienzo.className = "lienzo-confeti";
  lienzo.width = window.innerWidth;
  lienzo.height = window.innerHeight;
  document.body.appendChild(lienzo);
  const c = lienzo.getContext("2d");

  const piezas = Array.from({ length: cantidad }, () => ({
    x: lienzo.width / 2 + (Math.random() - 0.5) * 200,
    y: lienzo.height * 0.6,
    vx: (Math.random() - 0.5) * 16,
    vy: -Math.random() * 17 - 5,
    g: 0.35 + Math.random() * 0.2,
    w: 6 + Math.random() * 7,
    h: 4 + Math.random() * 6,
    r: Math.random() * 6,
    vr: (Math.random() - 0.5) * 0.4,
    color: colores[Math.floor(Math.random() * colores.length)],
  }));

  let cuadros = 0;
  const animar = () => {
    c.clearRect(0, 0, lienzo.width, lienzo.height);
    piezas.forEach((p) => {
      p.vy += p.g;
      p.vx *= 0.99;
      p.x += p.vx;
      p.y += p.vy;
      p.r += p.vr;
      c.save();
      c.translate(p.x, p.y);
      c.rotate(p.r);
      c.fillStyle = p.color;
      c.globalAlpha = Math.max(0, 1 - cuadros / 130);
      c.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      c.restore();
    });
    cuadros++;
    if (cuadros < 130) requestAnimationFrame(animar);
    else lienzo.remove();
  };
  animar();
}
