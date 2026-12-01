import { contacto, fundadores } from "../../content/sitio";

export function Equipo() {
  return <section id="equipo" className="bloque equipo" aria-labelledby="titulo-equipo">
    <div className="envoltura">
      <p className="etiqueta seccion-linea">Equipo</p>
      <div className="equipo-reticula">
        <div className="equipo-descripcion" data-reveal>
          <h1 id="titulo-equipo">Seis <em>fundadores.</em></h1>
          <p className="introduccion">Somos analistas de sistemas de Cañete, Perú. En AXIORD reunimos el análisis y el desarrollo de aplicativos web en un mismo equipo.</p>
          {contacto.general && <a className="correo" href={`mailto:${contacto.general}`}>{contacto.general}</a>}
        </div>
        <figure className="foto-equipo" data-escena data-reveal><img data-parallax="48" src="/equipo.webp" alt="" width="1200" height="800" decoding="async" /></figure>
      </div>
      {fundadores.length > 0 && <div className="fundadores">{fundadores.map(({ nombre, rol, correo }) => <article key={nombre}><h3>{nombre}</h3><p>{rol}</p>{correo && <a href={`mailto:${correo}`}>{correo}</a>}</article>)}</div>}
    </div>
  </section>;
}
