import { servicios } from "../../content/sitio";

import { VistaAdaptable } from "./VistaAdaptable";

export function Nosotros() {
  return <section id="nosotros" className="bloque claro" aria-labelledby="titulo-nosotros">
    <div className="envoltura">
      <p className="etiqueta seccion-linea">Nosotros</p>
      <div className="nosotros-reticula" data-escena>
        <div className="nosotros-historia" data-reveal>
          <h1 id="titulo-nosotros">Axioma<br /><em>y orden.</em></h1>
          <p className="introduccion">Seis analistas de sistemas fundamos AXIORD en Cañete, Perú. El nombre reúne dos ideas que orientan nuestro trabajo: comprender lo esencial y darle estructura.</p>
        </div>
        <div className="origen-texto" data-parallax="38"><h2>Qué construimos</h2><p>Aplicativos internos para registrar solicitudes, organizar datos y dar seguimiento al trabajo entre áreas.</p></div>
      </div>
      <div className="lista-servicios" id="servicios">
        <div className="servicio-intro"><p className="etiqueta">Servicios</p><h2>Del proceso<br />al aplicativo.</h2><VistaAdaptable /></div>
        <div className="servicios-reticula">
          {servicios.map(({ nombre, descripcion }) => <article key={nombre} data-reveal><h3>{nombre}</h3><p>{descripcion}</p></article>)}
        </div>
      </div>
    </div>
  </section>;
}
