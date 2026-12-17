import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import wrench from "@/assets/tool-wrench.webp.asset.json";
import hammer from "@/assets/tool-hammer.webp.asset.json";
import roller from "@/assets/tool-roller.webp.asset.json";
import { LEGAL, NAV_LINKS, SITE, waLink } from "@/lib/site";
import { scrollToTarget } from "@/lib/lenis-store";
import { Logo } from "./Logo";
import { Magnetic } from "./Magnetic";

const LINES = ["Need it fixed?", "Call PLYFIX."];

/** The sign-off: letters fall into place, tools drift past, then the footer. */
export function Closing() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from("[data-c-char]", {
        yPercent: 120,
        rotate: 12,
        ease: "expo.out",
        duration: 1.1,
        stagger: 0.025,
        scrollTrigger: { trigger: "[data-c-title]", start: "top 80%" },
      });
      gsap.utils.toArray<HTMLElement>("[data-c-tool]").forEach((tool, i) => {
        gsap.fromTo(
          tool,
          { yPercent: 60, rotate: -40 + i * 30 },
          {
            yPercent: -60,
            rotate: 50 - i * 35,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });
      gsap.fromTo(
        "[data-c-big]",
        { xPercent: 8 },
        { xPercent: -18, ease: "none", scrollTrigger: { trigger: "[data-c-big]", start: "top bottom", end: "bottom top", scrub: true } },
      );
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <footer ref={root} className="relative overflow-hidden bg-stage grain">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <img data-c-tool src={wrench.url} alt="" loading="lazy" className="absolute left-[2%] top-[8%] w-32 opacity-90 will-move md:w-56" />
        <img data-c-tool src={hammer.url} alt="" loading="lazy" className="absolute right-[3%] top-[18%] w-32 opacity-90 will-move md:w-60" />
        <img data-c-tool src={roller.url} alt="" loading="lazy" className="absolute left-[38%] top-[46%] hidden w-44 opacity-60 will-move lg:block" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 pb-10 pt-28 text-center md:px-12 md:pt-44">
        <p data-reveal className="eyebrow text-cream/70">A verified expert is a few taps away</p>
        <h2 data-c-title className="mt-6 font-display text-[clamp(3.2rem,12vw,12.5rem)] text-cream">
          {LINES.map((line, li) => (
            <span key={line} className="block overflow-hidden pb-[0.04em]" aria-label={line}>
              {line.split("").map((ch, i) => (
                <span
                  key={i}
                  data-c-char
                  aria-hidden
                  className={`inline-block will-move ${li === 1 ? "text-cream-deep" : ""}`}
                >
                  {ch === " " ? "\u00A0" : ch}
                </span>
              ))}
            </span>
          ))}
        </h2>
        <p data-reveal className="mx-auto mt-6 max-w-xl text-cream/80 md:text-lg">
          Whether it is a dripping tap or a full bathroom fitting, a verified expert is a few taps away.
        </p>

        <div data-reveal className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Magnetic>
            <a
              href={SITE.phoneHref}
              className="group/c inline-flex items-center gap-4 rounded-full bg-cream-grad py-2.5 pl-3 pr-8 text-lg font-semibold text-ink shadow-glow md:text-2xl"
            >
              <span className="grid size-14 place-items-center rounded-full bg-burgundy text-cream transition-transform duration-500 group-hover/c:rotate-[20deg]">
                <Phone className="size-6" />
              </span>
              {SITE.phone}
            </a>
          </Magnetic>
          <Magnetic>
            <a
              href={waLink("Hi PLYFIX, I need help with ")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 rounded-full border border-cream/60 px-8 py-[1.45rem] font-semibold text-cream transition-colors duration-300 hover:bg-cream hover:text-ink"
            >
              <MessageCircle className="size-5" /> WhatsApp us
            </a>
          </Magnetic>
          <Magnetic>
            <a
              href={SITE.book}
              className="inline-flex items-center gap-3 rounded-full border border-cream/60 px-8 py-[1.45rem] font-semibold text-cream transition-colors duration-300 hover:bg-cream hover:text-ink"
            >
              Book a Service <ArrowRight className="size-5" />
            </a>
          </Magnetic>
        </div>
      </div>

      <div data-c-big aria-hidden className="relative z-10 mt-10 whitespace-nowrap font-display text-[30vw] leading-[0.8] text-outline will-move">
        PLYFIX PLYFIX PLYFIX
      </div>

      <div className="relative z-10 border-t border-cream/15">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-5 py-12 text-cream md:grid-cols-[1.3fr_1fr_1fr] md:px-12">
          <div>
            <Logo className="text-4xl" />
            <p className="mt-6 max-w-sm text-sm text-cream/70">
              Professional plumbing and home repair at your doorstep in Ghaziabad. Repair • Install • Replace.
            </p>
          </div>
          <div>
            <p className="eyebrow text-cream/50">Explore</p>
            <ul className="mt-4 space-y-2">
              {NAV_LINKS.map((l) => (
                <li key={l.target}>
                  <button
                    onClick={() => scrollToTarget(l.target)}
                    className="text-cream/85 underline-offset-4 transition-all duration-300 hover:translate-x-1 hover:underline"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow text-cream/50">Contact</p>
            <ul className="mt-4 space-y-2 text-cream/85">
              <li><a href={SITE.phoneHref} className="hover:underline">{SITE.phone}</a></li>
              <li><a href={`mailto:${SITE.email}`} className="hover:underline">{SITE.email}</a></li>
              <li className="text-cream/70">{SITE.address}</li>
            </ul>
          </div>
        </div>
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-5 pb-8 text-xs text-cream/55 md:px-12">
          <span>© {new Date().getFullYear()} PLYFIX. All rights reserved.</span>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {LEGAL.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="hover:text-cream hover:underline">{l.label}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
