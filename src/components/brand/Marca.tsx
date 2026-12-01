export function Isotipo() {
  return <svg className="isotipo" viewBox="0 0 48 40" fill="currentColor" aria-hidden="true">
    <path className="capa" d="M0 38 20 2h9L9 38Z"/>
    <path className="capa" d="m28 10 18 28H22l4-7h7l-9-14Z"/>
  </svg>;
}

export function Marca() {
  return <a className="marca" href="/" aria-label="AXIORD, inicio"><Isotipo /><span className="logotipo">axiord</span></a>;
}
