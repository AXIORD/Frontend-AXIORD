import { useState } from "react";
import { Isotipo } from "../brand/Marca";

const estados = ["Pendiente", "En revisión", "Resuelta"] as const;
const ejemplos = [
  { id: "SOL-104", titulo: "Acceso al inventario", area: "Operaciones", paso: 0 },
  { id: "SOL-103", titulo: "Actualización de catálogo", area: "Comercial", paso: 1 },
  { id: "SOL-102", titulo: "Alta de proveedor", area: "Compras", paso: 0 },
];

export function Solicitudes() {
  const [solicitudes, actualizar] = useState(ejemplos);
  const [seleccion, seleccionar] = useState(ejemplos[0]!.id);
  const actual = solicitudes.find(item => item.id === seleccion)!;
  return <section className="aplicativo" aria-label="Demostración interactiva de un gestor de solicitudes">
    <div className="app-bar"><Isotipo /><b>Operaciones</b><span>Demo interactiva</span></div>
    <div className="app-body">
      <div className="app-heading"><h2>Solicitudes</h2><span>Bandeja de entrada</span></div>
      <div className="app-lista">{solicitudes.map(item => <button key={item.id} className="solicitud" aria-pressed={item.id === seleccion} onClick={() => seleccionar(item.id)}>
        <span><small>{item.id}</small><strong>{item.titulo}</strong></span>
        <span className={'estado estado-' + item.paso}>{estados[item.paso]}</span>
      </button>)}</div>
      <div className="app-detalle" aria-live="polite">
        <div><small>{actual.area} / {actual.id}</small><strong>{actual.titulo}</strong></div>
        <button onClick={() => actualizar(solicitudes.map(item => item.id === seleccion ? {...item, paso: (item.paso + 1) % estados.length} : item))}>
          {["Revisar", "Resolver", "Reabrir"][actual.paso]}
        </button>
      </div>
    </div>
  </section>;
}
