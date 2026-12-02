import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

let activeLenis: Lenis | null = null;
let rafCallback: ((time: number) => void) | null = null;
let clockInterval: number | null = null;
let mm: gsap.MatchMedia | null = null;
let introPlayedInSession = false;

function teardown() {
  if (rafCallback) {
    gsap.ticker.remove(rafCallback);
    rafCallback = null;
  }
  if (activeLenis) {
    activeLenis.destroy();
    activeLenis = null;
  }
  if (mm) {
    mm.revert();
    mm = null;
  }
  ScrollTrigger.getAll().forEach((st) => st.kill());
  if (clockInterval !== null) {
    window.clearInterval(clockInterval);
    clockInterval = null;
  }
}

function initClock() {
  const clockEl = document.getElementById("axiord-clock");
  const statusEl = document.getElementById("axiord-status-text");
  const dotEl = document.getElementById("axiord-status-dot");
  if (!clockEl) return;

  const update = () => {
    try {
      const now = new Date();
      const timeStr = new Intl.DateTimeFormat("es-PE", {
        timeZone: "America/Lima",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(now);

      const hourNum = Number(
        new Intl.DateTimeFormat("en-US", {
          timeZone: "America/Lima",
          hour: "2-digit",
          hour12: false,
        }).format(now)
      );

      clockEl.textContent = `CAÑETE ${timeStr}`;

      if (statusEl && dotEl) {
        const isOpen = hourNum >= 9 && hourNum < 18;
        statusEl.textContent = isOpen ? "EN LÍNEA · 09–18" : "LUN–VIE · 09–18";
        dotEl.classList.toggle("bg-salvia", isOpen);
        dotEl.classList.toggle("bg-menta/50", !isOpen);
      }
    } catch {
      clockEl.textContent = "PERÚ (UTC-5)";
    }
  };

  update();
  clockInterval = window.setInterval(update, 30_000);
}

function initHeaderAndMenu() {
  const header = document.getElementById("axiord-header");
  const toggle = document.getElementById("mobile-menu-toggle");
  const panel = document.getElementById("mobile-menu-panel");

  if (toggle && panel) {
    const closeMenu = () => {
      panel.hidden = true;
      toggle.setAttribute("aria-expanded", "false");
    };

    toggle.onclick = () => {
      const next = panel.hidden;
      panel.hidden = !next;
      toggle.setAttribute("aria-expanded", String(next));
    };

    panel.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });
  }

  if (!header) return;
  let lastY = window.scrollY;
  const onScroll = () => {
    const currentY = window.scrollY;
    if (panel && !panel.hidden) {
      header.dataset.hidden = "false";
      return;
    }
    if (currentY > 120 && currentY > lastY + 8) {
      header.dataset.hidden = "true";
    } else if (currentY < lastY - 6 || currentY <= 80) {
      header.dataset.hidden = "false";
    }
    lastY = currentY;
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  return () => window.removeEventListener("scroll", onScroll);
}

function initPreloader(reducedMotion: boolean) {
  const preloader = document.getElementById("axiord-preloader");
  if (!preloader || reducedMotion) return;

  const isHome = window.location.pathname === "/" || window.location.pathname === "";
  if (!isHome || window.location.hash || introPlayedInSession) return;
  introPlayedInSession = true;

  const leftPanel = preloader.querySelector<HTMLElement>("[data-shutter-left]");
  const rightPanel = preloader.querySelector<HTMLElement>("[data-shutter-right]");
  const axi = preloader.querySelector<HTMLElement>("[data-shutter-axi]");
  const ord = preloader.querySelector<HTMLElement>("[data-shutter-ord]");
  const axis = preloader.querySelector<HTMLElement>("[data-shutter-axis]");
  const meta = preloader.querySelector<HTMLElement>("[data-shutter-meta]");
  const countEl = preloader.querySelector<HTMLElement>("[data-shutter-count]");
  const hero = document.getElementById("inicio");

  const counter = { val: 0 };
  const tl = gsap.timeline();

  tl.set(preloader, { autoAlpha: 1, pointerEvents: "auto" });
  if (leftPanel && rightPanel) {
    tl.set([leftPanel, rightPanel], { xPercent: 0 });
  }
  if (hero) {
    tl.set(hero, { scale: 1.045, transformOrigin: "center center" });
  }

  // 1. Central architectural axis line draws cleanly top -> bottom
  if (axis) {
    tl.to(axis, { scaleY: 1, duration: 0.72, ease: "expo.inOut" }, 0.08);
  }

  // 2. AXI emerges from the axis toward left; ORD emerges from the axis toward right
  if (axi) {
    tl.fromTo(
      axi,
      { xPercent: 115, opacity: 0 },
      { xPercent: 0, opacity: 1, duration: 0.85, ease: "expo.out" },
      0.42
    );
  }
  if (ord) {
    tl.fromTo(
      ord,
      { xPercent: -115, opacity: 0 },
      { xPercent: 0, opacity: 1, duration: 0.85, ease: "expo.out" },
      0.42
    );
  }

  // 3. Quiet coordinates + smooth 00 -> 100 counter
  if (meta) {
    tl.to(meta, { opacity: 1, duration: 0.5, ease: "power2.out" }, 0.45);
  }
  if (countEl) {
    tl.to(countEl, { opacity: 1, duration: 0.35 }, 0.35).to(
      counter,
      {
        val: 100,
        duration: 1.45,
        ease: "power2.inOut",
        onUpdate: () => {
          countEl.textContent = String(Math.round(counter.val)).padStart(2, "0");
        },
      },
      0.3
    );
  }

  // 4. Axis fades cleanly, then both heavy architectural doors part left & right while Hero settles
  if (axis) {
    tl.to(axis, { opacity: 0, duration: 0.25, ease: "power2.in" }, 1.9);
  }
  if (leftPanel) {
    tl.to(leftPanel, { xPercent: -101, duration: 1.05, ease: "expo.inOut" }, 1.98);
  }
  if (rightPanel) {
    tl.to(rightPanel, { xPercent: 101, duration: 1.05, ease: "expo.inOut" }, 1.98);
  }
  if (hero) {
    tl.to(
      hero,
      { scale: 1, duration: 1.15, ease: "expo.out", clearProps: "transform" },
      2.02
    );
  }

  tl.set(preloader, { autoAlpha: 0, pointerEvents: "none" }, 3.05);
}

function initContextualCTA() {
  const ctaLink = document.getElementById("floating-cta") as HTMLAnchorElement | null;
  const ctaLabel = document.getElementById("floating-cta-label");
  if (!ctaLink || !ctaLabel) return;

  const defaultLabel = ctaLink.dataset.defaultLabel || "Conversemos";
  const defaultHref = ctaLink.dataset.defaultHref || "/#contacto";

  const sections = gsap.utils.toArray<HTMLElement>("[data-cta-label]");
  sections.forEach((sec) => {
    ScrollTrigger.create({
      trigger: sec,
      start: "top 60%",
      end: "bottom 40%",
      onEnter: () => {
        ctaLabel.textContent = sec.dataset.ctaLabel || defaultLabel;
        ctaLink.href = sec.dataset.ctaHref || defaultHref;
      },
      onEnterBack: () => {
        ctaLabel.textContent = sec.dataset.ctaLabel || defaultLabel;
        ctaLink.href = sec.dataset.ctaHref || defaultHref;
      },
    });
  });

  // Show floating CTA only after scrolling past hero, and hide before footer
  const hero = document.getElementById("inicio");
  const footer = document.querySelector("footer");
  const showCta = () =>
    gsap.to(ctaLink, { autoAlpha: 1, y: 0, pointerEvents: "auto", duration: 0.3 });
  const hideCta = () =>
    gsap.to(ctaLink, { autoAlpha: 0, y: 16, pointerEvents: "none", duration: 0.25 });

  if (hero) {
    ScrollTrigger.create({
      trigger: hero,
      start: "bottom 75%",
      onEnter: showCta,
      onLeaveBack: hideCta,
    });
  } else {
    showCta();
  }

  if (footer) {
    ScrollTrigger.create({
      trigger: footer,
      start: "top 88%",
      onEnter: hideCta,
      onLeaveBack: showCta,
    });
  }
}

export function initAxiordMotion() {
  teardown();
  initClock();
  const cleanupHeader = initHeaderAndMenu();

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  initPreloader(reducedMotion);

  if (!reducedMotion) {
    activeLenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    activeLenis.on("scroll", ScrollTrigger.update);
    rafCallback = (time: number) => {
      activeLenis?.raf(time * 1000);
    };
    gsap.ticker.add(rafCallback);
    gsap.ticker.lagSmoothing(0);
  }

  initContextualCTA();

  mm = gsap.matchMedia();

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    // 1. Word-by-word scroll-scrubbed manifesto reveal (Sonder Our Ethos style)
    const manifesto = document.querySelector<HTMLElement>("[data-manifesto-reveal]");
    if (manifesto) {
      const words = manifesto.querySelectorAll<HTMLElement>("[data-word]");
      if (words.length > 0) {
        gsap.fromTo(
          words,
          { opacity: 0.22 },
          {
            opacity: 1,
            stagger: 0.08,
            ease: "none",
            scrollTrigger: {
              trigger: manifesto,
              start: "top 80%",
              end: "bottom 42%",
              scrub: 0.6,
            },
          }
        );
      }
    }

    // 2. Inset container subtle border-radius/scale breathing on entry
    gsap.utils.toArray<HTMLElement>("[data-inset-stage]").forEach((stage) => {
      gsap.fromTo(
        stage,
        { scale: 0.96, borderRadius: "2.5rem" },
        {
          scale: 1,
          borderRadius: "1.75rem",
          ease: "none",
          scrollTrigger: {
            trigger: stage,
            start: "top 95%",
            end: "top 35%",
            scrub: 0.5,
          },
        }
      );
    });

    // 3. Editorial scroll reveals
    gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return;
      gsap.fromTo(
        el,
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        }
      );
    });

    // 4. Stacking cards scale & dim on scroll (Sonder Artists style)
    const stackCards = gsap.utils.toArray<HTMLElement>("[data-stack-card]");
    stackCards.forEach((card, index) => {
      const next = stackCards[index + 1];
      if (!next) return;
      gsap.to(card, {
        scale: 0.93,
        opacity: 0.55,
        ease: "none",
        scrollTrigger: {
          trigger: next,
          start: "top 85%",
          end: "top 18%",
          scrub: true,
        },
      });
    });
  });

  // 5. Responsive parallax layers
  mm.add(
    {
      desktop: "(min-width: 900px)",
      mobile: "(max-width: 899px)",
      animar: "(prefers-reduced-motion: no-preference)",
    },
    (context) => {
      const { desktop, animar } = context.conditions || {};
      if (!animar) return;
      const factor = desktop ? 1 : 0.35;

      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        const amount = Number(el.dataset.parallax || 32) * factor;
        const trigger = el.closest("[data-escena]") || el;
        gsap.fromTo(
          el,
          { y: -amount },
          {
            y: amount,
            ease: "none",
            scrollTrigger: {
              trigger,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.5,
              invalidateOnRefresh: true,
            },
          }
        );
      });
    }
  );

  document.addEventListener(
    "astro:before-swap",
    () => {
      cleanupHeader?.();
      teardown();
    },
    { once: true }
  );
}
