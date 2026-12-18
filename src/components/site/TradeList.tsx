import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/lib/site";
import { Magnetic } from "./Magnetic";

/** One chapter per trade: the photo unmasks and drifts, the jobs draw in row by row. */
export function TradeList() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-trade]").forEach((trade) => {
        const mask = trade.querySelector("[data-trade-mask]");
        const img = trade.querySelector("[data-trade-img]");
        const num = trade.querySelector("[data-trade-num]");
        gsap.fromTo(
          mask,
          { clipPath: "inset(18% 14% 18% 14% round 2rem)" },
          {
            clipPath: "inset(0% 0% 0% 0% round 2rem)",
            ease: "none",
            scrollTrigger: { trigger: mask, start: "top 92%", end: "top 35%", scrub: true },
          },
        );
        gsap.fromTo(
          img,
          { yPercent: -10, scale: 1.25 },
          { yPercent: 10, scale: 1.08, ease: "none", scrollTrigger: { trigger: mask, start: "top bottom", end: "bottom top", scrub: true } },
        );
        gsap.fromTo(
          num,
          { xPercent: 12 },
          { xPercent: -12, ease: "none", scrollTrigger: { trigger: trade, start: "top bottom", end: "bottom top", scrub: true } },
        );
        gsap.from(trade.querySelectorAll("[data-trade-rule]"), {
          scaleX: 0,
          duration: 1.2,
          ease: "expo.out",
          stagger: 0.1,
          scrollTrigger: { trigger: trade.querySelector("[data-trade-jobs]"), start: "top 85%" },
        });
        gsap.from(trade.querySelectorAll("[data-trade-job]"), {
          x: -40,
          autoAlpha: 0,
          duration: 0.9,
          ease: "expo.out",
          stagger: 0.1,
          scrollTrigger: { trigger: trade.querySelector("[data-trade-jobs]"), start: "top 85%" },
        });
        const chips = trade.querySelectorAll("[data-trade-chip]");
        if (chips.length)
          gsap.from(chips, {
            y: 30,
            scale: 0.8,
            autoAlpha: 0,
            duration: 0.8,
            ease: "back.out(1.8)",
            stagger: 0.05,
            scrollTrigger: { trigger: trade.querySelector("[data-trade-menu]"), start: "top 88%" },
          });
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root}>
      {SERVICES.map((s, i) => {
        const dark = i % 2 === 0;
        return (
          <section
            key={s.slug}
            id={s.slug}
            data-trade
            className={`relative scroll-mt-24 overflow-hidden py-24 md:py-36 ${dark ? "bg-oxblood text-cream grain" : "bg-cream text-ink"}`}
          >
            <span
              data-trade-num
              aria-hidden
              className={`pointer-events-none absolute -top-6 right-0 font-display text-[38vw] leading-none will-move md:text-[24vw] ${dark ? "text-outline" : "text-outline-ink"} opacity-40`}
            >
              0{i + 1}
            </span>
            <div className={`relative z-10 mx-auto grid max-w-[1440px] gap-12 px-5 md:px-12 lg:grid-cols-2 lg:gap-20`}>
              <div className={i % 2 ? "lg:order-2" : ""}>
                <div data-trade-mask className="relative aspect-[4/5] overflow-hidden rounded-[2rem] will-move lg:sticky lg:top-24">
                  <img
                    data-trade-img
                    src={s.img}
                    alt={`${s.name} — ${s.text}`}
                    loading={i === 0 ? "eager" : "lazy"}
                    className="absolute inset-0 h-full w-full object-cover will-move"
                  />
                </div>
              </div>

              <div>
                <p data-reveal className={`eyebrow ${dark ? "text-cream/70" : "text-burgundy"}`}>{s.kicker}</p>
                <h2 data-lines className={`mt-4 font-display text-[clamp(2.8rem,6vw,5.8rem)] ${dark ? "text-cream" : "text-burgundy"}`}>
                  <span className="block overflow-hidden"><span data-line className="block">{s.name}</span></span>
                  <span className="block overflow-hidden">
                    <span data-line className={`block font-serif-i normal-case tracking-normal ${dark ? "text-cream-deep" : ""}`}>
                      in Ghaziabad
                    </span>
                  </span>
                </h2>
                <p data-reveal className="mt-6 font-serif-i text-2xl leading-snug md:text-3xl">{s.intro}</p>
                <p data-reveal className={`mt-5 max-w-xl leading-relaxed md:text-lg ${dark ? "text-cream/75" : "text-ink/75"}`}>{s.about}</p>

                <ul data-trade-jobs className="mt-10">
                  {s.jobs.map((job, j) => (
                    <li key={job.title} className="relative">
                      <span data-trade-rule className={`absolute inset-x-0 top-0 h-px origin-left ${dark ? "bg-cream/20" : "bg-burgundy/25"}`} />
                      <div data-trade-job data-cursor className="group grid grid-cols-[auto_minmax(0,1fr)] items-baseline gap-5 py-5 transition-transform duration-500 hover:translate-x-2">
                        <span className={`font-display text-2xl ${dark ? "text-cream/35" : "text-burgundy/40"}`}>0{j + 1}</span>
                        <span>
                          <span className="block text-lg font-semibold md:text-xl">{job.title}</span>
                          <span className={`mt-1 block ${dark ? "text-cream/70" : "text-ink/70"}`}>{job.text}</span>
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>

                {s.menu ? (
                  <div data-trade-menu className="mt-10">
                    <p className={`eyebrow ${dark ? "text-cream/60" : "text-burgundy"}`}>Listed prices</p>
                    <ul className="mt-4 flex flex-wrap gap-2.5">
                      {s.menu.map((m) => (
                        <li
                          key={m.name}
                          data-trade-chip
                          className={`rounded-full border px-4 py-2 text-sm ${dark ? "border-cream/30 text-cream" : "border-burgundy/30 text-ink"}`}
                        >
                          {m.name} <span className={dark ? "text-cream-deep" : "text-burgundy"}>· from {m.from}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}

                <div data-reveal className="mt-10">
                  <Magnetic>
                    <a
                      href={s.href}
                      className={`group/b inline-flex items-center gap-4 rounded-full py-2 pl-6 pr-2 text-sm font-semibold uppercase tracking-wider ${dark ? "bg-cream-grad text-ink shadow-glow" : "bg-burgundy text-cream"}`}
                    >
                      Book {s.name.toLowerCase()}
                      <span className={`grid size-10 place-items-center rounded-full transition-transform duration-500 group-hover/b:rotate-45 ${dark ? "bg-burgundy text-cream" : "bg-cream text-ink"}`}>
                        <ArrowUpRight className="size-4" />
                      </span>
                    </a>
                  </Magnetic>
                </div>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
