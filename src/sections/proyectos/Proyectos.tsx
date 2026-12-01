import { etapas, proyectos } from "../../content/sitio";

export function Proyectos() {
  return <section id="proyectos" className="bloque proyectos" aria-labelledby="titulo-proyectos">
    <div className="envoltura">
      <p className="etiqueta seccion-linea">Proyectos</p>
      <div className="proyectos-cabecera" data-reveal>
        <h1 id="titulo-proyectos">Cómo <em>trabajamos.</em></h1>
        <p className="introduccion">Cada decisión técnica parte de entender qué debe cambiar y cómo sabremos que la solución funciona.</p>
      </div>
      <div className="proyectos-reticula" data-escena>
        <aside className="ejemplo-flujo" data-parallax="-36">
          <p className="etiqueta">Ejemplo de flujo</p><h2>Gestión de solicitudes</h2>
          <ol><li>Registrar una solicitud</li><li>Revisar los datos</li><li>Resolver el caso</li></ol>
          <a href="/#inicio">Probar el aplicativo de ejemplo</a>
        </aside>
        <ol className="etapas" aria-label="Metodología" data-reveal>
          {etapas.map(({ nombre, descripcion }, indice) => (
            <li key={nombre}>
              <details name="etapas-axiord" open={indice === 0}>
                <summary><span className="etapa-numero" aria-hidden="true">{String(indice + 1).padStart(2, "0")}</span>{nombre}</summary>
                <p>{descripcion}</p>
              </details>
            </li>
          ))}
        </ol>
      </div>
      {proyectos.length > 0 && <div className="casos"><h3>Casos publicados</h3>{proyectos.map(({ nombre, descripcion }) => <article key={nombre}><h4>{nombre}</h4><p>{descripcion}</p></article>)}</div>}
    </div>
  </section>;
}
