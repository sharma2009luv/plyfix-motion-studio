import { useEffect, useRef } from "react";
import gsap from "gsap";

/** Cream ring that trails the pointer and swells over links (mouse only). */
export function Cursor() {
  const ring = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const r = ring.current;
    const d = dot.current;
    if (!r || !d) return;
    gsap.set([r, d], { xPercent: -50, yPercent: -50, opacity: 0 });
    const rx = gsap.quickTo(r, "x", { duration: 0.5, ease: "power3" });
    const ry = gsap.quickTo(r, "y", { duration: 0.5, ease: "power3" });
    const dx = gsap.quickTo(d, "x", { duration: 0.08 });
    const dy = gsap.quickTo(d, "y", { duration: 0.08 });

    const move = (e: PointerEvent) => {
      gsap.to([r, d], { opacity: 1, duration: 0.3, overwrite: "auto" });
      rx(e.clientX);
      ry(e.clientY);
      dx(e.clientX);
      dy(e.clientY);
      const hot = (e.target as HTMLElement | null)?.closest?.("a,button,[data-cursor]");
      gsap.to(r, { scale: hot ? 2.2 : 1, duration: 0.35, overwrite: "auto" });
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[90] hidden md:block">
      <div
        ref={ring}
        className="absolute left-0 top-0 size-9 rounded-full border border-cream/70 mix-blend-difference"
      />
      <div ref={dot} className="absolute left-0 top-0 size-1.5 rounded-full bg-cream" />
    </div>
  );
}
