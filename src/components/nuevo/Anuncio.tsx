// Franja de anuncio sobre la cabecera: Madrid se viene. El mensaje corre en
// bucle (dos copias de la pista para que el giro no tenga salto); con
// movimiento reducido queda quieto y centrado.
import "./anuncio.css";

const VECES = 4;

function Mensaje() {
  return (
    <span className="anu__msj">
      <span className="anu__pulso" aria-hidden="true" />
      <em className="anu__ciudad">Madrid,</em>
      <span>estamos preparando algo grande para ti</span>
      <span className="anu__estrella" aria-hidden="true">
        ✦
      </span>
    </span>
  );
}

export function Anuncio() {
  return (
    <div className="anu" role="note" aria-label="Madrid, estamos preparando algo grande para ti">
      <div className="anu__pista" aria-hidden="true">
        {[0, 1].map((copia) => (
          <div className="anu__tramo" key={copia}>
            {Array.from({ length: VECES }).map((_, k) => (
              <Mensaje key={k} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
