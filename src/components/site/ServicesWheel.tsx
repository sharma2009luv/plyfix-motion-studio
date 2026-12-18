import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/lib/site";
import { clamp, easeInOutCubic, lerp } from "@/lib/scroll-math";

const N = SERVICES.length;

/** Service cards ride the rim of a huge wheel that turns as you scroll. */
export function ServicesWheel() {
  const root = useRef<HTMLElement>(null);
  const hub = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLAnchorElement | null)[]>([]);
  const inners = useRef<(HTMLDivElement | null)[]>([]);
  const head = useRef<HTMLDivElement>(null);
  const num = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const ringDeco = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    gsap.registerPlugin(ScrollTrigger);
    const fan = { v: 0 };
    let progress = 0;
    let active = -1;

    const render = () => {
      const W = window.innerWidth;
      const H = window.innerHeight;
      const mobile = W < 768;
      const headBottom = head.current ? head.current.offsetTop + head.current.offsetHeight : H * 0.36;
      const room = H - headBottom - (mobile ? 96 : 110);
      const cw = clamp(room / 1.5, 170, mobile ? Math.min(260, W * 0.64) : 330);
      const ch = cw * 1.36;
      const R = mobile ? W * 1.7 : Math.max(1250, W * 0.95);
      const step = ((cw * 1.2) / R) * (180 / Math.PI);
      // Dwell on each card, then swing quickly to the next.
      const raw = progress * (N - 1);
      const shift = Math.floor(raw) + easeInOutCubic(raw - Math.floor(raw));
      if (hub.current) hub.current.style.top = `${headBottom + 34 + ch * 0.54}px`;
      for (let i = 0; i < N; i++) {
        const card = cards.current[i];
        const inner = inners.current[i];
        if (!card || !inner) continue;
        const d = i - shift;
        const near = clamp(1 - Math.abs(d));
        card.style.width = `${cw}px`;
        card.style.height = `${ch}px`;
        card.style.left = `${-cw / 2}px`;
        card.style.top = `${-ch / 2}px`;
        card.style.transformOrigin = `50% ${R + ch / 2}px`;
        card.style.transform = `rotate(${d * step * fan.v}deg)`;
        card.style.zIndex = String(10 + Math.round(near * 10));
        inner.style.transform = `scale(${lerp(0.9, 1.08, near)}) translateY(${lerp(0, -18, near)}px)`;
        inner.style.filter = `brightness(${lerp(0.55, 1, near)})`;
      }
      if (ringDeco.current) {
        ringDeco.current.style.width = ringDeco.current.style.height = `${R * 2 - ch * 0.2}px`;
        ringDeco.current.style.transform = `translate(-50%, 0) rotate(${-shift * step}deg)`;
        ringDeco.current.style.top = `${ch * 0.1}px`;
      }
      if (bar.current) bar.current.style.transform = `scaleX(${progress})`;
      const idx = Math.round(shift);
      if (idx !== active) {
        active = idx;
        const svc = SERVICES[idx];
        if (svc && num.current) {
          num.current.textContent = String(idx + 1).padStart(2, "0");
          gsap.fromTo(num.current, { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.6, ease: "expo.out", overwrite: true });
        }
      }
    };

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          progress = self.progress;
          render();
        },
        onRefresh: render,
      });
      gsap.to(fan, {
        v: 1,
        duration: 1.6,
        ease: "expo.out",
        onUpdate: render,
        scrollTrigger: { trigger: el, start: "top 55%", toggleActions: "play none none reverse" },
      });
    }, el);
    render();
    window.addEventListener("resize", render);
    return () => {
      ctx.revert();
      window.removeEventListener("resize", render);
    };
  }, []);

  return (
    <section ref={root} id="services" className="relative h-[320vh] bg-oxblood">
      <div className="sticky top-0 h-[100svh] overflow-hidden grain">
        <div className="absolute inset-0 bg-[radial-gradient(80%_60%_at_50%_100%,oklch(0.345_0.125_19/0.9),transparent_70%)]" />

        <div ref={head} className="relative z-20 mx-auto flex max-w-[1440px] flex-col items-center px-5 pt-20 text-center md:pt-[clamp(4.5rem,10svh,6rem)]">
          <p data-reveal className="eyebrow text-cream/70">Our services</p>
          <h2 data-lines className="mt-3 font-display text-[clamp(2rem,min(4.6vw,8svh),4.4rem)] text-cream">
            <span className="block overflow-hidden"><span data-line className="block">Home repair services</span></span>
            <span className="block overflow-hidden">
              <span data-line className="block">
                in <span className="font-serif-i normal-case tracking-normal text-cream-deep">Ghaziabad</span>
              </span>
            </span>
          </h2>
          <p data-reveal className="mt-3 max-w-xl text-sm text-cream/75 md:text-base">
            Choose a trade, then pick the exact job. Every bookable service shows its price before you book.
          </p>
        </div>

        <div ref={hub} className="absolute left-1/2 z-10">
          <div ref={ringDeco} aria-hidden className="absolute left-0 rounded-full border border-dashed border-cream/15" />
          {SERVICES.map((s, i) => (
            <Link
              key={s.name}
              to="/services"
              hash={s.slug}
              ref={(node) => {
                cards.current[i] = node;
              }}
              className="group absolute block will-move"
              aria-label={`${s.name}: ${s.text}`}
            >
              <div
                ref={(node) => {
                  inners.current[i] = node;
                }}
                className="relative h-full w-full overflow-hidden rounded-[1.75rem] border border-cream/20 bg-burgundy shadow-card will-move"
              >
                <img
                  src={s.img}
                  alt={s.name}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-linear-to-t from-oxblood via-oxblood/30 to-transparent" />
                <span className="absolute left-4 top-4 rounded-full border border-cream/40 bg-oxblood/50 px-3 py-1 text-[0.62rem] uppercase tracking-[0.2em] text-cream backdrop-blur-sm">
                  {s.kicker}
                </span>
                <span className="absolute right-4 top-4 grid size-10 place-items-center rounded-full bg-cream text-ink transition-transform duration-500 group-hover:rotate-45">
                  <ArrowUpRight className="size-4" />
                </span>
                <div className="absolute inset-x-0 bottom-0 p-5 text-left">
                  <h3 className="font-display text-3xl text-cream md:text-4xl">{s.name}</h3>
                  <p className="mt-2 text-sm leading-snug text-cream/80">{s.text}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="absolute inset-x-0 bottom-6 z-20 mx-auto flex max-w-[1440px] items-end justify-between gap-6 px-5 md:bottom-8 md:px-12">
          <div className="flex items-baseline gap-4 text-cream">
            <span ref={num} className="inline-block font-display text-4xl tabular-nums md:text-6xl">01</span>
            <span className="text-sm text-cream/50">/ 0{N}</span>
          </div>
          <div className="h-px w-28 bg-cream/20 md:w-64">
            <div ref={bar} className="h-full origin-left scale-x-0 bg-cream" />
          </div>
        </div>
      </div>
    </section>
  );
}
