import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BadgeCheck, IndianRupee, KeyRound, PackageCheck } from "lucide-react";
import hands from "@/assets/why-hands.webp.asset.json";
import { ABOUT } from "@/lib/site";

const ICONS = [BadgeCheck, IndianRupee, PackageCheck, KeyRound];

/** The story lights up word by word, the two pillars slide in from the sides, the values rise. */
export function AboutStory() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-ab-mask]",
        { clipPath: "inset(22% 18% 22% 18% round 2rem)" },
        {
          clipPath: "inset(0% 0% 0% 0% round 2rem)",
          ease: "none",
          scrollTrigger: { trigger: "[data-ab-mask]", start: "top 92%", end: "top 35%", scrub: true },
        },
      );
      gsap.fromTo(
        "[data-ab-img]",
        { yPercent: -12, scale: 1.25 },
        { yPercent: 12, scale: 1.1, ease: "none", scrollTrigger: { trigger: "[data-ab-mask]", start: "top bottom", end: "bottom top", scrub: true } },
      );
      gsap.utils.toArray<HTMLElement>("[data-ab-text]").forEach((p) => {
        gsap.fromTo(
          p.querySelectorAll("[data-ab-word]"),
          { opacity: 0.14 },
          { opacity: 1, ease: "none", stagger: 0.08, scrollTrigger: { trigger: p, start: "top 85%", end: "bottom 50%", scrub: true } },
        );
      });
      gsap.utils.toArray<HTMLElement>("[data-ab-pillar]").forEach((card, i) => {
        gsap.fromTo(
          card,
          { xPercent: i ? 30 : -30, rotate: i ? 6 : -6, autoAlpha: 0 },
          {
            xPercent: 0,
            rotate: 0,
            autoAlpha: 1,
            ease: "none",
            scrollTrigger: { trigger: "[data-ab-pillars]", start: "top 90%", end: "top 40%", scrub: true },
          },
        );
      });
      gsap.from("[data-ab-value]", {
        y: 90,
        autoAlpha: 0,
        rotate: 4,
        duration: 1.1,
        ease: "expo.out",
        stagger: 0.1,
        scrollTrigger: { trigger: "[data-ab-values]", start: "top 85%" },
      });
      gsap.fromTo(
        "[data-ab-band]",
        { xPercent: 4 },
        { xPercent: -30, ease: "none", scrollTrigger: { trigger: "[data-ab-band]", start: "top bottom", end: "bottom top", scrub: true } },
      );
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root}>
      <section className="relative z-10 overflow-hidden rounded-t-[2.5rem] bg-cream text-ink md:rounded-t-[4rem]">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-24 md:px-12 md:py-36 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <div data-ab-mask className="relative aspect-[4/5] overflow-hidden rounded-[2rem] will-move lg:sticky lg:top-24">
              <img
                data-ab-img
                src={hands.url}
                alt="PLYFIX technician tightening a pipe fitting under a sink"
                className="absolute inset-0 h-full w-full object-cover will-move"
              />
            </div>
          </div>
          <div>
            <p data-reveal className="eyebrow text-burgundy">Our story</p>
            <h2 data-lines className="mt-4 font-display text-[clamp(2.4rem,5vw,4.8rem)] text-burgundy">
              {ABOUT.storyTitle.map((line, i) => (
                <span key={line} className="block overflow-hidden pb-[0.05em]">
                  <span data-line className={`block ${i === 2 ? "font-serif-i normal-case tracking-normal" : ""}`}>{line}</span>
                </span>
              ))}
            </h2>
            {ABOUT.story.map((para, i) => (
              <p
                key={i}
                data-ab-text
                className={i === 0 ? "mt-10 font-serif-i text-2xl leading-snug md:text-[2rem]" : "mt-8 text-lg leading-relaxed text-ink/80 md:text-xl"}
              >
                {para.split(" ").map((w, j) => (
                  <span key={j} data-ab-word>
                    {w}{" "}
                  </span>
                ))}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-oxblood py-24 grain md:py-36">
        <div data-ab-pillars className="relative z-10 mx-auto grid max-w-[1440px] gap-6 px-5 md:grid-cols-2 md:gap-8 md:px-12">
          {ABOUT.pillars.map((p, i) => (
            <article
              key={p.title}
              data-ab-pillar
              data-cursor
              className={`relative overflow-hidden rounded-[2rem] p-8 will-move md:p-14 ${i ? "bg-cream text-ink" : "border border-cream/20 bg-burgundy text-cream"}`}
            >
              <span aria-hidden className={`absolute -right-4 -top-12 font-display text-[14rem] leading-none ${i ? "text-outline-ink" : "text-outline"} opacity-50`}>
                {i + 1}
              </span>
              <p className={`eyebrow relative ${i ? "text-burgundy" : "text-cream/60"}`}>0{i + 1}</p>
              <h3 className={`relative mt-4 font-display text-5xl md:text-7xl ${i ? "text-burgundy" : ""}`}>{p.title}</h3>
              <p className={`relative mt-6 text-lg leading-relaxed md:text-xl ${i ? "text-ink/80" : "text-cream/85"}`}>{p.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden bg-burgundy pb-24 pt-20 md:pb-36 md:pt-28">
        <div data-ab-band aria-hidden className="whitespace-nowrap font-display text-[18vw] leading-none text-outline opacity-60 will-move">
          WHAT WE STAND FOR&nbsp;&nbsp;WHAT WE STAND FOR
        </div>
        <div className="mx-auto mt-10 max-w-[1440px] px-5 md:px-12">
          <h2 className="sr-only">What we stand for</h2>
          <ul data-ab-values className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 md:gap-5">
            {ABOUT.values.map((v, i) => {
              const Icon = ICONS[i] ?? BadgeCheck;
              return (
                <li
                  key={v.title}
                  data-ab-value
                  data-cursor
                  className="group flex min-h-64 flex-col justify-between rounded-3xl border border-cream/15 bg-oxblood/60 p-7 text-cream transition-colors duration-500 hover:bg-cream hover:text-ink"
                >
                  <span className="grid size-14 place-items-center rounded-full bg-cream text-ink transition-transform duration-700 group-hover:rotate-[360deg] group-hover:bg-burgundy group-hover:text-cream">
                    <Icon className="size-6" />
                  </span>
                  <div>
                    <h3 className="font-display text-3xl">{v.title}</h3>
                    <p className="mt-3 opacity-80">{v.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </div>
  );
}
