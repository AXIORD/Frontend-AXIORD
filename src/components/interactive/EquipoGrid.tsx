import { SpotlightCard } from "@/components/reactbits/SpotlightCard";
import type { Integrante } from "@/content/sitio";

interface EquipoGridProps {
  integrantes: Integrante[];
}

export function EquipoGrid({ integrantes }: EquipoGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
      {integrantes.map((persona) => (
        <SpotlightCard
          key={persona.id}
          spotlightColor="rgba(142, 182, 155, 0.25)"
          className="rounded-2xl border border-salvia/20 bg-bosque/85 text-menta p-6 sm:p-7 transition-transform duration-300 hover:-translate-y-1"
        >
          <div className="flex flex-col justify-between h-full gap-6">
            <div className="flex items-start justify-between gap-4">
              <div className="w-12 h-12 rounded-full border border-salvia/40 bg-vegetal flex items-center justify-center font-editorial italic text-xl text-menta">
                {persona.iniciales}
              </div>
              <span className="eyebrow text-salvia/80">
                N°{String(persona.id).padStart(2, "0")} / 06
              </span>
            </div>

            <div className="space-y-2">
              <p className="eyebrow text-salvia">{persona.rol}</p>
              <h3 className="font-editorial text-2xl sm:text-3xl text-menta leading-tight">
                {persona.nombre}
              </h3>
              <p className="text-sm text-menta/75 leading-relaxed pt-1">
                {persona.enfoque}
              </p>
            </div>

            <div className="pt-4 border-t border-salvia/15 flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] text-salvia/85 tracking-wide">
                {persona.especialidad}
              </span>
            </div>
          </div>
        </SpotlightCard>
      ))}
    </div>
  );
}
