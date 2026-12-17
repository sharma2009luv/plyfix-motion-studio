import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Check } from "lucide-react";
import hands from "@/assets/why-hands.webp.asset.json";
import { WHY } from "@/lib/site";

/** Cream chapter: the picture unmasks, the paragraph lights up word by word. */
export function Why() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-why-mask]",
        { clipPath: "inset(22% 18% 22% 18% round 2rem)" },
        {
          clipPath: "inset(0% 0% 0% 0% round 2rem)",
          ease: "none",
          scrollTrigger: { trigger: "[data-why-mask]", start: "top 90%", end: "top 30%", scrub: true },
        },
      );
      gsap.fromTo(
        "[data-why-img]",
        { yPercent: -12, scale: 1.25 },
        {
          yPercent: 12,
          scale: 1.1,
          ease: "none",
          scrollTrigger: { trigger: "[data-why-mask]", start: "top bottom", end: "bottom top", scrub: true },
        },
      );
      gsap.fromTo(
        "[data-why-word]",
        { opacity: 0.14 },
        {
          opacity: 1,
          ease: "none",
          stagger: 0.08,
          scrollTrigger: { trigger: "[data-why-text]", start: "top 82%", end: "bottom 45%", scrub: true },
        },
      );
      gsap.from("[data-why-point]", {
        x: -40,
        autoAlpha: 0,
        duration: 0.9,
        ease: "expo.out",
        stagger: 0.12,
        scrollTrigger: { trigger: "[data-why-points]", start: "top 82%" },
      });
      gsap.from("[data-why-rule]", {
        scaleX: 0,
        duration: 1.2,
        ease: "expo.out",
        stagger: 0.12,
        scrollTrigger: { trigger: "[data-why-points]", start: "top 82%" },
      });
      gsap.from("[data-why-stat]", {
        y: 80,
        autoAlpha: 0,
        rotate: 4,
        duration: 1,
        ease: "expo.out",
        stagger: 0.1,
        scrollTrigger: { trigger: "[data-why-stats]", start: "top 88%" },
      });
      gsap.to("[data-why-badge]", {
        rotate: 360,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
      });
      gsap.fromTo(
        el,
        { borderTopLeftRadius: "4rem", borderTopRightRadius: "4rem" },
        {
          borderTopLeftRadius: "0rem",
          borderTopRightRadius: "0rem",
          ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "top top", scrub: true },
        },
      );
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="why" className="relative z-10 overflow-hidden bg-cream text-ink">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-24 md:px-12 md:py-36 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="relative">
          <div data-why-mask className="relative aspect-[4/5] overflow-hidden rounded-[2rem] will-move lg:sticky lg:top-24">
            <img
              data-why-img
              src={hands.url}
              alt="PLYFIX technician tightening a pipe fitting under a sink"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover will-move"
            />
          </div>
          <div
            data-why-badge
            aria-hidden
            className="absolute -right-3 -top-8 grid size-28 place-items-center rounded-full bg-burgundy text-cream shadow-card will-move md:-right-8 md:size-36"
          >
            <svg viewBox="0 0 100 100" className="absolute inset-0">
              <defs>
                <path id="why-circle" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
              </defs>
              <text fill="currentColor" fontSize="9.2" letterSpacing="2.6">
                <textPath href="#why-circle">VERIFIED • UPFRONT • OTP • PAY AFTER •</textPath>
              </text>
            </svg>
            <Check className="size-8" />
          </div>
        </div>

        <div>
          <p data-reveal className="eyebrow text-burgundy">{WHY.eyebrow}</p>
          <h2 data-lines className="mt-4 font-display text-[clamp(2.6rem,6vw,5.6rem)] text-burgundy">
            {WHY.title.map((line) => (
              <span key={line} className="block overflow-hidden pb-[0.05em]">
                <span data-line className="block">{line}</span>
              </span>
            ))}
          </h2>

          <p data-why-text className="mt-8 font-serif-i text-2xl leading-snug text-ink md:text-[2.1rem]">
            {WHY.text.split(" ").map((w, i) => (
              <span key={i} data-why-word>
                {w}{" "}
              </span>
            ))}
          </p>

          <ul data-why-points className="mt-10">
            {WHY.points.map((point, i) => (
              <li key={point} className="relative">
                <span data-why-rule className="absolute inset-x-0 top-0 h-px origin-left bg-burgundy/25" />
                <span data-why-point className="flex items-center gap-5 py-5 text-base font-medium md:text-lg">
                  <span className="font-display text-2xl text-burgundy/40">0{i + 1}</span>
                  {point}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div data-why-stats className="mx-auto grid max-w-[1440px] grid-cols-2 gap-3 px-5 pb-24 md:gap-5 md:px-12 md:pb-36 lg:grid-cols-4">
        {WHY.stats.map((s) => (
          <div
            key={s.value}
            data-why-stat
            data-cursor
            className="group relative overflow-hidden rounded-3xl bg-burgundy p-6 text-cream transition-transform duration-500 hover:-translate-y-2 md:p-8"
          >
            <span
              aria-hidden
              className="absolute inset-y-0 left-0 w-1/3 bg-cream/15 opacity-0 group-hover:opacity-100"
              style={{ animation: "shine 1.4s ease-in-out infinite" }}
            />
            <p className="font-display text-4xl md:text-6xl">{s.value}</p>
            <p className="mt-3 text-sm text-cream/75 md:text-base">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
