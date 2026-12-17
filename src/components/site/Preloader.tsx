import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { getLenis } from "@/lib/lenis-store";

const LETTERS = ["P", "L", "Y", "F", "I", "X"];

/** Opening curtain: the name rises letter by letter, counts to 100, then lifts away. */
export function Preloader({ onDone }: { onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLSpanElement>(null);
  const [gone, setGone] = useState(false);
  const done = useRef(onDone);
  done.current = onDone;

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo(0, 0);
    getLenis()?.stop();
    document.documentElement.style.overflow = "hidden";
    const release = () => {
      document.documentElement.style.overflow = "";
      getLenis()?.start();
    };

    const ctx = gsap.context(() => {
      const counter = { v: 0 };
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      if (reduce) {
        tl.to(el, { autoAlpha: 0, duration: 0.3, delay: 0.2 })
          .add(() => {
            release();
            done.current();
            setGone(true);
          });
        return;
      }
      tl.set("[data-pl-letter]", { yPercent: 115, rotate: 6 })
        .set("[data-pl-meta]", { autoAlpha: 0, y: 12 })
        .to("[data-pl-meta]", { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.08 }, 0.1)
        .to("[data-pl-letter]", { yPercent: 0, rotate: 0, duration: 1.2, stagger: 0.075 }, 0.15)
        .to(
          counter,
          {
            v: 100,
            duration: 2,
            ease: "power2.inOut",
            onUpdate: () => {
              if (count.current)
                count.current.textContent = String(Math.round(counter.v)).padStart(3, "0");
            },
          },
          0.2,
        )
        .to("[data-pl-bar]", { scaleX: 1, duration: 2, ease: "power2.inOut" }, 0.2)
        .to("[data-pl-roof]", { strokeDashoffset: 0, duration: 1.4, ease: "power2.inOut" }, 0.6)
        .to("[data-pl-word]", { letterSpacing: "0.06em", duration: 1.1, ease: "power3.inOut" }, 1.5)
        .to("[data-pl-letter]", { yPercent: -115, duration: 0.8, stagger: 0.04, ease: "expo.in" }, 2.35)
        .to("[data-pl-meta]", { autoAlpha: 0, duration: 0.4 }, 2.5)
        .add(() => {
          release();
          done.current();
        }, 2.95)
        .to("[data-pl-panel]", { yPercent: -100, duration: 1.1, ease: "expo.inOut", stagger: 0.12 }, 2.9)
        .add(() => setGone(true));
    }, el);

    return () => {
      ctx.revert();
      release();
    };
  }, []);

  if (gone) return null;

  return (
    <div ref={root} className="fixed inset-0 z-[100]" role="status" aria-label="Loading PLYFIX">
      <div data-pl-panel className="absolute inset-0 bg-cream" />
      <div data-pl-panel className="absolute inset-0 overflow-hidden bg-oxblood grain">
        <div className="absolute inset-0 bg-stage opacity-80" />
        <div className="relative flex h-full flex-col justify-between p-6 md:p-10">
          <div className="flex items-start justify-between text-cream/80">
            <span data-pl-meta className="eyebrow">Fix • Install • Maintain</span>
            <span data-pl-meta className="eyebrow">Ghaziabad</span>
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
              className="flex overflow-hidden font-display text-[26vw] leading-[0.9] text-cream md:text-[21vw]"
              style={{ letterSpacing: "0em" }}
            >
              {LETTERS.map((l, i) => (
                <span key={i} data-pl-letter className="inline-block will-move">
                  {l}
                </span>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-4 flex items-end justify-between text-cream">
              <span data-pl-meta className="font-serif-i text-xl md:text-2xl">
                Need it fixed? Call PLYFIX.
              </span>
              <span data-pl-meta className="font-display text-5xl tabular-nums md:text-7xl">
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
