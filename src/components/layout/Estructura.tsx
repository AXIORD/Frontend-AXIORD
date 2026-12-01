import { Marca } from "../brand/Marca";
import { contacto, rutaSeccion, secciones } from "../../content/sitio";

export function Encabezado({ activa }: { activa: string }) {
  return <header className="encabezado envoltura">
    <Marca />
    <nav aria-label="Navegación principal">
      {secciones.map(({ id, nombre }) => <a key={id} href={rutaSeccion(id)} aria-current={activa === id ? "page" : undefined}>{nombre}</a>)}
    </nav>
  </header>;
}

export function Pie() {
  return <footer className="pie"><div className="envoltura pie-interior">
    <Marca /><span>Cañete, Perú</span>
    {contacto.general && <a href={`mailto:${contacto.general}`}>{contacto.general}</a>}
    <a href="/">Volver al inicio</a>
  </div></footer>;
}
