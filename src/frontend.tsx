import { createRoot, hydrateRoot } from "react-dom/client";
import { App } from "./App";
import "./styles/global.css";

const contenedor = document.getElementById("root");

if (contenedor?.childElementCount) {
  hydrateRoot(contenedor, <App ruta={location.pathname} />);
} else if (contenedor) {
  createRoot(contenedor).render(<App ruta={location.pathname} />);
}
