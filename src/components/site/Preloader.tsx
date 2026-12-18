import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { getLenis } from "@/lib/lenis-store";

const LETTERS = ["P", "L", "Y", "F", "I", "X"];
/** The curtain plays once per visit, not every time the visitor comes back to the home page. */
let played = false;

/** Opening curtain: the name rises letter by letter, counts to 100, then lifts away. */
export function Preloader({ onDone }: { onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLSpanElement>(null);
  const [gone, setGone] = useState(() => played);
  const done = useRef(onDone);
  done.current = onDone;

  useEffect(() => {
    const el = root.current;
    if (!el) {
      done.current();
      return;
    }
    played = true;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo(0, 0);
    getLenis()?.stop();
    document.documentElement.style.overflow = "hidden";
    const release = () => {
      document.documentElement.style.overflow = "";
      getLenis()?.start();
    };

    let ctx: gsap.Context | undefined;
    let cancelled = false;
    const start = () => {
      if (cancelled || ctx) return;
      ctx = gsap.context(() => {
        const counter = { v: 0 };
        const tl = gsap.timeline();
        if (reduce) {
          tl.to(el, { autoAlpha: 0, duration: 0.3, delay: 0.2 }).add(() => {
            release();
            done.current();
            setGone(true);
          });
          return;
        }
        // Only transforms and opacity move, so every frame stays on the compositor.
        tl.fromTo(
          "[data-pl-meta]",
          { autoAlpha: 0, y: 14 },
          { autoAlpha: 1, y: 0, duration: 1.1, ease: "power3.out", stagger: 0.09 },
          0.05,
        )
          .fromTo(
            "[data-pl-letter]",
            { yPercent: 112 },
            { yPercent: 0, duration: 1.5, ease: "power4.out", stagger: 0.07 },
            0.15,
          )
          .to("[data-pl-roof]", { strokeDashoffset: 0, duration: 1.7, ease: "power2.inOut" }, 0.45)
          .to(
            counter,
            {
              v: 100,
              duration: 2.4,
              ease: "sine.inOut",
              onUpdate: () => {
                if (count.current) count.current.textContent = String(Math.round(counter.v)).padStart(3, "0");
              },
            },
            0.2,
          )
          .to("[data-pl-bar]", { scaleX: 1, duration: 2.4, ease: "sine.inOut" }, 0.2)
          .to("[data-pl-word]", { scale: 1.04, duration: 2.6, ease: "sine.inOut" }, 0.15)
          .to("[data-pl-stage]", { yPercent: -6, autoAlpha: 0, duration: 0.9, ease: "power2.inOut" }, 2.7)
          .add(() => {
            release();
            done.current();
          }, 3.15)
          .to("[data-pl-panel]", { yPercent: -100, duration: 1.3, ease: "power4.inOut", stagger: 0.14 }, 3.0)
          .add(() => setGone(true));
      }, el);
    };

    // Start once the display font is in, so the letters never swap shape mid-rise.
    const fallback = window.setTimeout(start, 1500);
    document.fonts.ready.then(() => requestAnimationFrame(start)).catch(start);

    return () => {
      cancelled = true;
      window.clearTimeout(fallback);
      ctx?.revert();
      release();
    };
  }, []);

  if (gone) return null;

  return (
    <div ref={root} className="fixed inset-0 z-[100]" role="status" aria-label="Loading PLYFIX">
      <div data-pl-panel className="absolute inset-0 bg-cream will-move" />
      <div data-pl-panel className="absolute inset-0 overflow-hidden bg-oxblood grain will-move">
        <div className="absolute inset-0 bg-stage opacity-80" />
        <div data-pl-stage className="relative flex h-full flex-col justify-between p-6 will-move md:p-10">
          <div className="flex items-start justify-between text-cream/80">
            <span data-pl-meta className="eyebrow" style={{ opacity: 0 }}>Fix • Install • Maintain</span>
            <span data-pl-meta className="eyebrow" style={{ opacity: 0 }}>Ghaziabad</span>
          </div>

          <div className="flex flex-col items-center">
            <svg viewBox="0 0 240 60" className="mb-2 h-[9vw] max-h-24 w-auto text-cream" aria-hidden>
              <path
                data-pl-roof
                d="M8 54 L92 10 L124 28 M140 12 v18 M124 28 l52 26"
                fill="none"
                stroke="currentColor"
                strokeWidth="7"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="300"
                strokeDashoffset="300"
              />
            </svg>
            <div
              data-pl-word
              className="flex overflow-hidden font-display text-[26vw] leading-[0.9] tracking-[0.03em] text-cream will-move md:text-[21vw]"
            >
              {LETTERS.map((l, i) => (
                <span key={i} data-pl-letter className="inline-block will-move" style={{ transform: "translateY(112%)" }}>
                  {l}
                </span>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-4 flex items-end justify-between text-cream">
              <span data-pl-meta className="font-serif-i text-xl md:text-2xl" style={{ opacity: 0 }}>
                Need it fixed? Call PLYFIX.
              </span>
              <span data-pl-meta className="font-display text-5xl tabular-nums md:text-7xl" style={{ opacity: 0 }}>
                <span ref={count}>000</span>
              </span>
            </div>
            <div className="h-px w-full bg-cream/20">
              <div data-pl-bar className="h-full origin-left scale-x-0 bg-cream" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
