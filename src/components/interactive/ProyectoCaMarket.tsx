import { useState } from "react";
import { ExternalLink, Layers, Monitor, Smartphone } from "lucide-react";

const MODULOS = [
  {
    id: "catalogo",
    numero: "01",
    titulo: "Catálogo & Búsqueda",
    resumen: "Exhibición rápida por categorías (tecnología, gadgets, moda y hogar) con fichas claras y precios actualizados.",
    puntos: ["Categorías filtrables", "Fichas de producto", "Vista optimizada móvil"],
  },
  {
    id: "pedidos",
    numero: "02",
    titulo: "Carrito & Delivery Local",
    resumen: "Flujo de compra adaptado a entregas dentro de la provincia de Cañete, con cálculo y registro de pedido.",
    puntos: ["Resumen de compra", "Datos de envío en Cañete", "Seguimiento de orden"],
  },
  {
    id: "pagos",
    numero: "03",
    titulo: "Pagos con MercadoPago",
    resumen: "Integración directa con pasarela de pagos para confirmar transacciones de forma segura desde cualquier dispositivo.",
    puntos: ["Checkout integrado", "Validación de estado", "Confirmación automática"],
  },
] as const;

export function ProyectoCaMarket() {
  const [modo, setModo] = useState<"desktop" | "mobile" | "modulos">("desktop");
  const [moduloIdx, setModuloIdx] = useState(0);
  const moduloActual = MODULOS[moduloIdx] ?? MODULOS[0];

  return (
    <div className="space-y-6">
      {/* Barra de control superior */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="inline-flex items-center gap-1 p-1 rounded-full bg-papel border border-borde">
          <button
            type="button"
            onClick={() => setModo("desktop")}
            className={`inline-flex items-center gap-2 px-4 h-9 rounded-full text-xs font-bold transition-colors cursor-pointer ${
              modo === "desktop"
                ? "bg-tinta text-blanco"
                : "text-grafito hover:text-tinta"
            }`}
          >
            <Monitor className="w-3.5 h-3.5" />
            Vista Web
          </button>
          <button
            type="button"
            onClick={() => setModo("mobile")}
            className={`inline-flex items-center gap-2 px-4 h-9 rounded-full text-xs font-bold transition-colors cursor-pointer ${
              modo === "mobile"
                ? "bg-tinta text-blanco"
                : "text-grafito hover:text-tinta"
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            Vista Móvil
          </button>
          <button
            type="button"
            onClick={() => setModo("modulos")}
            className={`inline-flex items-center gap-2 px-4 h-9 rounded-full text-xs font-bold transition-colors cursor-pointer ${
              modo === "modulos"
                ? "bg-tinta text-blanco"
                : "text-grafito hover:text-tinta"
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            Arquitectura
          </button>
        </div>

        <a
          href="https://www.camarket.online/"
          target="_blank"
          rel="noopener noreferrer"
          data-magnetic
          className="inline-flex items-center gap-2 px-5 h-9 rounded-full border border-borde bg-blanco text-xs font-bold text-tinta hover:border-tinta transition-colors"
        >
          camarket.online
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Marco interactivo */}
      <div className="rounded-2xl bg-tinta border border-tinta overflow-hidden shadow-xl">
        {/* Barra de navegador minimalista */}
        <div className="px-5 py-3.5 border-b border-blanco/10 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-blanco/20"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-blanco/20"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-blanco/20"></span>
          </div>
          <div className="px-4 py-1 rounded-full bg-blanco/8 text-[11px] font-mono text-blanco/70 truncate max-w-xs sm:max-w-md">
            https://www.camarket.online/
          </div>
          <span className="text-[11px] font-mono text-blanco/45 hidden sm:inline">
            {modo === "mobile" ? "390px" : modo === "desktop" ? "100%" : "Módulos"}
          </span>
        </div>

        {/* Área de contenido */}
        {modo === "modulos" ? (
          <div className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-tinta text-blanco min-h-[540px]">
            <div className="lg:col-span-5 flex flex-col justify-between gap-6">
              <div className="space-y-2">
                {MODULOS.map((m, i) => {
                  const active = i === moduloIdx;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setModuloIdx(i)}
                      className={`w-full text-left px-5 py-4 rounded-xl transition-all flex items-center justify-between gap-4 cursor-pointer ${
                        active
                          ? "bg-blanco/12 text-blanco border border-blanco/25 translate-x-1"
                          : "text-blanco/55 hover:text-blanco hover:bg-blanco/5 border border-transparent"
                      }`}
                    >
                      <span className="flex items-baseline gap-3">
                        <span className="font-mono text-xs">{m.numero}</span>
                        <span className="font-display font-extrabold text-lg">{m.titulo}</span>
                      </span>
                      <span className={`w-2 h-2 rounded-full ${active ? "bg-blanco" : "bg-blanco/20"}`} />
                    </button>
                  );
                })}
              </div>

              {/* Flujo conectado */}
              <div className="p-4 rounded-xl bg-blanco/[0.03] border border-blanco/10 space-y-2">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-blanco/45">
                  Flujo del sistema
                </p>
                <div className="flex items-center gap-2 text-xs font-semibold text-blanco/80 flex-wrap">
                  <span className={moduloIdx === 0 ? "text-blanco underline underline-offset-4" : "text-blanco/50"}>
                    Catálogo
                  </span>
                  <span className="text-blanco/30">→</span>
                  <span className={moduloIdx === 1 ? "text-blanco underline underline-offset-4" : "text-blanco/50"}>
                    Pedido &amp; Cañete
                  </span>
                  <span className="text-blanco/30">→</span>
                  <span className={moduloIdx === 2 ? "text-blanco underline underline-offset-4" : "text-blanco/50"}>
                    MercadoPago
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-xl bg-blanco/[0.04] border border-blanco/10 p-7 sm:p-10 flex flex-col justify-between gap-8">
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-blanco/50">{moduloActual.numero} · MÓDULO</span>
                  <span className="font-mono text-xs text-blanco/40">camarket.online</span>
                </div>
                <h3 className="font-display font-extrabold text-2xl sm:text-4xl text-blanco">
                  {moduloActual.titulo}
                </h3>
                <p className="text-base text-blanco/75 leading-relaxed">
                  {moduloActual.resumen}
                </p>
              </div>

              <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-6 border-t border-blanco/10">
                {moduloActual.puntos.map((p) => (
                  <li key={p} className="text-xs font-semibold text-blanco/85 bg-blanco/5 rounded-lg px-3.5 py-3 border border-blanco/10">
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : (
          <div className="bg-[#090C11] flex flex-col items-center justify-center p-2 sm:p-6 min-h-[560px]">
            <div
              className={`bg-blanco overflow-hidden transition-all duration-500 ${
                modo === "mobile"
                  ? "w-[390px] max-w-full rounded-[2.2rem] border-[6px] border-[#1F2633] shadow-2xl h-[600px] flex flex-col"
                  : "w-full rounded-lg h-[560px]"
              }`}
            >
              {modo === "mobile" && (
                <div className="h-6 bg-[#1F2633] flex items-center justify-center shrink-0">
                  <span className="w-16 h-1.5 rounded-full bg-blanco/20"></span>
                </div>
              )}
              <iframe
                src="https://www.camarket.online/"
                title="Vista en vivo de CaMarket (camarket.online)"
                className="w-full flex-1 h-full border-0"
                loading="lazy"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
