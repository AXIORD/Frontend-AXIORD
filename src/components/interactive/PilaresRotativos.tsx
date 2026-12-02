import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { Pilar } from "@/content/sitio";

gsap.registerPlugin(ScrollTrigger);

interface PilaresRotativosProps {
  pilares: Pilar[];
}

export function PilaresRotativos({ pilares }: PilaresRotativosProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [activo, setActivo] = useState(0);

  useGSAP(
    () => {
      const wrapper = wrapperRef.current;
      if (!wrapper) return;

      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        ScrollTrigger.create({
          trigger: wrapper,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          onUpdate: (self) => {
            const idx = Math.min(
              pilares.length - 1,
              Math.floor(self.progress * pilares.length)
            );
            setActivo((prev) => (prev !== idx ? idx : prev));
          },
        });
      });

      return () => mm.revert();
    },
    { scope: wrapperRef, dependencies: [pilares.length] }
  );

  const actual = pilares[activo] ?? pilares[0]!;

  return (
    <div
      ref={wrapperRef}
      className="relative lg:h-[260vh]"
      data-cta-label="Conocer cómo trabajamos"
      data-cta-href="/#proceso"
    >
      <div className="lg:sticky lg:top-0 lg:min-h-screen flex items-center py-20 lg:py-24 overflow-hidden">
        {/* Four architectural corner emblems (Sonder corner flash motif, reinterpreted for systems engineering) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 80 80"
          className="hidden lg:block pointer-events-none absolute top-24 left-8 w-16 h-16 text-verde/30 transition-transform duration-700"
          style={{ transform: `rotate(${activo * 45}deg)` }}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
        >
          <rect x="14" y="14" width="52" height="52" rx="4" />
          <path d="M40 4v72M4 40h72" />
          <circle cx="40" cy="40" r="10" />
        </svg>

        <svg
          aria-hidden="true"
          viewBox="0 0 80 80"
          className="hidden lg:block pointer-events-none absolute top-24 right-8 w-16 h-16 text-verde/30 transition-transform duration-700"
          style={{ transform: `rotate(${-activo * 45}deg)` }}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
        >
          <polygon points="40,8 72,40 40,72 8,40" />
          <circle cx="40" cy="40" r="16" />
          <circle cx="40" cy="40" r="3" fill="currentColor" />
        </svg>

        <svg
          aria-hidden="true"
          viewBox="0 0 80 80"
          className="hidden lg:block pointer-events-none absolute bottom-12 left-8 w-16 h-16 text-verde/30 transition-transform duration-700"
          style={{ transform: `rotate(${activo * 30}deg)` }}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
        >
          <circle cx="40" cy="40" r="30" strokeDasharray="4 4" />
          <path d="M22 40h36M40 22v36" />
        </svg>

        <svg
          aria-hidden="true"
          viewBox="0 0 80 80"
          className="hidden lg:block pointer-events-none absolute bottom-12 right-8 w-16 h-16 text-verde/30 transition-transform duration-700"
          style={{ transform: `rotate(${-activo * 30}deg)` }}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
        >
          <path d="M12 60 40 14 68 60Z" />
          <path d="M26 60 40 36 54 60" />
        </svg>

        <div className="w-full max-w-[92rem] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Left column: Fixed label */}
            <div className="lg:col-span-3 space-y-4">
              <p className="eyebrow text-verde">SOBRE QUÉ CONSTRUIMOS</p>
              <div className="h-px w-16 bg-verde/35" />
              <p className="text-sm text-vegetal/80 max-w-[24ch] leading-relaxed">
                Cinco principios que guían cada análisis y cada línea de código en AXIORD.
              </p>
              <p className="eyebrow text-verde/70">
                {String(activo + 1).padStart(2, "0")} / {String(pilares.length).padStart(2, "0")}
              </p>
            </div>

            {/* Center column: Vertical rotary serif wheel */}
            <div
              className="lg:col-span-5 flex flex-col items-start lg:items-center gap-1 sm:gap-2"
              role="tablist"
              aria-label="Pilares de AXIORD"
            >
              {pilares.map((pilar, idx) => {
                const isSelected = idx === activo;
                const distance = Math.abs(idx - activo);
                return (
                  <button
                    key={pilar.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActivo(idx)}
                    className={`font-editorial text-left lg:text-center leading-[0.98] tracking-[-0.03em] transition-all duration-500 cursor-pointer py-1 ${
                      isSelected
                        ? "text-profundo text-5xl sm:text-6xl lg:text-7xl italic scale-100 opacity-100"
                        : distance === 1
                          ? "text-verde/45 text-4xl sm:text-5xl lg:text-6xl hover:text-verde/75 opacity-75"
                          : "text-verde/25 text-3xl sm:text-4xl lg:text-5xl hover:text-verde/60 opacity-50"
                    }`}
                  >
                    {pilar.titulo}
                  </button>
                );
              })}
            </div>

            {/* Right column: Dynamic editorial caption */}
            <div
              className="lg:col-span-4 lg:pl-6 border-t lg:border-t-0 lg:border-l border-verde/25 pt-6 lg:pt-0"
              role="tabpanel"
              aria-live="polite"
            >
              <p className="eyebrow text-verde mb-3">{actual.etiqueta}</p>
              <h3 className="text-base sm:text-lg font-bold uppercase tracking-[0.06em] text-profundo leading-snug mb-4">
                {actual.descripcion}
              </h3>
              <p className="text-vegetal/85 text-base leading-relaxed max-w-[34ch]">
                {actual.detalle}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
