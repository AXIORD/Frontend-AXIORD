import { useState } from "react";
import { ArrowRight } from "lucide-react";
import type { Servicio } from "@/data/axiord";

interface ServiciosShowcaseProps {
  servicios: Servicio[];
}

export function ServiciosShowcase({ servicios }: ServiciosShowcaseProps) {
  const [activo, setActivo] = useState(0);
  const actual = servicios[activo] ?? servicios[0];

  return (
    <div className="max-w-[82rem] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
      <div className="lg:col-span-6 space-y-8">
        <div className="space-y-4">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-grafito">
            Especialidad
          </p>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl leading-[1.02] text-tinta">
            Qué construimos en AXIORD
          </h2>
        </div>

        <div className="divide-y divide-borde border-y border-borde">
          {servicios.map((s, idx) => {
            const isActive = idx === activo;
            return (
              <a
                key={s.id}
                href={`/servicios/#${s.id}`}
                onMouseEnter={() => setActivo(idx)}
                onFocus={() => setActivo(idx)}
                className="group py-5 flex items-start justify-between gap-6 transition-colors"
              >
                <div className="space-y-1.5 min-w-0">
                  <div className="flex items-baseline gap-4">
                    <span
                      className={`font-mono text-xs font-semibold transition-colors ${
                        isActive ? "text-tinta" : "text-grafito/55"
                      }`}
                    >
                      {s.numero}
                    </span>
                    <h3
                      className={`font-display font-extrabold text-xl sm:text-2xl transition-all duration-300 ${
                        isActive
                          ? "text-tinta translate-x-1"
                          : "text-tinta/65 group-hover:text-tinta"
                      }`}
                    >
                      {s.titulo}
                    </h3>
                  </div>
                  <p
                    className={`pl-8 text-sm leading-relaxed transition-colors duration-300 ${
                      isActive ? "text-grafito" : "text-grafito/65"
                    }`}
                  >
                    {s.idealPara}
                  </p>
                </div>

                <ArrowRight
                  className={`w-4 h-4 mt-2 shrink-0 transition-all duration-300 ${
                    isActive
                      ? "text-tinta translate-x-0 opacity-100"
                      : "text-grafito/40 -translate-x-1 opacity-60 group-hover:opacity-100 group-hover:translate-x-0"
                  }`}
                />
              </a>
            );
          })}
        </div>

        <div>
          <a
            href="/servicios/"
            data-magnetic
            className="inline-flex items-center gap-2.5 px-7 h-11 rounded-full bg-tinta text-blanco text-sm font-bold hover:bg-azul transition-colors"
          >
            Ver servicios completos →
          </a>
        </div>
      </div>

      <div className="lg:col-span-6">
        <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-papel" data-reveal-img>
          <img
            src="/media/producto-sistema.webp"
            alt={`Plataforma web AXIORD — ${actual.titulo}`}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-700 ease-out hover:scale-[1.02]"
          />
        </div>
      </div>
    </div>
  );
}
