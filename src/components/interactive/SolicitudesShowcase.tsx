import { useState } from "react";
import { Monitor, Smartphone, ArrowRight, CheckCircle2, Clock, Search } from "lucide-react";

const ESTADOS = [
  { nombre: "Pendiente", accion: "Pasar a revisión", badge: "bg-salvia/30 text-profundo border-verde/25" },
  { nombre: "En revisión", accion: "Marcar resuelta", badge: "bg-verde/15 text-profundo border-verde/40" },
  { nombre: "Resuelta", accion: "Reabrir caso", badge: "bg-profundo text-menta border-profundo" },
] as const;

interface SolicitudItem {
  id: string;
  titulo: string;
  area: string;
  responsable: string;
  paso: number;
}

const INICIALES: SolicitudItem[] = [
  {
    id: "SOL-104",
    titulo: "Control de acceso a inventario central",
    area: "Operaciones",
    responsable: "Sede Cañete",
    paso: 0,
  },
  {
    id: "SOL-103",
    titulo: "Actualización de catálogo y tarifas",
    area: "Comercial",
    responsable: "Gestión de ventas",
    paso: 1,
  },
  {
    id: "SOL-102",
    titulo: "Alta y validación de proveedor",
    area: "Compras",
    responsable: "Logística",
    paso: 2,
  },
  {
    id: "SOL-101",
    titulo: "Reporte mensual de trazabilidad",
    area: "Administración",
    responsable: "Gerencia",
    paso: 0,
  },
];

export function SolicitudesShowcase() {
  const [solicitudes, setSolicitudes] = useState<SolicitudItem[]>(INICIALES);
  const [seleccionId, setSeleccionId] = useState<string>(INICIALES[0]!.id);
  const [modoMovil, setModoMovil] = useState(false);

  const actual = solicitudes.find((s) => s.id === seleccionId) ?? solicitudes[0]!;
  const estadoActual = ESTADOS[actual.paso] ?? ESTADOS[0];
  const resueltas = solicitudes.filter((s) => s.paso === 2).length;

  const avanzarEstado = () => {
    setSolicitudes((prev) =>
      prev.map((item) =>
        item.id === actual.id
          ? { ...item, paso: (item.paso + 1) % ESTADOS.length }
          : item
      )
    );
  };

  return (
    <div className="space-y-6">
      {/* Top Bar Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="eyebrow text-salvia">DEMO EN VIVO · GESTOR DE SOLICITUDES</span>
          <span className="hidden sm:inline-block eyebrow text-menta/60">
            ({resueltas}/{solicitudes.length} RESUELTAS)
          </span>
        </div>

        <div
          role="group"
          aria-label="Cambiar tamaño de vista previa"
          className="inline-flex items-center p-1 rounded-full bg-profundo/70 border border-salvia/25"
        >
          <button
            type="button"
            aria-pressed={!modoMovil}
            onClick={() => setModoMovil(false)}
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full eyebrow transition-colors cursor-pointer ${
              !modoMovil ? "bg-menta text-profundo" : "text-salvia hover:text-menta"
            }`}
          >
            <Monitor className="w-3.5 h-3.5" strokeWidth={1.6} />
            <span>Escritorio</span>
          </button>
          <button
            type="button"
            aria-pressed={modoMovil}
            onClick={() => setModoMovil(true)}
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full eyebrow transition-colors cursor-pointer ${
              modoMovil ? "bg-menta text-profundo" : "text-salvia hover:text-menta"
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" strokeWidth={1.6} />
            <span>Móvil</span>
          </button>
        </div>
      </div>

      {/* Stage */}
      <div className="rounded-2xl bg-profundo/75 border border-salvia/20 p-4 sm:p-7 lg:p-10 bg-blueprint-dark">
        <div
          className={`mx-auto transition-[max-width] duration-500 ease-out ${
            modoMovil ? "max-w-[330px]" : "max-w-full"
          }`}
        >
          <section
            className="solicitudes-container rounded-xl bg-menta text-profundo border border-salvia/50 shadow-[0_24px_60px_rgba(5,31,32,0.55)] overflow-hidden"
            aria-label="Demostración interactiva de aplicativo web AXIORD"
          >
            {/* App Top Bar */}
            <div className="flex items-center justify-between gap-3 px-4 sm:px-5 py-3.5 border-b border-verde/15 bg-menta">
              <div className="flex items-center gap-2.5">
                <span className="flex gap-1.5" aria-hidden="true">
                  <span className="w-2.5 h-2.5 rounded-full bg-verde/30" />
                  <span className="w-2.5 h-2.5 rounded-full bg-verde/30" />
                  <span className="w-2.5 h-2.5 rounded-full bg-verde/30" />
                </span>
                <span className="eyebrow text-profundo ml-1">AXIORD · OPERACIONES</span>
              </div>
              <span className="solicitudes-hide-compact eyebrow text-verde/80">
                SISTEMA INTERNO
              </span>
            </div>

            {/* App Body */}
            <div className="p-4 sm:p-6 space-y-5">
              <div className="flex items-end justify-between gap-3">
                <div>
                  <p className="eyebrow text-verde mb-1">BANDEJA ACTIVA</p>
                  <h3 className="font-editorial text-2xl sm:text-3xl leading-none text-profundo">
                    Solicitudes
                  </h3>
                </div>
                <div className="solicitudes-hide-compact inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-verde/20 text-xs text-vegetal">
                  <Search className="w-3.5 h-3.5 text-verde" strokeWidth={1.6} />
                  <span>{solicitudes.length} registros</span>
                </div>
              </div>

              {/* Request List */}
              <div className="space-y-2">
                {solicitudes.map((item) => {
                  const isSelected = item.id === actual.id;
                  const st = ESTADOS[item.paso] ?? ESTADOS[0];
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setSeleccionId(item.id)}
                      className={`solicitudes-row w-full text-left flex items-center justify-between gap-3 px-3.5 py-3 rounded-lg border transition-all cursor-pointer ${
                        isSelected
                          ? "bg-profundo/[0.06] border-verde text-profundo shadow-xs"
                          : "bg-transparent border-verde/15 text-vegetal hover:border-verde/45"
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 mb-0.5">
                          <span className="font-mono text-[11px] font-medium text-verde">
                            {item.id}
                          </span>
                          <span className="solicitudes-hide-compact text-[11px] text-verde/70">
                            · {item.area}
                          </span>
                        </div>
                        <p className="font-medium text-sm text-profundo truncate">
                          {item.titulo}
                        </p>
                      </div>

                      <span
                        className={`shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[11px] font-medium ${st.badge}`}
                      >
                        {item.paso === 2 ? (
                          <CheckCircle2 className="w-3 h-3" strokeWidth={1.8} />
                        ) : (
                          <Clock className="w-3 h-3" strokeWidth={1.8} />
                        )}
                        {st.nombre}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Selected Detail & Action */}
              <div
                aria-live="polite"
                className="pt-4 border-t border-verde/20 flex flex-wrap items-center justify-between gap-4"
              >
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-verde">
                    {actual.area} · {actual.responsable} · {actual.id}
                  </p>
                  <p className="font-semibold text-sm sm:text-base text-profundo mt-0.5">
                    {actual.titulo}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={avanzarEstado}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-profundo text-menta text-xs font-semibold tracking-wide uppercase hover:bg-verde transition-colors cursor-pointer"
                >
                  <span>{estadoActual.accion}</span>
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.8} />
                </button>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
