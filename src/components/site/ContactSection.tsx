import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { ArrowRight, Check, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { CONTACT, SITE, waLink } from "@/lib/site";
import { contactSchema } from "@/lib/contact-schema";
import { submitContact } from "@/lib/contact.functions";
import { Magnetic } from "./Magnetic";

type Fields = { name: string; phone: string; email: string; service: string; message: string; trap: string };
const EMPTY: Fields = { name: "", phone: "", email: "", service: "", message: "", trap: "" };

const field =
  "peer w-full border-0 border-b border-burgundy/25 bg-transparent px-0 pb-3 pt-2 text-lg text-ink outline-hidden transition-colors placeholder:text-ink/30 focus:border-burgundy";

/** The query form: details on the left, a cream card that tilts into place on the right. */
export function ContactSection({ sourcePage }: { sourcePage: string }) {
  const root = useRef<HTMLElement>(null);
  const uid = useId();
  const [values, setValues] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [sentTo, setSentTo] = useState<string | null>(null);
  const send = useServerFn(submitContact);
  const mutation = useMutation({ mutationFn: send });

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from("[data-cf-card]", {
        y: 120,
        rotate: 5,
        autoAlpha: 0,
        duration: 1.4,
        ease: "expo.out",
        scrollTrigger: { trigger: "[data-cf-card]", start: "top 88%" },
      });
      gsap.from("[data-cf-row]", {
        x: -50,
        autoAlpha: 0,
        duration: 1,
        ease: "expo.out",
        stagger: 0.1,
        scrollTrigger: { trigger: "[data-cf-rows]", start: "top 85%" },
      });
      gsap.from("[data-cf-field]", {
        y: 30,
        autoAlpha: 0,
        duration: 0.9,
        ease: "expo.out",
        stagger: 0.08,
        delay: 0.25,
        scrollTrigger: { trigger: "[data-cf-card]", start: "top 88%" },
      });
      gsap.to("[data-cf-ring]", {
        rotate: 180,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  const set = (key: keyof Fields) => (value: string) => {
    setValues((v) => ({ ...v, [key]: value }));
    setErrors((e) => {
      const { [key]: _gone, ...rest } = e;
      return rest;
    });
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (mutation.isPending) return;
    const parsed = contactSchema.safeParse({ ...values, sourcePage });
    if (!parsed.success) {
      const next: Partial<Record<keyof Fields, string>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (typeof key === "string" && key in EMPTY && !next[key as keyof Fields]) next[key as keyof Fields] = issue.message;
      }
      setErrors(next);
      return;
    }
    const name = values.name.trim();
    mutation.mutate(
      { data: { ...values, sourcePage } },
      {
        onSuccess: (res) => {
          if (res.ok) {
            setSentTo(name);
            setValues(EMPTY);
          }
        },
      },
    );
  };

  const failed = mutation.isError || (mutation.data && !mutation.data.ok);
  const rows = [
    { icon: Phone, label: "Call", value: SITE.phone, href: SITE.phoneHref },
    { icon: MessageCircle, label: "WhatsApp", value: SITE.phone, href: waLink("Hi PLYFIX, I need help with ") },
    { icon: Mail, label: "Email", value: SITE.email, href: `mailto:${SITE.email}` },
    { icon: MapPin, label: "Address", value: SITE.address, href: undefined },
  ];
  const err = (key: keyof Fields) =>
    errors[key] ? (
      <span id={`${uid}-${key}-err`} role="alert" className="mt-2 block text-sm text-crimson">
        {errors[key]}
      </span>
    ) : null;

  return (
    <section ref={root} id="contact" className="relative overflow-hidden bg-oxblood py-24 grain md:py-36">
      <div
        data-cf-ring
        aria-hidden
        className="absolute -left-40 top-10 size-[520px] rounded-full border border-dashed border-cream/15 will-move"
      />
      <div className="relative z-10 mx-auto grid max-w-[1440px] gap-14 px-5 md:px-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div>
          <p data-reveal className="eyebrow text-cream/70">Send a query</p>
          <h2 data-lines className="mt-4 font-display text-[clamp(2.8rem,6vw,6rem)] text-cream">
            <span className="block overflow-hidden"><span data-line className="block">Tell us</span></span>
            <span className="block overflow-hidden"><span data-line className="block">what needs</span></span>
            <span className="block overflow-hidden">
              <span data-line className="block font-serif-i normal-case tracking-normal text-cream-deep">fixing</span>
            </span>
          </h2>
          <p data-reveal className="mt-6 max-w-md text-cream/80 md:text-lg">{CONTACT.lead}</p>

          <ul data-cf-rows className="mt-10">
            {rows.map((r) => {
              const body = (
                <>
                  <span className="grid size-12 shrink-0 place-items-center rounded-full border border-cream/30 text-cream transition-colors duration-300 group-hover:bg-cream group-hover:text-ink">
                    <r.icon className="size-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="eyebrow block text-[0.62rem] text-cream/50">{r.label}</span>
                    <span className="mt-1 block break-words text-lg text-cream md:text-xl">{r.value}</span>
                  </span>
                </>
              );
              return (
                <li key={r.label} data-cf-row className="border-t border-cream/15 last:border-b">
                  {r.href ? (
                    <a
                      href={r.href}
                      {...(r.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="group flex items-center gap-5 py-5 transition-transform duration-500 hover:translate-x-2"
                    >
                      {body}
                    </a>
                  ) : (
                    <div className="group flex items-center gap-5 py-5">{body}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        <div data-cf-card className="relative rounded-[2rem] bg-cream p-6 text-ink shadow-card will-move md:p-12">
          {sentTo ? (
            <div role="status" className="flex min-h-[420px] flex-col items-start justify-center">
              <span className="grid size-16 place-items-center rounded-full bg-burgundy text-cream">
                <Check className="size-7" />
              </span>
              <h3 className="mt-8 font-display text-5xl text-burgundy md:text-6xl">Query received</h3>
              <p className="mt-4 max-w-md text-lg text-ink/75">
                Thank you, {sentTo}. We have your details and our team will call you back.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSentTo(null);
                  mutation.reset();
                }}
                className="mt-8 text-sm font-semibold uppercase tracking-wider text-burgundy underline underline-offset-4"
              >
                Send another query
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="grid gap-7 md:grid-cols-2">
              <div data-cf-field>
                <label htmlFor={`${uid}-name`} className="eyebrow text-[0.65rem] text-burgundy">Your name *</label>
                <input
                  id={`${uid}-name`}
                  suppressHydrationWarning
                  autoComplete="name"
                  maxLength={80}
                  placeholder="Full name"
                  value={values.name}
                  onChange={(e) => set("name")(e.target.value)}
                  aria-invalid={errors.name ? true : undefined}
                  aria-describedby={errors.name ? `${uid}-name-err` : undefined}
                  className={field}
                />
                {err("name")}
              </div>
              <div data-cf-field>
                <label htmlFor={`${uid}-phone`} className="eyebrow text-[0.65rem] text-burgundy">Mobile number *</label>
                <input
                  id={`${uid}-phone`}
                  suppressHydrationWarning
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  maxLength={16}
                  placeholder="10-digit mobile"
                  value={values.phone}
                  onChange={(e) => set("phone")(e.target.value.replace(/[^\d+\s-]/g, ""))}
                  aria-invalid={errors.phone ? true : undefined}
                  aria-describedby={errors.phone ? `${uid}-phone-err` : undefined}
                  className={field}
                />
                {err("phone")}
              </div>
              <div data-cf-field>
                <label htmlFor={`${uid}-email`} className="eyebrow text-[0.65rem] text-burgundy">Email (optional)</label>
                <input
                  id={`${uid}-email`}
                  suppressHydrationWarning
                  type="email"
                  autoComplete="email"
                  maxLength={160}
                  placeholder="you@example.com"
                  value={values.email}
                  onChange={(e) => set("email")(e.target.value)}
                  aria-invalid={errors.email ? true : undefined}
                  aria-describedby={errors.email ? `${uid}-email-err` : undefined}
                  className={field}
                />
                {err("email")}
              </div>
              <div data-cf-field>
                <label htmlFor={`${uid}-service`} className="eyebrow text-[0.65rem] text-burgundy">Service</label>
                <select
                  id={`${uid}-service`}
                  suppressHydrationWarning
                  value={values.service}
                  onChange={(e) => set("service")(e.target.value)}
                  className={`${field} cursor-pointer appearance-none`}
                >
                  <option value="">Choose a service</option>
                  {CONTACT.services.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
              <div data-cf-field className="md:col-span-2">
                <label htmlFor={`${uid}-message`} className="eyebrow text-[0.65rem] text-burgundy">Your query *</label>
                <textarea
                  id={`${uid}-message`}
                  suppressHydrationWarning
                  rows={4}
                  maxLength={1000}
                  placeholder="What needs fixing, and where?"
                  value={values.message}
                  onChange={(e) => set("message")(e.target.value)}
                  aria-invalid={errors.message ? true : undefined}
                  aria-describedby={errors.message ? `${uid}-message-err` : undefined}
                  className={`${field} resize-none`}
                />
                {err("message")}
              </div>
              {/* Left empty by people; bots fill it in. */}
              <div aria-hidden className="absolute -left-[9999px] size-px overflow-hidden">
                <label htmlFor={`${uid}-company`}>Company</label>
                <input
                  id={`${uid}-company`}
                  tabIndex={-1}
                  autoComplete="off"
                  value={values.trap}
                  onChange={(e) => set("trap")(e.target.value)}
                />
              </div>
              <div data-cf-field className="flex flex-wrap items-center gap-5 md:col-span-2">
                <Magnetic strength={0.2}>
                  <button
                    type="submit"
                    disabled={mutation.isPending}
                    className="group/s inline-flex items-center gap-4 rounded-full bg-burgundy py-2 pl-7 pr-2 text-sm font-semibold uppercase tracking-wider text-cream transition-opacity disabled:opacity-60"
                  >
                    {mutation.isPending ? "Sending…" : "Submit query"}
                    <span className="grid size-11 place-items-center rounded-full bg-cream text-ink transition-transform duration-500 group-hover/s:translate-x-1">
                      <ArrowRight className="size-4" />
                    </span>
                  </button>
                </Magnetic>
                {failed ? (
                  <p role="alert" className="text-sm text-crimson">
                    Your query was not sent. Please try again, or call {SITE.phone}.
                  </p>
                ) : (
                  <p className="text-sm text-ink/55">We use these details only to reply to your query.</p>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
