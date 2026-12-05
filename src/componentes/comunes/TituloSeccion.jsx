import Revelar from "./Revelar";

export default function TituloSeccion({
  mini,
  titulo,
  texto,
  centrado = true,
}) {
  return (
    <Revelar className={`titulo-seccion ${centrado ? "centrado" : ""}`}>
      {mini && (
        <p className="mini-titulo">
          <span>{mini}</span>
        </p>
      )}
      <h2 className="titulo-brillo">{titulo}</h2>
      {texto && <p className="texto-seccion">{texto}</p>}
    </Revelar>
  );
}
