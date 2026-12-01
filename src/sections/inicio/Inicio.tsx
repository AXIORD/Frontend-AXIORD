import { Solicitudes } from "../../components/producto/Solicitudes";

export function Inicio() {
  return <><section id="inicio" className="inicio" aria-labelledby="titulo-inicio">
    <div className="envoltura inicio-interior">
      <div className="producto-portada">
        <div className="presentacion portada-texto">
          <p className="etiqueta">Desarrollo de software · Perú</p>
          <h1 id="titulo-inicio">Aplicativos web<br /><em>a medida.</em></h1>
          <p className="resumen">Convertimos los procesos de tu empresa en herramientas que tu equipo puede usar desde el navegador.</p>
          <a className="accion" href="/nosotros/#servicios">Conocer los servicios</a>
        </div>
        <div className="escena-producto portada-texto" data-escena>
          <div className="plano-producto" aria-hidden="true" data-parallax="-52" />
          <div className="producto-muestra" data-parallax="38"><Solicitudes /></div>
        </div>
      </div>
      <div className="inicio-base"><span>AXIORD</span><span>Cañete, Perú</span></div>
    </div>
  </section>
  <nav className="indice-estudio" aria-label="Explorar AXIORD"><div className="envoltura">
    <a href="/nosotros/" data-reveal><span>Nosotros</span><strong>Análisis y desarrollo</strong></a>
    <a href="/proyectos/" data-reveal><span>Proyectos</span><strong>Cómo trabajamos</strong></a>
    <a href="/equipo/" data-reveal><span>Equipo</span><strong>Conoce a los fundadores</strong></a>
  </div></nav></>;
}
