import { useState } from "react";
import { Solicitudes } from "../../components/producto/Solicitudes";

export function VistaAdaptable() {
  const [movil, setMovil] = useState(false);
  return <div className="demostracion">
    <div className={'demo-ancho' + (movil ? ' compacta' : '')}><Solicitudes /></div>
    <div className="controles"><span>Vista adaptable</span>
      <div role="group" aria-label="Formato de la demostración">
        <button aria-pressed={!movil} onClick={() => setMovil(false)}>Escritorio</button>
        <button aria-pressed={movil} onClick={() => setMovil(true)}>Móvil</button>
      </div>
    </div>
  </div>;
}
