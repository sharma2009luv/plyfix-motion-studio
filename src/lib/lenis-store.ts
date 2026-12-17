import type Lenis from "lenis";

/** The page's single Lenis instance, set by SmoothScroll once the browser has it. */
let instance: Lenis | null = null;

export const setLenis = (l: Lenis | null) => {
  instance = l;
};
export const getLenis = () => instance;

export const scrollToTarget = (target: string) => {
  const el = document.querySelector<HTMLElement>(target);
  if (!el) return;
  if (instance) instance.scrollTo(el, { duration: 1.6, offset: 0 });
  else el.scrollIntoView({ behavior: "smooth" });
};
