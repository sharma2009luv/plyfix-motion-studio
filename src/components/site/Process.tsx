import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CalendarCheck, KeyRound, UserCheck, Wrench } from "lucide-react";
import wrench from "@/assets/tool-wrench.webp.asset.json";
import { STEPS } from "@/lib/site";

const ICONS = [CalendarCheck, UserCheck, Wrench, KeyRound];

/** The four steps slide past sideways while a wrench travels the progress line. */
export function Process() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const line = useRef<HTMLDivElement>(null);
  const runner = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const el = root.current;
    const tr = track.current;
    if (!el || !tr) return;
    gsap.registerPlugin(ScrollTrigger);
    const panels = Array.from(tr.querySelectorAll<HTMLElement>("[data-step]"));
    const render = (p: number) => {
      const W = window.innerWidth;
      const max = Math.max(0, tr.scrollWidth - W);
      tr.style.transform = `translate3d(${-p * max}px, 0, 0)`;
      if (line.current) line.current.style.transform = `scaleX(${p})`;
      if (runner.current) {
        const lw = runner.current.parentElement?.clientWidth ?? 0;
        runner.current.style.transform = `translate3d(${p * lw - 32}px, -50%, 0) rotate(${p * 720}deg)`;
      }
      for (const panel of panels) {
        const r = panel.getBoundingClientRect();
        const c = (r.left + r.width / 2 - W / 2) / W;
        const numEl = panel.querySelector<HTMLElement>("[data-step-num]");
        if (numEl) numEl.style.transform = `translate3d(${c * -120}px, 0, 0)`;
        panel.style.opacity = String(1 - Math.min(0.65, Math.abs(c) * 0.9));
      }
    };
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => render(self.progress),
      onRefresh: (self) => render(self.progress),
    });
    render(0);
    return () => st.kill();
  }, []);

  return (
    <section ref={root} id="how" className="relative h-[420vh] bg-burgundy">
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden grain">
        <div className="absolute inset-0 bg-[radial-gradient(70%_70%_at_15%_20%,oklch(0.345_0.125_19),transparent_70%)]" />
        <div ref={track} className="relative z-10 flex w-max items-stretch gap-6 px-5 will-move md:gap-10 md:px-12">
          <div className="flex w-[82vw] shrink-0 flex-col justify-center md:w-[42vw]">
            <p data-reveal className="eyebrow text-cream/70">How it works</p>
            <h2 data-lines className="mt-4 font-display text-[clamp(2.8rem,6.4vw,6.4rem)] text-cream">
              <span className="block overflow-hidden"><span data-line className="block">From booking</span></span>
              <span className="block overflow-hidden"><span data-line className="block">to fixed in</span></span>
              <span className="block overflow-hidden">
                <span data-line className="block">
                  <span className="font-serif-i normal-case tracking-normal text-cream-deep">four</span> steps
                </span>
              </span>
            </h2>
            <p data-reveal className="mt-5 max-w-md text-cream/75">
              A simple process designed to get a verified expert to your door quickly.
            </p>
          </div>

          {STEPS.map((s, i) => {
            const Icon = ICONS[i] ?? Wrench;
            return (
              <article
                key={s.title}
                data-step
                data-cursor
                className="relative flex h-[62svh] max-h-[560px] w-[80vw] shrink-0 flex-col justify-between overflow-hidden rounded-[2rem] border border-cream/15 bg-oxblood/60 p-7 backdrop-blur-sm will-move md:w-[38vw] md:p-10"
              >
                <span
                  data-step-num
                  aria-hidden
                  className="absolute -right-4 -top-10 font-display text-[16rem] leading-none text-outline will-move md:text-[22rem]"
                >
                  {i + 1}
                </span>
                <span className="relative grid size-14 place-items-center rounded-full bg-cream text-ink">
                  <Icon className="size-6" />
                </span>
                <div className="relative">
                  <p className="eyebrow text-cream/60">Step 0{i + 1}</p>
                  <h3 className="mt-3 font-display text-4xl text-cream md:text-6xl">{s.title}</h3>
                  <p className="mt-4 max-w-md text-cream/80 md:text-lg">{s.text}</p>
                </div>
              </article>
            );
          })}
          <div className="w-[6vw] shrink-0" />
        </div>

        <div className="absolute inset-x-5 bottom-10 z-10 h-px bg-cream/20 md:inset-x-12">
          <div ref={line} className="h-full origin-left scale-x-0 bg-cream" />
          <img
            ref={runner}
            src={wrench.url}
            alt=""
            loading="lazy"
            className="absolute left-0 top-1/2 size-16 will-move"
          />
        </div>
      </div>
    </section>
  );
}
