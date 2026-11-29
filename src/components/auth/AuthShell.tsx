import Link from "next/link";

const PRACTICE_INDEX = [
  { num: "01", label: "Private Residences", detail: "Ikoyi & Banana Island" },
  { num: "02", label: "Developments", detail: "Bourdillon · 12 Homes" },
  { num: "03", label: "Private Aviation", detail: "On-Demand Charter" },
] as const;

/**
 * Shared auth layout — obsidian editorial panel beside a crisp white form
 * canvas. Mirrors the homepage hero: same tokens, same ledger, sharp corners.
 */
export default function AuthShell({
  headlineRoman,
  headlineItalic,
  children,
}: {
  headlineRoman: string;
  headlineItalic?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex-1 grid lg:grid-cols-12 pt-[calc(var(--nav-height-mobile))] lg:pt-[calc(var(--nav-height-desktop))]">
      {/* Obsidian editorial panel */}
      <aside className="relative lg:col-span-5 bg-[#0a0a0a] text-white overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden lg:grid grid-cols-2"
        >
          <div className="border-l border-white/[0.05]" />
          <div className="border-l border-r border-white/[0.05]" />
        </div>

        <div className="relative flex flex-col px-6 py-8 lg:py-12 lg:px-12 lg:min-h-full">
          <div className="flex items-center gap-3">
            <span className="h-1.5 w-1.5 shrink-0 bg-[#f96300]" aria-hidden="true" />
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-white/85">
              Kreebz Ltd · Lagos
            </p>
          </div>

          <h1 className="mt-6 lg:mt-14 font-editorial font-light text-[clamp(2rem,4.5vw,3.75rem)] leading-[1.02] tracking-[-0.02em]">
            {headlineRoman}
            {headlineItalic && (
              <>
                {" "}
                <em className="font-light text-white/65">{headlineItalic}</em>
              </>
            )}
          </h1>

          <div className="hidden lg:block mt-auto pt-16">
            <div className="border-t border-white/15">
              {PRACTICE_INDEX.map((item) => (
                <div
                  key={item.num}
                  className="flex items-baseline justify-between gap-4 border-b border-white/10 py-3"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="text-[10px] font-bold tracking-[0.18em] text-[#f96300]">
                      {item.num}
                    </span>
                    <span className="text-[12px] font-medium uppercase tracking-[0.14em] text-white/90">
                      {item.label}
                    </span>
                  </div>
                  <span className="text-[12px] text-white/45">{item.detail}</span>
                </div>
              ))}
            </div>
            <p className="mt-6 text-[10px] uppercase tracking-[0.22em] text-white/40">
              Ikoyi · Banana Island · Victoria Island
            </p>
          </div>
        </div>
      </aside>

      {/* White form canvas */}
      <div className="lg:col-span-7 bg-white text-black flex items-start lg:items-center justify-center px-6 py-10 lg:py-16 lg:px-12">
        <div className="w-full max-w-md">{children}</div>
      </div>
    </div>
  );
}

export function AuthField({
  label,
  ...inputProps
}: {
  label: string;
} & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label className="block text-[11px] font-bold uppercase tracking-[0.16em] text-black/70 mb-2">
        {label}
      </label>
      <input
        {...inputProps}
        className="w-full bg-white border border-black/25 px-4 py-3 text-black placeholder:text-black/35 focus:outline-none focus:border-black transition-colors"
      />
    </div>
  );
}

export function AuthFooterLink({
  prompt,
  href,
  label,
}: {
  prompt: string;
  href: string;
  label: string;
}) {
  return (
    <div className="mt-8 text-center text-sm text-black/55 border-t border-black/10 pt-6">
      {prompt}{" "}
      <Link href={href} className="font-medium text-black underline underline-offset-4 decoration-black/30 hover:decoration-[#f96300] hover:text-[#f96300] transition-colors">
        {label}
      </Link>
    </div>
  );
}
