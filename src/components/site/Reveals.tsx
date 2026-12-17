import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/** Page-wide entrances: [data-reveal] blocks rise in, [data-lines] headlines unmask line by line. */
export function Reveals() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.set("[data-reveal]", { autoAlpha: 0, y: 44 });
      ScrollTrigger.batch("[data-reveal]", {
        start: "top 90%",
        onEnter: (els) =>
          gsap.to(els, { autoAlpha: 1, y: 0, duration: 1.1, ease: "expo.out", stagger: 0.09, overwrite: true }),
      });
      gsap.utils.toArray<HTMLElement>("[data-lines]").forEach((block) => {
        const lines = block.querySelectorAll("[data-line]");
        gsap.set(lines, { yPercent: 115 });
        ScrollTrigger.create({
          trigger: block,
          start: "top 88%",
          onEnter: () => gsap.to(lines, { yPercent: 0, duration: 1.3, ease: "expo.out", stagger: 0.1 }),
        });
      });
    });
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    const timer = window.setTimeout(refresh, 1200);
    return () => {
      ctx.revert();
      window.removeEventListener("load", refresh);
      window.clearTimeout(timer);
    };
  }, []);
  return null;
}
