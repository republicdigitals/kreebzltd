const PRACTICE_INDEX = [
  { num: "01", label: "Private Residences", detail: "Ikoyi & Banana Island" },
  { num: "02", label: "Developments", detail: "Bourdillon · 12 Homes" },
  { num: "03", label: "Private Aviation", detail: "On-Demand Charter" },
] as const;

const CHAPTERS = [
  { num: "01", label: "The Standard", href: "#standard" },
  { num: "02", label: "Portfolio", href: "#portfolio" },
  { num: "03", label: "Developments", href: "#developments" },
  { num: "04", label: "Services", href: "#services" },
] as const;

/**
 * Institutional obsidian editorial hero — pure typography, structured practice
 * ledger, and a clear scroll invitation into the page below. No CGI media,
 * no drawings, no competing CTA buttons.
 */
export default function Hero({
  eyebrow = "Kreebz Ltd · Lagos",
  title = "The right property. None of the hard part.",
  subtitle = "A private practice for homes, management and aviation — for people who would rather be advised than sold to.",
}: {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
}) {
  // First sentence sets crisp white roman; the counter-statement answers in italic.
  const splitAt = title.indexOf(". ");
  const roman = splitAt > 0 ? title.slice(0, splitAt + 1) : title;
  const italic = splitAt > 0 ? title.slice(splitAt + 2) : "";

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-[#0a0a0a] text-white border-b border-white/10"
    >
      {/* Subtle architectural column grid — pure structural framing */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 mx-auto max-w-[1400px] px-6 lg:px-12"
      >
        <div className="grid h-full grid-cols-4 lg:grid-cols-12">
          <div className="border-l border-white/[0.05] lg:col-span-4" />
          <div className="border-l border-white/[0.05] lg:col-span-4" />
          <div className="border-l border-white/[0.05] hidden lg:block lg:col-span-4 border-r" />
        </div>
      </div>

      <div className="relative mx-auto flex min-h-[100svh] max-w-[1400px] flex-col px-6 pt-[calc(var(--nav-height-mobile)+28px)] lg:px-12 lg:pt-[calc(var(--nav-height-desktop)+44px)]">
        {/* Top institutional metadata strip */}
        <div className="hero-enter flex items-center justify-between gap-4 border-b border-white/12 pb-5">
          <div className="flex items-center gap-3 min-w-0">
            <span className="h-1.5 w-1.5 shrink-0 bg-[#f96300]" aria-hidden="true" />
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-white/85 min-w-0 break-words">
              {eyebrow}
            </p>
          </div>
          <p className="hidden sm:block text-[10px] font-medium uppercase tracking-[0.22em] text-white/45 shrink-0">
            Ikoyi · Banana Island · Victoria Island
          </p>
        </div>

        {/* Centerpiece: monumental editorial headline + practice ledger */}
        <div className="flex-1 flex flex-col justify-center py-10 lg:py-16">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-end">
            <div className="lg:col-span-7 xl:col-span-8">
              <h1 className="hero-enter hero-enter-delay-1 font-editorial font-light text-[clamp(2.65rem,7vw,6.25rem)] leading-[0.99] tracking-[-0.025em] text-white">
                {roman}
                {italic && (
                  <>
                    {" "}
                    <em className="font-light text-white/68">{italic}</em>
                  </>
                )}
              </h1>
            </div>

            <div className="hero-enter hero-enter-delay-2 lg:col-span-5 xl:col-span-4">
              <div className="h-0.5 w-8 bg-[#f96300] mb-5" aria-hidden="true" />
              <p className="text-[15px] lg:text-[16px] leading-relaxed text-white/75 pb-6 lg:pb-7">
                {subtitle}
              </p>

              <div className="border-t border-white/15">
                {PRACTICE_INDEX.map((item) => (
                  <div
                    key={item.num}
                    className="flex items-baseline justify-between gap-4 border-b border-white/10 py-3"
                  >
                    <div className="flex items-baseline gap-3 min-w-0">
                      <span className="text-[10px] font-bold tracking-[0.18em] text-[#f96300] shrink-0">
                        {item.num}
                      </span>
                      <span className="text-[12px] font-medium uppercase tracking-[0.14em] text-white/90 truncate">
                        {item.label}
                      </span>
                    </div>
                    <span className="text-[12px] text-white/45 text-right shrink-0">
                      {item.detail}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar: unmistakable scroll cue on the left (clears the floating
            concierge pill on desktop) + chapter index */}
        <div className="hero-enter hero-enter-delay-3 flex items-center justify-between gap-6 border-t border-white/12 pt-5 pb-24 lg:pb-8 lg:pr-48">
          <a
            href="#standard"
            className="group flex w-full md:w-auto items-center justify-between md:justify-start gap-4 text-white/85 hover:text-white transition-colors"
          >
            <span
              className="scroll-cue relative block h-9 w-px bg-white/20 overflow-hidden shrink-0 order-2 md:order-1"
              aria-hidden="true"
            />
            <span className="text-[11px] font-bold uppercase tracking-[0.24em] order-1 md:order-2">
              Scroll to explore
            </span>
          </a>

          <nav
            aria-label="Homepage sections"
            className="hidden md:flex items-center gap-8"
          >
            {CHAPTERS.map((chapter) => (
              <a
                key={chapter.num}
                href={chapter.href}
                className="group inline-flex items-baseline gap-2 text-[10px] font-medium uppercase tracking-[0.2em] text-white/45 transition-colors hover:text-white"
              >
                <span className="text-white/25 group-hover:text-[#f96300] transition-colors">
                  {chapter.num}
                </span>
                <span>{chapter.label}</span>
              </a>
            ))}
          </nav>
        </div>
      </div>
    </section>
  );
}
