import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { EtapaProceso } from "@/data/axiord";
import { MagneticButton } from "./MagneticButton";

interface ProcesoInteractivoProps {
  etapas: EtapaProceso[];
}

export function ProcesoInteractivo({ etapas }: ProcesoInteractivoProps) {
  const [activo, setActivo] = useState(0);
  const actual = etapas[activo] ?? etapas[0];

  const prev = () => setActivo((i) => (i - 1 + etapas.length) % etapas.length);
  const next = () => setActivo((i) => (i + 1) % etapas.length);

  return (
    <div className="max-w-[82rem] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
      <div className="lg:col-span-5 space-y-8">
        <div className="space-y-3">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-grafito">
            Metodología
          </p>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl leading-[1.02] text-tinta">
            Cómo trabajamos
          </h2>
        </div>

        <div className="space-y-1">
          {etapas.map((etapa, idx) => {
            const isActive = idx === activo;
            return (
              <button
                key={etapa.numero}
                type="button"
                onClick={() => setActivo(idx)}
                aria-pressed={isActive}
                className={`w-full text-left px-5 py-4 rounded-xl transition-all flex items-center justify-between gap-4 cursor-pointer ${
                  isActive
                    ? "bg-blanco text-tinta shadow-xs border border-borde"
                    : "text-grafito hover:text-tinta hover:bg-blanco/60 border border-transparent"
                }`}
              >
                <span className="flex items-baseline gap-4">
                  <span
                    className={`font-mono text-xs font-bold ${
                      isActive ? "text-tinta" : "text-grafito/60"
                    }`}
                  >
                    {etapa.numero}
                  </span>
                  <span className="font-display font-extrabold text-lg sm:text-xl">
                    {etapa.titulo}
                  </span>
                </span>
                <span
                  className={`h-2 w-2 rounded-full transition-colors ${
                    isActive ? "bg-azul" : "bg-borde"
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>

      <div className="lg:col-span-7">
        <div className="bg-blanco border border-borde rounded-2xl p-8 sm:p-12 min-h-[22rem] flex flex-col justify-between gap-10">
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <span className="font-display font-extrabold text-6xl sm:text-7xl leading-none text-tinta/12">
                {actual.numero}
              </span>
              <span className="font-mono text-xs font-semibold text-grafito">
                Etapa {activo + 1} de {etapas.length}
              </span>
            </div>

            <div className="space-y-3">
              <h3 className="font-display font-extrabold text-3xl sm:text-4xl text-tinta">
                {actual.titulo}
              </h3>
              <p className="text-base sm:text-lg text-grafito leading-relaxed max-w-[52ch]">
                {actual.texto}
              </p>
            </div>
          </div>

          <div className="pt-6 border-t border-borde flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-grafito">
                Entregable de etapa
              </p>
              <p className="text-sm font-bold text-tinta mt-0.5">
                {actual.salida}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={prev}
                aria-label="Etapa anterior"
                className="w-10 h-10 rounded-full border border-borde flex items-center justify-center text-tinta hover:border-tinta transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Siguiente etapa"
                className="w-10 h-10 rounded-full border border-borde flex items-center justify-center text-tinta hover:border-tinta transition-colors cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
              <MagneticButton
                href="/contacto/"
                className="ml-1 inline-flex items-center justify-center px-6 h-10 rounded-full bg-tinta text-blanco text-xs font-bold hover:bg-azul transition-colors"
              >
                Solicitar diagnóstico
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
