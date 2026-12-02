import { useEffect, useRef } from "react";

interface ScrollVelocityProps {
  texts: string[];
  baseSpeed?: number;
  className?: string;
}

export function ScrollVelocity({
  texts,
  baseSpeed = 0.55,
  className = "",
}: ScrollVelocityProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let x = 0;
    let lastScrollY = window.scrollY;
    let velocity = 0;
    let direction = -1;
    let rafId = 0;

    const onScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY;
      lastScrollY = currentY;
      if (delta !== 0) {
        direction = delta > 0 ? -1 : 1;
        velocity = Math.min(Math.max(Math.abs(delta) * 0.25, 0), 14);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    const tick = () => {
      velocity *= 0.92;
      const step = (baseSpeed + velocity) * direction;
      x += step;

      const halfWidth = track.scrollWidth / 2;
      if (halfWidth > 0) {
        if (x <= -halfWidth) x += halfWidth;
        if (x >= 0) x -= halfWidth;
      }

      track.style.transform = `translate3d(${x}px, 0, 0)`;
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.cancelAnimationFrame(rafId);
    };
  }, [baseSpeed]);

  const items = [...texts, ...texts, ...texts, ...texts];

  return (
    <div
      className={`overflow-hidden select-none whitespace-nowrap ${className}`}
      aria-hidden="true"
    >
      <div ref={trackRef} className="inline-flex items-center will-change-transform">
        {items.map((text, idx) => (
          <span key={idx} className="inline-flex items-center">
            <span className="px-6">{text}</span>
            <span className="w-2 h-2 rounded-full bg-salvia/70 shrink-0" />
          </span>
        ))}
      </div>
    </div>
  );
}
