import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

let ctx: gsap.Context | null = null;
let lenis: Lenis | null = null;
let cleanups: Array<() => void> = [];

function teardown() {
  ctx?.revert();
  ctx = null;
  lenis?.destroy();
  lenis = null;
  cleanups.forEach((fn) => fn());
  cleanups = [];
  document.documentElement.style.overflow = "";
}

function initHeaderScroll() {
  const header = document.getElementById("axiord-header");
  if (!header) return;

  const update = () => {
    header.dataset.scrolled = window.scrollY > 40 ? "true" : "false";
  };

  update();
  window.addEventListener("scroll", update, { passive: true });
  cleanups.push(() => window.removeEventListener("scroll", update));
}

function initMenu() {
  const header = document.getElementById("axiord-header");
  const toggle = document.getElementById("menu-drawer-toggle");
  const drawer = document.getElementById("axiord-menu-drawer");
  if (!toggle || !drawer) return;

  const links = Array.from(drawer.querySelectorAll<HTMLElement>("[data-drawer-link]"));
  const meta = drawer.querySelector<HTMLElement>("[data-drawer-meta]");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let isOpen = false;

  const setOpen = (open: boolean) => {
    if (isOpen === open) return;
    isOpen = open;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    if (header) header.dataset.menuOpen = String(open);
    document.documentElement.style.overflow = open ? "hidden" : "";
    document.body.style.overflow = open ? "hidden" : "";

    gsap.killTweensOf([drawer, ...links, meta].filter(Boolean));

    if (open) {
      drawer.hidden = false;
      if (reduced) {
        gsap.set(drawer, { clipPath: "inset(0 0 0% 0)", opacity: 1 });
        return;
      }
      gsap.fromTo(
        drawer,
        { clipPath: "inset(0 0 100% 0)", opacity: 0.92 },
        { clipPath: "inset(0 0 0% 0)", opacity: 1, duration: 0.45, ease: "power3.inOut" }
      );
      gsap.fromTo(
        [...links, meta].filter(Boolean),
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.4, stagger: 0.045, delay: 0.14, ease: "power3.out" }
      );
    } else {
      if (reduced) {
        drawer.hidden = true;
        return;
      }
      gsap.to(drawer, {
        clipPath: "inset(0 0 100% 0)",
        opacity: 0.95,
        duration: 0.34,
        ease: "power3.inOut",
        onComplete: () => {
          if (!isOpen) drawer.hidden = true;
        },
      });
    }
  };

  const onToggle = () => setOpen(!isOpen);
  const onKey = (e: KeyboardEvent) => {
    if (e.key === "Escape" && isOpen) {
      setOpen(false);
      toggle.focus();
    }
  };
  const onResize = () => {
    if (window.innerWidth >= 768 && isOpen) setOpen(false);
  };

  toggle.addEventListener("click", onToggle);
  window.addEventListener("keydown", onKey);
  window.addEventListener("resize", onResize);
  drawer.querySelectorAll("a").forEach((a) => {
    const onLink = () => setOpen(false);
    a.addEventListener("click", onLink);
    cleanups.push(() => a.removeEventListener("click", onLink));
  });

  cleanups.push(() => {
    if (header) delete header.dataset.menuOpen;
    document.body.style.overflow = "";
    toggle.removeEventListener("click", onToggle);
    window.removeEventListener("keydown", onKey);
    window.removeEventListener("resize", onResize);
  });
}

function initHeroCarousel() {
  const root = document.getElementById("hero-carousel");
  if (!root) return;

  const slides = Array.from(root.querySelectorAll<HTMLElement>("[data-hero-slide]"));
  const dots = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-hero-dot]"));
  if (slides.length <= 1) return;

  let current = 0;
  let timer: number | null = null;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const goTo = (index: number) => {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      const active = i === current;
      slide.style.opacity = active ? "1" : "0";
      slide.style.transform = active && !reduced ? "scale(1)" : "scale(1.03)";
      slide.setAttribute("aria-hidden", String(!active));
    });
    dots.forEach((dot, i) => {
      const active = i === current;
      dot.dataset.active = String(active);
      dot.setAttribute("aria-pressed", String(active));
    });
  };

  const start = () => {
    if (reduced) return;
    stop();
    timer = window.setInterval(() => goTo(current + 1), 5500);
  };

  const stop = () => {
    if (timer !== null) {
      window.clearInterval(timer);
      timer = null;
    }
  };

  goTo(0);
  start();

  dots.forEach((dot, i) => {
    const onClick = () => {
      goTo(i);
      start();
    };
    dot.addEventListener("click", onClick);
    cleanups.push(() => dot.removeEventListener("click", onClick));
  });

  cleanups.push(stop);
}

function animateHeroEnter(delay = 0) {
  const items = gsap.utils.toArray<HTMLElement>("[data-hero-enter]");
  if (!items.length) return;
  gsap.fromTo(
    items,
    { opacity: 0, y: 24 },
    {
      opacity: 1,
      y: 0,
      duration: 0.75,
      stagger: 0.1,
      delay,
      ease: "power3.out",
      clearProps: "transform",
    }
  );
}

function runPreloader(reduced: boolean) {
  const overlay = document.getElementById("axiord-preloader");
  const iso = document.getElementById("axiord-preloader-iso");
  const accent = document.getElementById("axiord-preloader-accent");
  const word = document.getElementById("axiord-preloader-word");

  let alreadyEntered = false;
  try {
    alreadyEntered = sessionStorage.getItem("axiord_entered") === "1";
  } catch {
    alreadyEntered = true;
  }

  if (!overlay || overlay.style.display === "none" || alreadyEntered || reduced) {
    if (overlay) overlay.style.display = "none";
    if (!reduced) animateHeroEnter(0.05);
    return;
  }

  document.documentElement.style.overflow = "hidden";

  const finish = () => {
    try {
      sessionStorage.setItem("axiord_entered", "1");
    } catch {
      /* noop */
    }
    overlay.style.display = "none";
    document.documentElement.style.overflow = "";
    document.body.style.overflow = "";
  };

  gsap.set(iso, { opacity: 0, scale: 0.82, rotate: -6, transformOrigin: "50% 50%" });
  gsap.set(accent, { opacity: 0, x: -18, y: 12 });

  const tl = gsap.timeline({ onComplete: finish });
  tl.to(iso, {
    opacity: 1,
    scale: 1,
    rotate: 0,
    duration: 0.55,
    ease: "power3.out",
  })
    .to(
      accent,
      {
        opacity: 1,
        x: 0,
        y: 0,
        duration: 0.42,
        ease: "power3.out",
      },
      "-=0.25"
    )
    .to(
      word,
      {
        opacity: 1,
        y: 0,
        letterSpacing: "0.24em",
        duration: 0.5,
        ease: "power3.out",
      },
      "-=0.25"
    )
    .to([iso, word], {
      opacity: 0,
      scale: 0.96,
      duration: 0.25,
      delay: 0.2,
      ease: "power2.in",
    })
    .to(
      overlay,
      {
        clipPath: "inset(0 0 100% 0)",
        duration: 0.65,
        ease: "power4.inOut",
      },
      "-=0.1"
    )
    .add(() => animateHeroEnter(0), "-=0.35");

  const failsafe = window.setTimeout(() => {
    if (overlay.style.display !== "none") {
      tl.kill();
      finish();
    }
  }, 2800);

  cleanups.push(() => {
    window.clearTimeout(failsafe);
    tl.kill();
  });
}

function initMagneticButtons(reduced: boolean) {
  if (reduced || window.matchMedia("(pointer: coarse)").matches) return;

  const targets = document.querySelectorAll<HTMLElement>(
    "[data-magnetic], .header-cta"
  );

  targets.forEach((el) => {
    const strength = Number(el.dataset.magneticStrength ?? "0.28");

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) * strength;
      const y = (e.clientY - rect.top - rect.height / 2) * strength;
      gsap.to(el, { x, y, duration: 0.32, ease: "power3.out" });
    };

    const onLeave = () => {
      gsap.to(el, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1, 0.4)" });
    };

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    cleanups.push(() => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    });
  });
}

function initProcesoInteractivo(reduced: boolean) {
  const root = document.getElementById("proceso-interactivo");
  if (!root) return;

  const btns = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-proceso-btn]"));
  const panels = Array.from(root.querySelectorAll<HTMLElement>("[data-proceso-panel]"));
  const prevBtn = root.querySelector<HTMLButtonElement>("[data-proceso-prev]");
  const nextBtn = root.querySelector<HTMLButtonElement>("[data-proceso-next]");
  const counter = root.querySelector<HTMLElement>("[data-proceso-counter]");
  if (!btns.length || !panels.length) return;

  let current = 0;

  const select = (index: number, animate = true) => {
    current = (index + btns.length) % btns.length;

    btns.forEach((btn, i) => {
      const active = i === current;
      btn.setAttribute("aria-pressed", String(active));
      btn.dataset.active = String(active);
      const dot = btn.querySelector<HTMLElement>("[data-proceso-dot]");
      const num = btn.querySelector<HTMLElement>("[data-proceso-num]");
      btn.className = active
        ? "w-full text-left px-5 py-4 rounded-xl transition-all flex items-center justify-between gap-4 cursor-pointer bg-blanco text-tinta shadow-xs border border-borde"
        : "w-full text-left px-5 py-4 rounded-xl transition-all flex items-center justify-between gap-4 cursor-pointer text-grafito hover:text-tinta hover:bg-blanco/60 border border-transparent";
      if (dot) {
        dot.className = `h-2 w-2 rounded-full transition-colors ${active ? "bg-azul" : "bg-borde"}`;
      }
      if (num) {
        num.className = `font-mono text-xs font-bold ${active ? "text-tinta" : "text-grafito/60"}`;
      }
    });

    if (counter) {
      counter.textContent = `Etapa ${current + 1} de ${btns.length}`;
    }

    panels.forEach((panel, i) => {
      const active = i === current;
      panel.hidden = !active;
      if (active && animate && !reduced) {
        gsap.fromTo(
          panel,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" }
        );
      }
    });
  };

  btns.forEach((btn, i) => {
    const onClick = () => select(i, true);
    btn.addEventListener("click", onClick);
    cleanups.push(() => btn.removeEventListener("click", onClick));
  });

  if (prevBtn) {
    const onPrev = () => select(current - 1, true);
    prevBtn.addEventListener("click", onPrev);
    cleanups.push(() => prevBtn.removeEventListener("click", onPrev));
  }

  if (nextBtn) {
    const onNext = () => select(current + 1, true);
    nextBtn.addEventListener("click", onNext);
    cleanups.push(() => nextBtn.removeEventListener("click", onNext));
  }
}

function initProyectoCaMarket(reduced: boolean) {
  const page = document.getElementById("proyectos-page");
  const projectTabs = Array.from(document.querySelectorAll<HTMLButtonElement>("[data-proyecto-tab]"));
  const projectPanels = Array.from(document.querySelectorAll<HTMLElement>("[data-proyecto-panel]"));

  if (projectTabs.length && projectPanels.length) {
    const setProyecto = (id: string) => {
      projectTabs.forEach((btn) => {
        const active = btn.dataset.proyectoTab === id;
        btn.setAttribute("aria-pressed", String(active));
        btn.className = active
          ? "px-4 py-2 rounded-full bg-blanco text-tinta text-xs font-bold transition-colors cursor-pointer"
          : "px-4 py-2 rounded-full border border-blanco/20 text-xs font-semibold text-blanco/75 hover:border-blanco hover:text-blanco transition-colors cursor-pointer";
      });

      projectPanels.forEach((panel) => {
        const active = panel.dataset.proyectoPanel === id;
        panel.hidden = !active;
        if (active && !reduced) {
          gsap.fromTo(panel, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.32, ease: "power2.out" });
        }
      });
    };

    projectTabs.forEach((btn) => {
      const onClick = () => setProyecto(btn.dataset.proyectoTab ?? "camarket");
      btn.addEventListener("click", onClick);
      cleanups.push(() => btn.removeEventListener("click", onClick));
    });
  }

  const root = page?.querySelector<HTMLElement>("#camarket-showcase") ?? document.getElementById("camarket-showcase");
  if (!root) return;

  const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-camarket-tab]"));
  const iframeWrap = root.querySelector<HTMLElement>("[data-camarket-iframe-wrap]");
  const frameBox = root.querySelector<HTMLElement>("[data-camarket-frame]");
  const notch = root.querySelector<HTMLElement>("[data-camarket-notch]");
  const modulosWrap = root.querySelector<HTMLElement>("[data-camarket-modulos]");
  const sizeBadge = root.querySelector<HTMLElement>("[data-camarket-size]");

  const modBtns = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-camarket-mod-btn]"));
  const modPanels = Array.from(root.querySelectorAll<HTMLElement>("[data-camarket-mod-panel]"));
  const flowSteps = Array.from(root.querySelectorAll<HTMLElement>("[data-camarket-flow]"));

  const expandBtn = root.querySelector<HTMLButtonElement>("[data-camarket-expand]");
  const closeBtn = root.querySelector<HTMLButtonElement>("[data-camarket-close]");
  const backdrop = root.querySelector<HTMLElement>("[data-camarket-backdrop]");
  const shell = root.querySelector<HTMLElement>("[data-camarket-shell]");
  let expanded = false;
  let currentModo = "desktop";

  const applyFrameClasses = () => {
    if (!frameBox) return;
    if (currentModo === "mobile") {
      frameBox.className = expanded
        ? "bg-blanco overflow-hidden w-[390px] max-w-full rounded-[2.2rem] border-[6px] border-[#1F2633] shadow-2xl h-full max-h-[82vh] flex flex-col"
        : "bg-blanco overflow-hidden w-[340px] max-w-full rounded-[2rem] border-[5px] border-[#1F2633] shadow-2xl h-[460px] flex flex-col";
    } else {
      frameBox.className = expanded
        ? "bg-blanco overflow-hidden w-full rounded-lg h-full flex flex-col"
        : "bg-blanco overflow-hidden w-full rounded-lg h-[380px] sm:h-[460px] flex flex-col";
    }
  };

  const setExpanded = (next: boolean) => {
    if (expanded === next) return;
    expanded = next;
    if (expandBtn) {
      expandBtn.setAttribute("aria-expanded", String(expanded));
      expandBtn.textContent = expanded ? "Reducir ↙" : "Ampliar ↗";
    }

    gsap.killTweensOf([shell, backdrop].filter(Boolean));

    const applyState = (isExp: boolean) => {
      if (closeBtn) closeBtn.hidden = !isExp;
      if (shell) {
        shell.className = isExp
          ? "fixed inset-3 sm:inset-6 z-[90] rounded-2xl bg-tinta border border-blanco/15 overflow-hidden shadow-2xl flex flex-col"
          : "rounded-2xl bg-tinta border border-tinta overflow-hidden shadow-lg";
      }
      if (iframeWrap) {
        iframeWrap.className = isExp
          ? "bg-[#090C11] flex-1 flex flex-col items-center justify-center p-2 sm:p-4 min-h-0"
          : "bg-[#090C11] flex flex-col items-center justify-center p-2 sm:p-4 min-h-[380px] sm:min-h-[460px]";
      }
      if (modulosWrap) {
        modulosWrap.className = isExp
          ? "p-5 sm:p-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch bg-tinta text-blanco flex-1 overflow-y-auto"
          : "p-5 sm:p-7 grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch bg-tinta text-blanco min-h-[460px]";
      }
      document.documentElement.style.overflow = isExp ? "hidden" : "";
      document.body.style.overflow = isExp ? "hidden" : "";
      applyFrameClasses();
    };

    if (reduced) {
      if (backdrop) backdrop.hidden = !expanded;
      applyState(expanded);
      return;
    }

    if (expanded) {
      if (backdrop) {
        backdrop.hidden = false;
        gsap.fromTo(backdrop, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "power2.out" });
      }
      applyState(true);
      if (shell) {
        gsap.fromTo(
          shell,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.36, ease: "power3.out", clearProps: "transform,opacity" }
        );
      }
    } else {
      if (backdrop) {
        gsap.to(backdrop, {
          opacity: 0,
          duration: 0.25,
          ease: "power2.in",
          onComplete: () => {
            if (!expanded) backdrop.hidden = true;
          },
        });
      }
      if (shell) {
        gsap.to(shell, {
          opacity: 0,
          y: 14,
          duration: 0.22,
          ease: "power2.in",
          onComplete: () => {
            applyState(false);
            gsap.fromTo(
              shell,
              { opacity: 0 },
              { opacity: 1, duration: 0.28, ease: "power2.out", clearProps: "opacity" }
            );
          },
        });
      } else {
        applyState(false);
      }
    }
  };

  const setTab = (modo: string) => {
    currentModo = modo;
    tabs.forEach((t) => {
      const active = t.dataset.camarketTab === modo;
      t.setAttribute("aria-pressed", String(active));
      t.className = active
        ? "inline-flex items-center gap-2 px-4 h-9 rounded-full text-xs font-bold transition-colors cursor-pointer bg-tinta text-blanco"
        : "inline-flex items-center gap-2 px-4 h-9 rounded-full text-xs font-bold transition-colors cursor-pointer text-grafito hover:text-tinta";
    });

    if (sizeBadge) {
      sizeBadge.textContent = modo === "mobile" ? "390px" : modo === "desktop" ? "100%" : "Módulos";
    }

    if (modo === "modulos") {
      if (iframeWrap) iframeWrap.hidden = true;
      if (modulosWrap) {
        modulosWrap.hidden = false;
        if (!reduced) {
          gsap.fromTo(modulosWrap, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.3, ease: "power2.out" });
        }
      }
    } else {
      if (modulosWrap) modulosWrap.hidden = true;
      if (iframeWrap) iframeWrap.hidden = false;
      if (notch) notch.hidden = modo !== "mobile";
      applyFrameClasses();
    }
  };

  const setModulo = (idx: number) => {
    modBtns.forEach((btn, i) => {
      const active = i === idx;
      btn.setAttribute("aria-pressed", String(active));
      const dot = btn.querySelector<HTMLElement>("[data-camarket-mod-dot]");
      btn.className = active
        ? "w-full text-left px-5 py-4 rounded-xl transition-all flex items-center justify-between gap-4 cursor-pointer bg-blanco/12 text-blanco border border-blanco/25 translate-x-1"
        : "w-full text-left px-5 py-4 rounded-xl transition-all flex items-center justify-between gap-4 cursor-pointer text-blanco/55 hover:text-blanco hover:bg-blanco/5 border border-transparent";
      if (dot) {
        dot.className = `w-2 h-2 rounded-full ${active ? "bg-blanco" : "bg-blanco/20"}`;
      }
    });

    modPanels.forEach((panel, i) => {
      const active = i === idx;
      panel.hidden = !active;
      if (active && !reduced) {
        gsap.fromTo(panel, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.28, ease: "power2.out" });
      }
    });

    flowSteps.forEach((step, i) => {
      step.className = i === idx ? "text-blanco underline underline-offset-4" : "text-blanco/50";
    });
  };

  tabs.forEach((tab) => {
    const onClick = () => setTab(tab.dataset.camarketTab ?? "desktop");
    tab.addEventListener("click", onClick);
    cleanups.push(() => tab.removeEventListener("click", onClick));
  });

  modBtns.forEach((btn, i) => {
    const onClick = () => setModulo(i);
    btn.addEventListener("click", onClick);
    cleanups.push(() => btn.removeEventListener("click", onClick));
  });

  if (expandBtn) {
    const onExpand = () => setExpanded(!expanded);
    expandBtn.addEventListener("click", onExpand);
    cleanups.push(() => expandBtn.removeEventListener("click", onExpand));
  }
  if (closeBtn) {
    const onClose = () => setExpanded(false);
    closeBtn.addEventListener("click", onClose);
    cleanups.push(() => closeBtn.removeEventListener("click", onClose));
  }
  if (backdrop) {
    const onBackdrop = () => setExpanded(false);
    backdrop.addEventListener("click", onBackdrop);
    cleanups.push(() => backdrop.removeEventListener("click", onBackdrop));
  }
  const onEsc = (e: KeyboardEvent) => {
    if (e.key === "Escape" && expanded) setExpanded(false);
  };
  window.addEventListener("keydown", onEsc);
  cleanups.push(() => {
    window.removeEventListener("keydown", onEsc);
    document.body.style.overflow = "";
  });
}

function initNosotrosValores(reduced: boolean) {
  const root = document.getElementById("valores-interactivo");
  if (root) {
    const btns = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-valor-btn]"));
    const panels = Array.from(root.querySelectorAll<HTMLElement>("[data-valor-panel]"));

    const setValor = (idx: number) => {
      btns.forEach((btn, i) => {
        const active = i === idx;
        btn.setAttribute("aria-pressed", String(active));
        btn.className = active
          ? "py-3.5 text-center font-display font-extrabold text-xl sm:text-2xl text-tinta border-b-2 border-tinta transition-colors cursor-pointer"
          : "py-3.5 text-center font-display font-extrabold text-xl sm:text-2xl text-tinta/30 hover:text-tinta/70 border-b-2 border-transparent transition-colors cursor-pointer";
      });

      panels.forEach((panel, i) => {
        const active = i === idx;
        panel.hidden = !active;
        if (active && !reduced) {
          gsap.fromTo(panel, { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.25, ease: "power2.out" });
        }
      });
    };

    btns.forEach((btn, i) => {
      const onClick = () => setValor(i);
      btn.addEventListener("click", onClick);
      cleanups.push(() => btn.removeEventListener("click", onClick));
    });
  }

  const eqRoot = document.getElementById("equipo-interactivo");
  if (eqRoot) {
    const eqBtns = Array.from(eqRoot.querySelectorAll<HTMLButtonElement>("[data-equipo-btn]"));
    const eqPanels = Array.from(eqRoot.querySelectorAll<HTMLElement>("[data-equipo-panel]"));

    const setMiembro = (idx: number) => {
      eqBtns.forEach((btn, i) => {
        const active = i === idx;
        btn.setAttribute("aria-pressed", String(active));
        const num = btn.querySelector<HTMLElement>("[data-equipo-num]");
        const dot = btn.querySelector<HTMLElement>("[data-equipo-dot]");
        btn.className = active
          ? "w-full text-left py-4 pl-2 transition-all flex items-center justify-between gap-4 cursor-pointer text-tinta"
          : "w-full text-left py-4 transition-all flex items-center justify-between gap-4 cursor-pointer text-grafito/70 hover:text-tinta";
        if (num) num.className = `font-mono text-xs font-bold ${active ? "text-tinta" : "text-grafito/55"}`;
        if (dot) dot.className = `w-2 h-2 rounded-full ${active ? "bg-azul" : "bg-borde"}`;
      });

      eqPanels.forEach((panel, i) => {
        const active = i === idx;
        panel.hidden = !active;
        if (active && !reduced) {
          gsap.fromTo(panel, { opacity: 0, scale: 0.985 }, { opacity: 1, scale: 1, duration: 0.3, ease: "power2.out" });
        }
      });
    };

    eqBtns.forEach((btn, i) => {
      const onClick = () => setMiembro(i);
      btn.addEventListener("click", onClick);
      cleanups.push(() => btn.removeEventListener("click", onClick));
    });
  }
}

export function initAxiordMotion() {
  teardown();
  initHeaderScroll();
  initHeroCarousel();
  initMenu();

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  initMagneticButtons(reduced);
  initProcesoInteractivo(reduced);
  initProyectoCaMarket(reduced);
  initNosotrosValores(reduced);
  runPreloader(reduced);
  if (reduced) return;

  lenis = new Lenis({
    duration: 1.05,
    smoothWheel: true,
    wheelMultiplier: 0.95,
  });

  lenis.on("scroll", ScrollTrigger.update);
  const onTick = (time: number) => {
    lenis?.raf(time * 1000);
  };
  gsap.ticker.add(onTick);
  gsap.ticker.lagSmoothing(0);
  cleanups.push(() => gsap.ticker.remove(onTick));

  ctx = gsap.context(() => {
    gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return;
      gsap.fromTo(
        el,
        { opacity: 0, y: 44 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 86%", once: true },
        }
      );
    });

    gsap.utils.toArray<HTMLElement>("[data-reveal-img]").forEach((wrap) => {
      const img = wrap.querySelector("img");
      gsap.fromTo(
        wrap,
        { clipPath: "inset(10% 0% 0% 0%)", opacity: 0.4 },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          opacity: 1,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: { trigger: wrap, start: "top 85%", once: true },
        }
      );
      if (img) {
        gsap.fromTo(
          img,
          { scale: 1.12 },
          {
            scale: 1.03,
            duration: 1.25,
            ease: "power3.out",
            scrollTrigger: { trigger: wrap, start: "top 85%", once: true },
          }
        );
        gsap.to(img, {
          yPercent: 5,
          ease: "none",
          scrollTrigger: {
            trigger: wrap,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    });

    gsap.utils.toArray<HTMLElement>("[data-reveal-line]").forEach((line) => {
      gsap.fromTo(
        line,
        { scaleX: 0, transformOrigin: "left center" },
        {
          scaleX: 1,
          duration: 0.9,
          ease: "power2.out",
          scrollTrigger: { trigger: line, start: "top 90%", once: true },
        }
      );
    });
  });

  document.addEventListener("astro:before-swap", teardown, { once: true });
}
