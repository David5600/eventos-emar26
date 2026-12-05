import Marquesina from "../comunes/Marquesina";

const valores = [
  "Calidad",
  "Creatividad",
  "Compromiso",
  "Atención personalizada",
  "Responsabilidad",
  "Alegría",
  "Innovación",
  "Excelencia",
];

export default function Valores() {
  return (
    <section className="cinta cinta-valores">
      <Marquesina velocidad={30} inversa>
        {valores.map((v, i) => (
          <span
            key={v}
            className={`cinta-item color-${["amarillo", "rosa", "verde", "celeste", "morado"][i % 5]}`}
          >
            ✦ {v}
          </span>
        ))}
      </Marquesina>
    </section>
  );
}
