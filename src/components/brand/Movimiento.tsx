import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Isotipo } from "./Marca";

export function Movimiento() {
  const pantalla = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const intro = pantalla.current;
      const portada = document.querySelector(".inicio");
      const portadaVisible = portada && portada.getBoundingClientRect().bottom > 0 && !location.hash;
      if (intro && portadaVisible && !sessionStorage.getItem("axiord-intro")) {
        sessionStorage.setItem("axiord-intro", "1");
        gsap.timeline()
          .set(intro, { autoAlpha: 1 })
          .fromTo(intro.querySelectorAll(".capa"),
            { opacity: 0, y: 13 },
            { opacity: 1, y: 0, duration: 0.48, stagger: 0.08, ease: "power3.out" }, 0)
          .fromTo(".portada-texto", { opacity: 0, y: 17 },
            { opacity: 1, y: 0, duration: 0.8, stagger: 0.055, ease: "power3.out" }, 0.47)
          .to(intro, { autoAlpha: 0, duration: 0.48, ease: "sine.inOut" }, 0.49);
      }

      const contenido = document.querySelector(".interior main h1");
      if (contenido && !location.hash) {
        gsap.fromTo(contenido, { clipPath: "inset(-12% -4% 96% -4%)", y: 16 }, { clipPath: "inset(-12% -4% -20% -4%)", y: 0, duration: 0.8, ease: "power3.out", clearProps: "clipPath,transform" });
      }
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((elemento) => {
        if (elemento.getBoundingClientRect().top <= window.innerHeight) return;
        gsap.from(elemento, {
          opacity: 0.5, y: 22, duration: 0.85, ease: "power3.out",
          scrollTrigger: { trigger: elemento, start: "top 94%", once: true },
        });
      });
    });
    media.add({ amplio: "(min-width: 851px)", compacto: "(max-width: 850px)", animar: "(prefers-reduced-motion: no-preference)" }, ({ conditions }) => {
      if (!conditions?.animar) return;
      const amplitud = conditions.amplio ? 1 : 0.35;
      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((capa) => {
        const escena = capa.closest("[data-escena]");
        if (!escena) return;
        const recorrido = Number(capa.dataset.parallax) * amplitud;
        gsap.fromTo(capa, { y: -recorrido }, {
          y: recorrido,
          ease: "none",
          scrollTrigger: { trigger: escena, start: "top bottom", end: "bottom top", scrub: 0.45, invalidateOnRefresh: true },
        });
      });
    });
    return () => media.revert();
  });

  return <div className="pantalla-carga" ref={pantalla} aria-hidden="true"><Isotipo /></div>;
}
