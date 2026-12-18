import { useState } from "react";
import { Plus } from "lucide-react";
import { FAQS, type FaqItem } from "@/lib/site";

export function Faq({ items = FAQS }: { items?: FaqItem[] }) {
  const [open, setOpen] = useState<number>(0);
  return (
    <section id="faq" className="relative bg-cream py-24 text-ink md:py-36">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-5 md:px-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p data-reveal className="eyebrow text-burgundy">FAQ</p>
          <h2 data-lines className="mt-4 font-display text-[clamp(2.8rem,6vw,6rem)] text-burgundy">
            <span className="block overflow-hidden"><span data-line className="block">Frequently</span></span>
            <span className="block overflow-hidden"><span data-line className="block">asked</span></span>
            <span className="block overflow-hidden">
              <span data-line className="block font-serif-i normal-case tracking-normal">questions</span>
            </span>
          </h2>
        </div>

        <ul>
          {items.map((f, i) => {
            const isOpen = open === i;
            return (
              <li key={f.q} data-reveal className="border-t border-burgundy/20 last:border-b">
                <h3>
                  <button
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-${i}`}
                    className="group flex w-full items-center gap-5 py-6 text-left md:py-8"
                  >
                    <span className="font-display text-xl text-burgundy/40">0{i + 1}</span>
                    <span className="flex-1 text-lg font-medium transition-transform duration-500 group-hover:translate-x-2 md:text-2xl">
                      {f.q}
                    </span>
                    <span
                      className={`grid size-11 shrink-0 place-items-center rounded-full border border-burgundy/30 transition-all duration-500 ${isOpen ? "rotate-[135deg] bg-burgundy text-cream" : "text-burgundy"}`}
                    >
                      <Plus className="size-5" />
                    </span>
                  </button>
                </h3>
                <div
                  id={`faq-${i}`}
                  className="grid transition-[grid-template-rows,opacity] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  style={{ gridTemplateRows: isOpen ? "1fr" : "0fr", opacity: isOpen ? 1 : 0 }}
                >
                  <div className="overflow-hidden" inert={!isOpen}>
                    <p className="max-w-2xl pb-8 pl-10 text-base leading-relaxed text-ink/75 md:pl-12 md:text-lg">{f.a}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
