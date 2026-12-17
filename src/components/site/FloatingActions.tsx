import { useEffect, useRef } from "react";
import gsap from "gsap";
import { MessageCircle, Phone } from "lucide-react";
import { SITE, waLink } from "@/lib/site";

export function FloatingActions({ ready }: { ready: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (!ready) {
      gsap.set(el.children, { scale: 0 });
      return;
    }
    gsap.to(el.children, { scale: 1, duration: 0.9, ease: "back.out(2)", stagger: 0.1, delay: 1.4 });
  }, [ready]);
  return (
    <div ref={root} className="fixed bottom-5 right-5 z-40 flex flex-col gap-3 md:bottom-8 md:right-8">
      <a
        href={waLink("Hi PLYFIX, I need help with ")}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp PLYFIX"
        className="grid size-13 place-items-center rounded-full border border-cream/40 bg-burgundy text-cream shadow-card transition-transform duration-300 hover:scale-110"
      >
        <MessageCircle className="size-5" />
      </a>
      <a
        href={SITE.phoneHref}
        aria-label={`Call PLYFIX on ${SITE.phone}`}
        className="relative grid size-13 place-items-center rounded-full bg-crimson text-cream shadow-glow transition-transform duration-300 hover:scale-110"
      >
        <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-crimson/50 [animation-duration:2.4s]" />
        <Phone className="relative size-5" />
      </a>
    </div>
  );
}
