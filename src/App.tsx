import { Encabezado, Pie } from "./components/layout/Estructura";
import { Movimiento } from "./components/brand/Movimiento";
import { Inicio } from "./sections/inicio/Inicio";
import { Nosotros } from "./sections/nosotros/Nosotros";
import { Proyectos } from "./sections/proyectos/Proyectos";
import { Equipo } from "./sections/equipo/Equipo";

const paginas = { inicio: Inicio, nosotros: Nosotros, proyectos: Proyectos, equipo: Equipo };

export function App({ ruta }: { ruta: string }) {
  const id = ruta.split("/")[1] || "inicio";
  const Pagina = paginas[id as keyof typeof paginas] ?? Inicio;
  return <div className={id === "inicio" ? "portada" : "interior"}>
    <a href="#contenido" className="saltar">Saltar al contenido</a>
    <Encabezado activa={id} />
    <main id="contenido" tabIndex={-1}><Pagina /></main>
    <Pie />
    <Movimiento />
  </div>;
}
