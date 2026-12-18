import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Link } from "@tanstack/react-router";

type Props = {
  crumb: string;
  lines: readonly string[];
  /** Index of the line set in the serif italic. */
  accent?: number;
  text: string;
  word: string;
  tools: readonly string[];
};

/** Opening of an inner page: the headline unmasks line by line while tools spin in and drift. */
export function PageHero({ crumb, lines, accent = lines.length - 1, text, word, tools }: Props) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-ph-line]",
        { yPercent: 115 },
        { yPercent: 0, duration: 1.4, ease: "expo.out", stagger: 0.1, delay: 0.2 },
      );
      gsap.fromTo(
        "[data-ph-fade]",
        { autoAlpha: 0, y: 26 },
        { autoAlpha: 1, y: 0, duration: 1.1, ease: "expo.out", stagger: 0.09, delay: 0.55 },
      );
      gsap.fromTo(
        "[data-ph-tool]",
        { autoAlpha: 0, scale: 0.2, rotate: -120 },
        { autoAlpha: 1, scale: 1, rotate: (i) => -14 + i * 26, duration: 1.5, ease: "back.out(1.5)", stagger: 0.14, delay: 0.45 },
      );
      gsap.utils.toArray<HTMLElement>("[data-ph-drift]").forEach((node, i) => {
        gsap.to(node, {
          yPercent: -40 - i * 35,
          rotate: 30 + i * 20,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true },
        });
      });
      gsap.fromTo(
        "[data-ph-word]",
        { xPercent: 0 },
        { xPercent: -22, ease: "none", scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true } },
      );
      gsap.to("[data-ph-copy]", {
        yPercent: -14,
        autoAlpha: 0.2,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative flex min-h-[88svh] items-end overflow-hidden bg-stage grain">
      <div
        data-ph-word
        aria-hidden
        className="absolute bottom-[-3vw] left-0 whitespace-nowrap font-display text-[26vw] leading-none text-outline opacity-50 will-move"
      >
        {word}&nbsp;&nbsp;{word}&nbsp;&nbsp;{word}
      </div>

      <div aria-hidden className="pointer-events-none absolute inset-0">
        {tools.map((src, i) => (
          <div
            key={src}
            data-ph-drift
            className={`absolute will-move ${i === 0 ? "right-[4%] top-[20%] w-36 md:right-[10%] md:w-80" : "right-[30%] top-[52%] hidden w-52 md:block"}`}
          >
            <img data-ph-tool src={src} alt="" className="w-full will-move" style={{ opacity: 0 }} />
          </div>
        ))}
        <div className="absolute right-[-10%] top-[8%] size-[60vw] max-w-[760px] rounded-full bg-[radial-gradient(circle,oklch(0.52_0.19_23/0.4)_0%,transparent_62%)] max-md:size-[110vw]" />
      </div>

      <div data-ph-copy className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pb-16 pt-36 will-move md:px-12 md:pb-24">
        <p data-ph-fade className="eyebrow flex items-center gap-3 text-cream/70" style={{ opacity: 0 }}>
          <Link to="/" className="transition-colors hover:text-cream">Home</Link>
          <span className="h-px w-8 bg-cream/40" />
          <span className="text-cream">{crumb}</span>
        </p>
        <h1 className="mt-6 font-display text-[clamp(3.2rem,11vw,10rem)] text-cream">
          {lines.map((line, i) => (
            <span key={line} className="block overflow-hidden pb-[0.06em]">
              <span
                data-ph-line
                className={`block will-move ${i === accent ? "font-serif-i normal-case tracking-normal text-cream-deep" : ""}`}
                style={{ transform: "translateY(115%)" }}
              >
                {line}
              </span>
            </span>
          ))}
        </h1>
        <p data-ph-fade className="mt-6 max-w-xl text-base leading-relaxed text-cream/85 md:text-xl" style={{ opacity: 0 }}>
          {text}
        </p>
      </div>
    </section>
  );
}
