import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Asterisk } from "lucide-react";

const WORDS = ["Verified experts", "Listed prices", "Pay after service", "OTP-confirmed jobs", "Service warranty"];

function Row({ reverse = false, tone }: { reverse?: boolean; tone: "cream" | "wine" }) {
  const items = [...WORDS, ...WORDS, ...WORDS, ...WORDS];
  return (
    <div className={`overflow-hidden py-3 md:py-4 ${tone === "cream" ? "bg-cream text-ink" : "bg-wine text-cream"}`}>
      <div
        className="flex w-max items-center gap-8 whitespace-nowrap font-display text-3xl md:text-5xl"
        style={{ animation: `marquee-x 38s linear infinite ${reverse ? "reverse" : ""}` }}
      >
        {items.map((w, i) => (
          <span key={i} className="flex items-center gap-8">
            {w}
            <Asterisk className="size-7 md:size-10" />
          </span>
        ))}
      </div>
    </div>
  );
}

/** Two crossing bands that lean with scroll speed. */
export function Marquee() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    gsap.registerPlugin(ScrollTrigger);
    const skew = gsap.quickTo(el, "skewY", { duration: 0.5, ease: "power3" });
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top bottom",
      end: "bottom top",
      onUpdate: (self) => skew(gsap.utils.clamp(-4, 4, self.getVelocity() / -350)),
    });
    return () => st.kill();
  }, []);
  return (
    <div className="relative z-20 -my-10 overflow-hidden py-14" aria-hidden>
      <div ref={root} className="will-move">
        <div className="-rotate-2 scale-105 shadow-card">
          <Row tone="cream" />
        </div>
        <div className="-mt-6 rotate-2 scale-105">
          <Row tone="wine" reverse />
        </div>
      </div>
    </div>
  );
}
