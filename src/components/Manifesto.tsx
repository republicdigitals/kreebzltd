const PILLARS = [
  {
    num: "01",
    title: "Named Principal",
    detail: "One accountable adviser from first briefing to keys. Never a shared inbox or a call centre.",
  },
  {
    num: "02",
    title: "Verified Documentation",
    detail: "Independent legal review and physical inspection before any capital moves.",
  },
  {
    num: "03",
    title: "Full-Lifecycle Care",
    detail: "The same team that acquires your residence manages staff, maintenance, and aviation after completion.",
  },
] as const;

export default function Manifesto() {
  return (
    <section
      id="standard"
      className="relative bg-white text-black py-20 lg:py-28 border-b border-black/10"
      aria-label="Our standard"
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="flex items-center gap-4 mb-10 lg:mb-14">
          <span className="block h-px w-10 bg-[#f96300] shrink-0" aria-hidden="true" />
          <p className="eyebrow text-[#f96300]">The Standard</p>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-7">
            <h2 className="font-editorial font-light text-[clamp(2rem,4.6vw,4rem)] leading-[1.06] tracking-[-0.02em] text-black max-w-[18ch]">
              We don&apos;t list everything. We{" "}
              <em className="font-light text-[#f96300]">stand behind</em> what we list.
            </h2>
            <p className="mt-6 text-[16px] lg:text-[18px] leading-relaxed text-black/60 max-w-xl">
              Every residence, every itinerary, and every managed home is personally inspected
              and backed by one accountable team in Lagos.
            </p>
          </div>

          <div className="lg:col-span-5 border-t border-black/15">
            {PILLARS.map((pillar) => (
              <div
                key={pillar.num}
                className="grid grid-cols-12 gap-4 border-b border-black/10 py-5"
              >
                <span className="col-span-2 text-[11px] font-bold tracking-[0.18em] text-[#f96300] pt-0.5">
                  {pillar.num}
                </span>
                <div className="col-span-10">
                  <h3 className="text-[14px] font-bold uppercase tracking-[0.12em] text-black">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-black/60">
                    {pillar.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
