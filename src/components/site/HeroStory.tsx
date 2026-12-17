import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowRight, BadgeCheck, Droplet, Hammer, IndianRupee, MapPin, PaintRoller, Wallet, Zap } from "lucide-react";
import boxOpen from "@/assets/toolbox-open.webp.asset.json";
import lidInsideImg from "@/assets/toolbox-lid-inside.webp.asset.json";
import lidFrontImg from "@/assets/toolbox-lid-front.webp.asset.json";
import { TOOLS, SITE } from "@/lib/site";
import { scrollToTarget } from "@/lib/lenis-store";
import { clamp, easeInCubic, easeInOutCubic, easeOutCubic, lerp, seg, smooth } from "@/lib/scroll-math";
import { Magnetic } from "./Magnetic";

const TAU = Math.PI * 2;
const N = TOOLS.length;
/** Where the front rim of the open box sits, as a fraction of the image height. */
const RIM = 0.596;
/** Where the hinge sits, as a fraction of the image height: the body is drawn below it, the lid above. */
const HINGE = 0.48;

const TRADES = [
  { icon: Droplet, label: "Plumbing" },
  { icon: Zap, label: "Electrical" },
  { icon: Hammer, label: "Carpentry" },
  { icon: PaintRoller, label: "Painting" },
];

const BADGES = [
  { icon: BadgeCheck, a: "Verified", b: "Professionals" },
  { icon: IndianRupee, a: "Transparent", b: "Pricing" },
  { icon: Wallet, a: "Pay After", b: "Service" },
];

/**
 * The pinned opening story. The toolbox drops in, and scrolling opens it, lifts the tools out
 * one by one, carries them once around the box, and names each trade as it passes the front.
 * Every position is a pure function of scroll progress, so it plays backwards on scroll-up.
 */
export function HeroStory({ ready }: { ready: boolean }) {
  const story = useRef<HTMLElement>(null);
  const lidRig = useRef<HTMLDivElement>(null);
  const lidStage = useRef<HTMLDivElement>(null);
  const lid = useRef<HTMLDivElement>(null);
  const lidInside = useRef<HTMLImageElement>(null);
  const lidFront = useRef<HTMLImageElement>(null);
  const back = useRef<HTMLImageElement>(null);
  const front = useRef<HTMLImageElement>(null);
  const tools = useRef<(HTMLImageElement | null)[]>([]);
  const beat1 = useRef<HTMLDivElement>(null);
  const beat2 = useRef<HTMLDivElement>(null);
  const beat3 = useRef<HTMLDivElement>(null);
  const labelNum = useRef<HTMLSpanElement>(null);
  const labelTrade = useRef<HTMLSpanElement>(null);
  const labelLine = useRef<HTMLSpanElement>(null);
  const bgText = useRef<HTMLDivElement>(null);
  const halo = useRef<HTMLDivElement>(null);
  const shadow = useRef<HTMLDivElement>(null);
  const hint = useRef<HTMLDivElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const intro = useRef({ drop: 1, alpha: 0 });

  // Entrance: copy rises line by line while the box falls into place.
  useEffect(() => {
    const el = story.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      if (!ready) {
        gsap.set("[data-h-line]", { yPercent: 115 });
        gsap.set("[data-h-fade]", { autoAlpha: 0, y: 24 });
        return;
      }
      gsap.to("[data-h-line]", { yPercent: 0, duration: 1.3, ease: "expo.out", stagger: 0.09, delay: 0.15 });
      gsap.to("[data-h-fade]", { autoAlpha: 1, y: 0, duration: 1.1, ease: "expo.out", stagger: 0.07, delay: 0.55 });
      gsap.to(intro.current, { alpha: 1, duration: 0.5, delay: 0.2 });
      gsap.to(intro.current, { drop: 0, duration: 1.5, ease: "bounce.out", delay: 0.2 });
    }, el);
    return () => ctx.revert();
  }, [ready]);

  // The scene itself.
  useEffect(() => {
    const el = story.current;
    if (!el) return;
    let W = window.innerWidth;
    let H = window.innerHeight;
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    let lastFront = -1;

    const onResize = () => {
      W = window.innerWidth;
      H = window.innerHeight;
    };
    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointer.tx = (e.clientX / W) * 2 - 1;
      pointer.ty = (e.clientY / H) * 2 - 1;
    };
    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onPointer, { passive: true });

    const show = (node: HTMLElement | null, opacity: number, y = 0) => {
      if (!node) return;
      node.style.opacity = String(opacity);
      node.style.visibility = opacity <= 0.01 ? "hidden" : "visible";
      node.style.transform = `translate3d(0, ${y}px, 0)`;
    };

    const render = () => {
      const rect = el.getBoundingClientRect();
      if (rect.bottom < -80 || rect.top > H + 80) return;
      const p = clamp(-rect.top / Math.max(1, rect.height - H));
      const t = gsap.ticker.time;
      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;

      const mobile = W <= 820;
      const u = mobile ? W / 400 : Math.min(W / 1440, H / 810);

      // Box: from its hero spot to centre stage.
      const k = easeInOutCubic(seg(p, 0.03, 0.15));
      const out = easeInCubic(seg(p, 0.9, 1));
      const bw = mobile ? W * 0.74 : 540 * u;
      const bh = bw * 0.75;
      const x0 = mobile ? W / 2 : W / 2 + 300 * u;
      const y0 = mobile ? H - bh * 0.62 - 24 : H / 2 + 95 * u;
      const x1 = W / 2;
      const y1 = mobile ? H * 0.5 + bh * 0.75 : H / 2 + 150 * u;
      const s = lerp(1, mobile ? 0.86 : 0.8, k) * (1 - 0.25 * out);
      const open = easeInOutCubic(seg(p, 0.035, 0.155));
      const cx = lerp(x0, x1, k) + pointer.x * 14 * u;
      const cy =
        lerp(y0, y1, k) + Math.sin(t * 1.1) * 6 * u - intro.current.drop * H * 0.9 + pointer.y * 8 * u + out * H * 0.12;
      const pop = 1 + 0.05 * Math.sin(Math.PI * open);
      const tilt = Math.sin(t * 0.7) * 1.2 - intro.current.drop * 14;
      const boxT = `translate3d(${cx - bw / 2}px, ${cy - bh / 2}px, 0) rotate(${tilt}deg) scale(${s * pop})`;
      const boxAlpha = intro.current.alpha * (1 - out);
      for (const img of [back.current, front.current]) {
        if (!img) continue;
        img.style.width = `${bw}px`;
        img.style.transform = boxT;
        img.style.opacity = String(boxAlpha);
      }
      // The lid is a real hinged tray: it swings up from flat on the box to standing open.
      if (lidRig.current && lidStage.current && lid.current) {
        lidRig.current.style.width = `${bw}px`;
        lidRig.current.style.height = `${bh}px`;
        lidRig.current.style.transform = boxT;
        lidRig.current.style.opacity = String(boxAlpha);
        lidStage.current.style.transform = `scale(${bw / 1200})`;
        lid.current.style.transform = `rotateX(${-90 * (1 - open)}deg)`;
        if (lidInside.current) lidInside.current.style.filter = `brightness(${lerp(0.4, 1, smooth(open))})`;
        if (lidFront.current) {
          lidFront.current.style.opacity = String(1 - seg(open, 0.82, 1));
          lidFront.current.style.filter = `brightness(${lerp(1, 1.25, open)})`;
        }
      }

      const bws = bw * s;
      const bhs = bh * s;

      if (halo.current) {
        const d = (mobile ? W * 1.15 : 760 * u) * lerp(1, 1.25, k);
        halo.current.style.width = halo.current.style.height = `${d}px`;
        halo.current.style.transform = `translate3d(${cx - d / 2}px, ${cy - d / 2 - bhs * 0.2}px, 0)`;
        halo.current.style.opacity = String(intro.current.alpha * (1 - out));
      }
      if (shadow.current) {
        shadow.current.style.width = `${bws * 1.1}px`;
        shadow.current.style.transform = `translate3d(${cx - (bws * 1.1) / 2}px, ${cy + bhs * 0.42}px, 0)`;
        shadow.current.style.opacity = String(boxAlpha * 0.9);
      }

      // Tools: out of the box one by one, then once around it.
      const Rx = (mobile ? W * 0.36 : 440 * u) * (1 + out * 1.4);
      const Ry = Rx * (mobile ? 0.3 : 0.2);
      const ts = mobile ? W * 0.3 : 190 * u;
      const ringY = cy - bhs * (mobile ? 0.86 : 0.64);
      const theta = p * TAU * 1.2 + t * 0.1;
      let frontIdx = -1;
      let frontZ = -2;
      for (let i = 0; i < N; i++) {
        const img = tools.current[i];
        if (!img) continue;
        const start = 0.15 + i * 0.036;
        const e = easeOutCubic(seg(p, start, start + 0.11));
        const a = theta + (i * TAU) / N;
        const z = Math.cos(a);
        const depth = (z + 1) / 2;
        const sx = cx + (i - (N - 1) / 2) * bws * 0.06;
        const sy = cy + bhs * 0.2;
        const tx = cx + Math.sin(a) * Rx + pointer.x * lerp(8, 34, depth) * u;
        const ty = ringY + z * Ry + Math.sin(t * 1.3 + i * 1.7) * 7 * u;
        const x = lerp(sx, tx, e);
        const y = lerp(sy, ty, e) - Math.sin(Math.PI * e) * bhs * 0.3;
        const sc = lerp(0.42, lerp(0.58, 1.14, depth), e);
        const rot = (1 - e) * (-80 + i * 22) + Math.sin(t * 0.9 + i) * 4;
        img.style.width = `${ts}px`;
        img.style.transform = `translate3d(${x - ts / 2}px, ${y - ts / 2}px, 0) rotate(${rot}deg) scale(${sc})`;
        img.style.opacity = String(seg(e, 0.02, 0.14) * (1 - out) * intro.current.alpha);
        img.style.zIndex = e < 0.7 || z < 0 ? "11" : String(20 + Math.round(z * 10));
        img.style.filter = `brightness(${lerp(0.9, lerp(0.5, 1.06, depth), e)})`;
        if (e > 0.9 && z > frontZ) {
          frontZ = z;
          frontIdx = i;
        }
      }

      // Copy beats: the centred titles sit just above the ring, never under the nav.
      const labelTop = Math.max(mobile ? 84 : 78, ringY - Ry - ts * 0.62 - (mobile ? 150 : 190 * u));
      if (beat2.current) beat2.current.style.top = `${labelTop}px`;
      if (beat3.current) beat3.current.style.top = `${labelTop}px`;

      // Copy beats.
      show(beat1.current, 1 - smooth(seg(p, 0.015, 0.075)), -seg(p, 0, 0.1) * 70);
      const b2 = smooth(seg(p, 0.1, 0.17)) * (1 - smooth(seg(p, 0.4, 0.46)));
      show(beat2.current, b2, (1 - easeOutCubic(seg(p, 0.1, 0.18))) * 30 - seg(p, 0.4, 0.46) * 30);
      const b3 = smooth(seg(p, 0.47, 0.53)) * (1 - smooth(seg(p, 0.86, 0.92)));
      show(beat3.current, b3, (1 - easeOutCubic(seg(p, 0.47, 0.54))) * 30);
      if (frontIdx >= 0 && frontIdx !== lastFront && b3 > 0) {
        lastFront = frontIdx;
        const tool = TOOLS[frontIdx];
        if (tool && labelTrade.current && labelLine.current && labelNum.current) {
          labelNum.current.textContent = `${String(frontIdx + 1).padStart(2, "0")} / ${String(N).padStart(2, "0")}`;
          labelTrade.current.textContent = tool.trade;
          labelLine.current.textContent = tool.line;
          gsap.fromTo(
            [labelTrade.current, labelLine.current],
            { yPercent: 100, opacity: 0 },
            { yPercent: 0, opacity: 1, duration: 0.6, ease: "expo.out", stagger: 0.05, overwrite: true },
          );
        }
      }

      if (bgText.current) {
        bgText.current.style.transform = `translate3d(${-p * 45}%, 0, 0)`;
        bgText.current.style.opacity = String(1 - out);
      }
      if (hint.current) hint.current.style.opacity = String((1 - seg(p, 0, 0.03)) * intro.current.alpha);
      if (rail.current) rail.current.style.transform = `scaleY(${p})`;
    };

    gsap.ticker.add(render);
    return () => {
      gsap.ticker.remove(render);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointer);
    };
  }, []);

  const layer = "absolute left-0 top-0 h-auto max-w-none select-none will-move pointer-events-none";

  return (
    <section ref={story} id="top" className="relative h-[560vh]" aria-label="PLYFIX — premium home services in Ghaziabad">
      <div className="sticky top-0 h-[100svh] overflow-hidden bg-stage grain">
        {/* drifting dust */}
        <div aria-hidden className="absolute inset-0">
          {Array.from({ length: 14 }, (_, i) => (
            <span
              key={i}
              className="absolute bottom-[-10px] size-1 rounded-full bg-cream/50"
              style={{
                left: `${(i * 37) % 100}%`,
                animation: `dust-rise ${9 + (i % 5) * 2.3}s linear ${-(i * 1.3)}s infinite`,
                ["--dx" as string]: `${(i % 2 ? -1 : 1) * (20 + i * 6)}px`,
              }}
            />
          ))}
        </div>

        <div
          ref={bgText}
          aria-hidden
          className="absolute bottom-[-3vw] left-0 whitespace-nowrap font-display text-[26vw] leading-none text-outline opacity-60 will-move"
        >
          PLYFIX&nbsp;&nbsp;FIX&nbsp;&nbsp;INSTALL&nbsp;&nbsp;MAINTAIN&nbsp;&nbsp;PLYFIX
        </div>

        <div ref={halo} aria-hidden className="absolute left-0 top-0 will-move">
          <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,oklch(0.52_0.19_23/0.55)_0%,transparent_62%)]" />
          <div className="absolute inset-[12%] rounded-full border border-cream/15" />
          <div className="absolute inset-[4%] animate-spin-slow rounded-full border border-dashed border-cream/15" />
        </div>
        <div
          ref={shadow}
          aria-hidden
          className="absolute left-0 top-0 h-10 rounded-[50%] bg-ink/80 blur-2xl will-move"
        />

        {/* the box and its tools, interleaved by z-index */}
        <img
          ref={back}
          src={boxOpen.url}
          alt=""
          width={1200}
          height={900}
          fetchPriority="high"
          className={layer}
          style={{ zIndex: 9, opacity: 0, clipPath: `inset(${HINGE * 100}% 0 0 0)` }}
        />
        <div ref={lidRig} aria-hidden className={layer} style={{ zIndex: 10, opacity: 0 }}>
          <div
            ref={lidStage}
            className="absolute left-0 top-0 origin-top-left"
            style={{ width: 1200, height: 900, perspective: "3362px", perspectiveOrigin: "600px -416px" }}
          >
            <div
              ref={lid}
              className="absolute"
              style={{
                left: 118,
                top: 40,
                width: 964,
                height: 392,
                transformOrigin: "50% 100%",
                transformStyle: "preserve-3d",
                transform: "rotateX(-90deg)",
              }}
            >
              {/* outside of the lid, seen from above while it is shut */}
              <div
                className="absolute inset-0 rounded-[14px]"
                style={{
                  transform: "translateZ(-68px) rotateY(180deg)",
                  backfaceVisibility: "hidden",
                  background:
                    "linear-gradient(to bottom, rgb(226 22 26), rgb(210 24 26) 22%, rgb(204 23 26) 70%, rgb(188 18 22))",
                }}
              />
              {/* front edge of the lid */}
              <img
                ref={lidFront}
                src={lidFrontImg.url}
                alt=""
                className="absolute left-0 top-0 max-w-none"
                style={{ width: 964, height: 68, transformOrigin: "50% 0", transform: "rotateX(-90deg) translateY(68px) scaleY(-1)" }}
              />
              {/* inside of the lid */}
              <img
                ref={lidInside}
                src={lidInsideImg.url}
                alt=""
                className="absolute inset-0 size-full max-w-none"
                style={{ backfaceVisibility: "hidden" }}
              />
            </div>
          </div>
        </div>
        {TOOLS.map((tool, i) => (
          <img
            key={tool.key}
            ref={(node) => {
              tools.current[i] = node;
            }}
            src={tool.src}
            alt=""
            width={560}
            height={560}
            className={layer}
            style={{ zIndex: 11, opacity: 0 }}
          />
        ))}
        <img
          ref={front}
          src={boxOpen.url}
          alt="Red PLYFIX toolbox opening as you scroll"
          width={1200}
          height={900}
          className={layer}
          style={{ zIndex: 12, opacity: 0, clipPath: `inset(${RIM * 100}% 0 0 0)` }}
        />

        {/* beat 1: the headline */}
        <div ref={beat1} className="absolute inset-0 z-30 will-move">
          <div className="mx-auto flex h-full w-full max-w-[1440px] flex-col justify-start px-5 pt-24 md:justify-center md:px-12 md:pt-20">
            <div className="max-w-[46rem]">
              <p data-h-fade className="eyebrow flex items-center gap-2 text-[0.6rem] tracking-[0.22em] text-cream/80 sm:gap-4 sm:text-[0.72rem] sm:tracking-[0.32em]">
                Premium home services <span className="opacity-50">|</span> Ghaziabad
                <span className="hidden h-px w-24 bg-cream/50 sm:block" />
              </p>
              <h1 className="mt-4 font-display text-[clamp(2.7rem,11.5vw,4.6rem)] text-cream md:mt-6 md:text-[clamp(3.2rem,min(6vw,10.5svh),6.5rem)]">
                {["Your home.", "Our expertise.", "Everything fixed."].map((line, i) => (
                  <span key={line} className="block overflow-hidden pb-[0.06em]">
                    <span
                      data-h-line
                      className={`block will-move ${i === 2 ? "bg-linear-to-r from-cream via-cream-deep to-cream bg-clip-text text-transparent" : ""}`}
                    >
                      {line}
                    </span>
                  </span>
                ))}
              </h1>
              <p data-h-fade className="mt-4 max-w-[34rem] text-[0.95rem] leading-relaxed text-cream/85 md:mt-6 md:text-lg">
                Professional home repairs and installations, delivered by verified local experts.
                <span className="hidden sm:inline">
                  {" "}
                  Reliable service, transparent pricing, and the right help at your doorstep.
                </span>
              </p>
              <div data-h-fade className="mt-5 flex flex-wrap items-center gap-3 md:mt-8 md:gap-4">
                <Magnetic>
                  <button
                    onClick={() => scrollToTarget("#services")}
                    className="group/b inline-flex items-center gap-4 rounded-full bg-cream-grad py-2 pl-6 pr-2 text-sm font-semibold uppercase tracking-wider text-ink shadow-glow"
                  >
                    Explore Services
                    <span className="grid size-10 place-items-center rounded-full bg-burgundy text-cream transition-transform duration-500 group-hover/b:translate-x-1">
                      <ArrowRight className="size-4" />
                    </span>
                  </button>
                </Magnetic>
                <Magnetic>
                  <button
                    onClick={() => scrollToTarget("#area")}
                    className="inline-flex items-center gap-3 rounded-full border border-cream/60 px-6 py-[1.05rem] text-sm font-semibold uppercase tracking-wider text-cream transition-colors duration-300 hover:bg-cream hover:text-ink"
                  >
                    Check your PIN code <MapPin className="size-4" />
                  </button>
                </Magnetic>
              </div>
              <ul data-h-fade className="mt-10 hidden items-center gap-6 text-sm text-cream/85 md:flex">
                {BADGES.map((b, i) => (
                  <li key={b.a} className={`flex items-center gap-3 ${i ? "border-l border-cream/25 pl-6" : ""}`}>
                    <b.icon className="size-7 stroke-[1.4]" />
                    <span className="leading-tight">
                      {b.a}
                      <br />
                      {b.b}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <ul data-h-fade className="absolute right-10 top-1/2 hidden -translate-y-[150%] space-y-1 text-sm text-cream 2xl:block">
            {TRADES.map((tr) => (
              <li key={tr.label} className="flex items-center gap-3 border-b border-cream/15 py-2.5 pr-2">
                <span className="grid size-10 place-items-center rounded-full border border-cream/40">
                  <tr.icon className="size-4" />
                </span>
                {tr.label}
              </li>
            ))}
          </ul>
        </div>

        {/* beat 2: the box opens */}
        <div ref={beat2} className="absolute inset-x-0 top-24 z-30 px-5 text-center will-move" style={{ opacity: 0, visibility: "hidden" }}>
          <p className="eyebrow text-cream/70">One team · every trade</p>
          <h2 className="mt-3 font-display text-[clamp(2.4rem,6vw,5.2rem)] text-cream">
            One box. <span className="font-serif-i normal-case tracking-normal">Every</span> fix.
          </h2>
        </div>

        {/* beat 3: each tool names its trade as it passes the front */}
        <div ref={beat3} className="absolute inset-x-0 top-24 z-30 px-5 text-center will-move" style={{ opacity: 0, visibility: "hidden" }}>
          <p className="eyebrow text-cream/70">
            <span ref={labelNum}>01 / 08</span>
          </p>
          <div className="mt-2 overflow-hidden">
            <span ref={labelTrade} className="block font-display text-[clamp(2.6rem,7vw,6rem)] text-cream">
              Plumbing
            </span>
          </div>
          <div className="mt-1 overflow-hidden">
            <span ref={labelLine} className="block font-serif-i text-xl text-cream/85 md:text-2xl">
              Taps, toilets, basins and leaks
            </span>
          </div>
        </div>

        {/* scroll rail + hint */}
        <div aria-hidden className="absolute bottom-8 right-5 top-28 z-30 hidden w-px bg-cream/15 md:right-10 md:block">
          <div ref={rail} className="h-full w-full origin-top scale-y-0 bg-cream" />
        </div>
        <div ref={hint} aria-hidden className="absolute bottom-6 left-1/2 z-30 hidden -translate-x-1/2 flex-col items-center gap-2 text-cream/70 md:flex">
          <span className="grid h-10 w-6 justify-center rounded-full border border-cream/40 pt-2">
            <span className="size-1 rounded-full bg-cream" style={{ animation: "scroll-dot 1.8s ease-in-out infinite" }} />
          </span>
          <span className="eyebrow text-[0.6rem]">Scroll to open</span>
        </div>
        <a href={SITE.phoneHref} className="sr-only">
          Call {SITE.phone}
        </a>
      </div>
    </section>
  );
}
