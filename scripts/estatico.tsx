import { cp, mkdir } from "node:fs/promises";
import { renderToString } from "react-dom/server";
import { App } from "../src/App";
import { secciones, rutaSeccion } from "../src/content/sitio";

const dist = new URL("../dist/", import.meta.url);
const plantilla = (await Bun.file(new URL("index.html", dist)).text())
  .replace(/(href|src)="\.\//g, '$1="/');
for (const { id, nombre } of secciones) {
  const ruta = rutaSeccion(id);
  const directorio = new URL("." + ruta, dist);
  await mkdir(directorio, { recursive: true });
  const titulo = id === "inicio" ? "AXIORD | Aplicativos web a medida en Cañete" : nombre + " | AXIORD";
  const html = plantilla.replace(/<title>.*?<\/title>/, "<title>" + titulo + "</title>")
    .replace(/(property="og:title" content=")[^"]*/, "$1" + titulo)
    .replace('<div id="root"></div>', () => `<div id="root">${renderToString(<App ruta={ruta} />)}</div>`);
  await Bun.write(new URL("index.html", directorio), html);
}
await cp(new URL("../public/", import.meta.url), dist, { recursive: true });
