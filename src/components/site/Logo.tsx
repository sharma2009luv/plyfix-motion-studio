export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex flex-col leading-none ${className}`}>
      <svg viewBox="0 0 120 30" className="mb-[-2px] ml-[2px] h-[0.62em] w-auto self-start" aria-hidden>
        <path
          d="M4 27 L46 5 L62 14 M70 6 v9 M62 14 l26 13"
          fill="none"
          stroke="currentColor"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="font-sans text-[1em] font-bold tracking-[0.04em]">PLYFIX</span>
      <span className="mt-[0.35em] text-[0.3em] font-medium tracking-[0.22em] opacity-80">
        FIX • INSTALL • MAINTAIN
      </span>
    </span>
  );
}
