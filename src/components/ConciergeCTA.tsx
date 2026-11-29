import { ArrowRight } from "lucide-react";

export default function ConciergeCTA() {
  return (
    <div className="w-full border-t border-border mt-16 pt-14 pb-6">
      <div className="grid gap-10 lg:grid-cols-2 lg:items-end">
        <h3 className="font-serif font-light text-off-white text-[clamp(26px,3vw,40px)] leading-[1.15] max-w-md">
          Most of our best properties never get listed.
        </h3>
        <div className="lg:justify-self-end lg:text-right lg:pb-1">
          <p className="text-muted text-sm leading-relaxed max-w-sm lg:ml-auto mb-6">
            Tell us what you&apos;re after and we&apos;ll source it — discreetly, off-market, before it ever appears here.
          </p>
          <a
            href="/concierge"
            className="group inline-flex items-center gap-3 text-off-white text-sm font-medium border-b border-off-white pb-1 hover:border-gold hover:text-gold transition-colors duration-300"
          >
            Tell us what you need
            <ArrowRight size={15} strokeWidth={1.5} className="transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </div>
  );
}
