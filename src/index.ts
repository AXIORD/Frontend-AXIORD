import { resolve } from "node:path";
import pagina from "./index.html";

const recursos = ["/portada.webp", "/equipo.webp", "/arquitectura.webp", "/origen.webp", "/proceso.webp", "/favicon.svg", "/robots.txt"];
const rutas = Object.fromEntries(recursos.map((ruta) => [
  ruta,
  () => new Response(Bun.file(resolve(import.meta.dir, "../public", ruta.slice(1)))),
]));

const servidor = Bun.serve({
  routes: { ...rutas, "/": pagina, "/nosotros/": pagina, "/proyectos/": pagina, "/equipo/": pagina },
  development: process.env.NODE_ENV !== "production" && { hmr: true },
  fetch: () => new Response("Página no encontrada", { status: 404 }),
});
console.log(`AXIORD disponible en ${servidor.url}`);
