interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
}

/**
 * Obsidian editorial opening band for inner pages — mirrors the homepage
 * hero rhythm: orange registration mark, Zodiak headline, hairline grid.
 * Server component with pure-CSS entrance so markup is identical on both sides.
 */
export default function PageHeader({ eyebrow, title, subtitle }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-[#0a0a0a] text-white border-b border-white/10">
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

      <div className="relative max-w-[1400px] mx-auto px-6 lg:px-12 pt-[calc(var(--nav-height-mobile)+44px)] pb-14 lg:pt-[calc(var(--nav-height-desktop)+64px)] lg:pb-20">
        {eyebrow && (
          <div className="hero-enter flex items-center gap-3 mb-8 lg:mb-10">
            <span className="h-1.5 w-1.5 shrink-0 bg-[#f96300]" aria-hidden="true" />
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-white/85">
              {eyebrow}
            </p>
          </div>
        )}

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <h1 className="hero-enter hero-enter-delay-1 lg:col-span-7 font-editorial font-light text-[clamp(2.4rem,5.5vw,4.75rem)] leading-[1.02] tracking-[-0.02em]">
            {title}
          </h1>
          {subtitle && (
            <div className="hero-enter hero-enter-delay-2 lg:col-span-5">
              <div className="h-0.5 w-8 bg-[#f96300] mb-5" aria-hidden="true" />
              <p className="text-[15px] lg:text-[16px] leading-relaxed text-white/70 max-w-md">
                {subtitle}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
