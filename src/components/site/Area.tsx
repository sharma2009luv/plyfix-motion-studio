import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, MapPin } from "lucide-react";
import { SITE, waLink } from "@/lib/site";
import { Magnetic } from "./Magnetic";

/** A live radar around Kavi Nagar, with a PIN check that hands off to WhatsApp. */
export function Area() {
  const root = useRef<HTMLElement>(null);
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from("[data-radar]", {
        scale: 0.4,
        autoAlpha: 0,
        rotate: -60,
        duration: 1.6,
        ease: "expo.out",
        scrollTrigger: { trigger: el, start: "top 70%" },
      });
      gsap.to("[data-radar-wrap]", {
        yPercent: -10,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  const valid = /^\d{6}$/.test(pin);

  return (
    <section ref={root} id="area" className="relative overflow-hidden bg-oxblood py-24 md:py-36">
      <div className="mx-auto grid max-w-[1440px] items-center gap-14 px-5 md:px-12 lg:grid-cols-2">
        <div data-radar-wrap className="relative mx-auto aspect-square w-full max-w-[560px] will-move">
          <div data-radar className="absolute inset-0 will-move">
            {[1, 0.74, 0.48, 0.22].map((s) => (
              <span
                key={s}
                className="absolute left-1/2 top-1/2 rounded-full border border-cream/20"
                style={{ width: `${s * 100}%`, height: `${s * 100}%`, transform: "translate(-50%, -50%)" }}
              />
            ))}
            {[0, 1.3, 2.6].map((d) => (
              <span
                key={d}
                className="absolute left-1/2 top-1/2 size-full rounded-full border border-cream/60"
                style={{ animation: `radar-ping 3.9s ease-out ${d}s infinite` }}
              />
            ))}
            <span
              className="absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,oklch(0.52_0.19_23/0.7),transparent_28%)]"
              style={{ animation: "radar-sweep 5s linear infinite" }}
            />
            <span className="absolute left-1/2 top-0 h-full w-px bg-cream/10" />
            <span className="absolute left-0 top-1/2 h-px w-full bg-cream/10" />
            <span className="absolute left-[76%] top-[45%] text-[0.65rem] uppercase tracking-widest text-cream/60">5 km</span>
            <span className="absolute left-[90%] top-[45%] text-[0.65rem] uppercase tracking-widest text-cream/60">10 km</span>
          </div>
          <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center">
            <span className="grid size-16 animate-float place-items-center rounded-full bg-cream text-burgundy shadow-glow">
              <MapPin className="size-7" />
            </span>
            <span className="mt-3 rounded-full bg-burgundy px-4 py-1.5 text-sm font-semibold text-cream">Kavi Nagar</span>
          </div>
        </div>

        <div>
          <p data-reveal className="eyebrow text-cream/70">Service area</p>
          <h2 data-lines className="mt-4 font-display text-[clamp(2.6rem,5.6vw,5.4rem)] text-cream">
            <span className="block overflow-hidden"><span data-line className="block">Serving Kavi Nagar</span></span>
            <span className="block overflow-hidden">
              <span data-line className="block">
                &amp; nearby <span className="font-serif-i normal-case tracking-normal text-cream-deep">Ghaziabad</span>
              </span>
            </span>
          </h2>
          <p data-reveal className="mt-6 max-w-xl text-cream/80 md:text-lg">
            We currently serve {SITE.area}. Enter your PIN code to check — if we are not in your area yet, join the
            waitlist and we will tell you when we arrive.
          </p>

          <form
            data-reveal
            className="mt-8 max-w-xl"
            noValidate
            onSubmit={(e) => {
              e.preventDefault();
              if (!valid) {
                setError("Enter your 6-digit PIN code.");
                return;
              }
              setError("");
              window.open(waLink(`Hi PLYFIX, do you serve PIN code ${pin}?`), "_blank", "noopener,noreferrer");
            }}
          >
            <label htmlFor="pin" className="eyebrow text-cream/60">Your PIN code</label>
            <div className="mt-3 flex items-center gap-2 rounded-full border border-cream/30 bg-burgundy/50 p-2 pl-6 transition-colors focus-within:border-cream">
              <input
                id="pin"
                suppressHydrationWarning
                inputMode="numeric"
                autoComplete="postal-code"
                maxLength={6}
                placeholder="201002"
                value={pin}
                onChange={(e) => {
                  setPin(e.target.value.replace(/\D/g, "").slice(0, 6));
                  setError("");
                }}
                aria-invalid={error ? true : undefined}
                aria-describedby="pin-help"
                className="min-w-0 flex-1 bg-transparent font-display text-3xl tracking-[0.3em] text-cream outline-hidden placeholder:text-cream/25"
              />
              <Magnetic strength={0.2}>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-cream px-5 py-3.5 text-sm font-semibold text-ink"
                >
                  Check <span className="hidden sm:inline">on WhatsApp</span> <ArrowRight className="size-4" />
                </button>
              </Magnetic>
            </div>
            <p id="pin-help" className={`mt-3 text-sm ${error ? "text-destructive" : "text-cream/55"}`} role={error ? "alert" : undefined}>
              {error || "Sends your PIN to PLYFIX on WhatsApp, and we reply with availability."}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
