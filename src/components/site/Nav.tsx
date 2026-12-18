import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Menu, X } from "lucide-react";
import { NAV_LINKS, SITE } from "@/lib/site";
import { getLenis } from "@/lib/lenis-store";
import { Logo } from "./Logo";
import { Magnetic } from "./Magnetic";

export function Nav({ ready }: { ready: boolean }) {
  const bar = useRef<HTMLElement>(null);
  const overlay = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const toggled = useRef(false);

  // Drop in after the curtain lifts, then hide on scroll down / show on scroll up.
  useEffect(() => {
    const el = bar.current;
    if (!el) return;
    if (!ready) {
      gsap.set(el, { yPercent: -130 });
      return;
    }
    gsap.to(el, { yPercent: 0, duration: 1.2, ease: "expo.out", delay: 0.25 });
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      const down = y > last && y > 160;
      last = y;
      gsap.to(el, { yPercent: down ? -130 : 0, duration: 0.6, ease: "power3.out", overwrite: "auto" });
      el.dataset["solid"] = y > 40 ? "1" : "0";
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [ready]);

  useEffect(() => {
    const el = overlay.current;
    if (!el) return;
    if (open) {
      toggled.current = true;
      getLenis()?.stop();
      gsap.set(el, { display: "flex" });
      gsap.fromTo(el, { clipPath: "circle(0% at 92% 6%)" }, { clipPath: "circle(150% at 92% 6%)", duration: 0.9, ease: "expo.inOut" });
      gsap.fromTo(
        el.querySelectorAll("[data-m-link]"),
        { yPercent: 120 },
        { yPercent: 0, duration: 0.9, ease: "expo.out", stagger: 0.07, delay: 0.3 },
      );
    } else if (toggled.current) {
      getLenis()?.start();
      gsap.to(el, {
        clipPath: "circle(0% at 92% 6%)",
        duration: 0.6,
        ease: "expo.inOut",
        onComplete: () => gsap.set(el, { display: "none" }),
      });
    }
  }, [open]);

  return (
    <>
      <header
        ref={bar}
        className="group fixed inset-x-0 top-0 z-50 flex items-center justify-between border-b border-transparent px-5 py-4 transition-[background-color,border-color,padding] duration-500 data-[solid=1]:border-cream/10 data-[solid=1]:bg-oxblood/85 data-[solid=1]:py-3 data-[solid=1]:backdrop-blur-md md:px-10 md:py-5"
      >
        <Link to="/" onClick={() => setOpen(false)} className="text-[1.55rem] text-cream md:text-[1.9rem]" aria-label="PLYFIX home">
          <Logo />
        </Link>

        <nav
          aria-label="Main"
          className="hidden items-center gap-1 rounded-full border border-cream/20 bg-oxblood/40 px-2 py-1.5 backdrop-blur-md lg:flex"
        >
          {NAV_LINKS.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeOptions={{ exact: true }}
              className="relative overflow-hidden rounded-full px-4 py-2 text-sm text-cream/85 transition-colors duration-300 hover:bg-cream hover:text-ink data-[status=active]:bg-cream/15 data-[status=active]:text-cream"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Magnetic>
            <a
              href={SITE.book}
              className="group/cta hidden items-center gap-3 rounded-full bg-cream-grad py-1.5 pl-5 pr-1.5 text-sm font-semibold text-ink shadow-glow sm:inline-flex"
            >
              Book a Service
              <span className="grid size-9 place-items-center rounded-full bg-burgundy text-cream transition-transform duration-500 group-hover/cta:rotate-[-45deg]">
                <ArrowRight className="size-4" />
              </span>
            </a>
          </Magnetic>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="relative z-[60] grid size-11 place-items-center rounded-full border border-cream/30 bg-oxblood/50 text-cream backdrop-blur-md lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </header>

      <div
        ref={overlay}
        className="fixed inset-0 z-[45] hidden flex-col justify-between bg-burgundy px-6 pb-10 pt-28 grain lg:!hidden"
        style={{ clipPath: "circle(0% at 92% 6%)" }}
      >
        <ul className="relative z-10 space-y-1">
          {NAV_LINKS.map((l, i) => (
            <li key={l.to} className="overflow-hidden">
              <Link
                data-m-link
                to={l.to}
                onClick={() => setOpen(false)}
                className="flex w-full items-baseline gap-4 py-1 text-left font-display text-[13vw] leading-none text-cream"
              >
                <span className="font-sans text-xs font-normal tracking-widest text-cream/50">0{i + 1}</span>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="relative z-10 space-y-3 text-cream">
          <a href={SITE.phoneHref} className="block font-serif-i text-3xl">
            {SITE.phone}
          </a>
          <a
            href={SITE.book}
            className="inline-flex items-center gap-3 rounded-full bg-cream px-6 py-3 text-sm font-semibold text-ink"
          >
            Book a Service <ArrowRight className="size-4" />
          </a>
        </div>
      </div>
    </>
  );
}
