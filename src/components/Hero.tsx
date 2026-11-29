"use client";

import { motion, useReducedMotion } from "framer-motion";
import Magnetic from "./Magnetic";
import Button from "./ui/Button";
import { trackEvent } from "@/lib/analytics";

/**
 * Typography-led editorial hero — deliberately no photography or video.
 * Rendered CGI passed off as media undercuts the "inspected and real"
 * positioning; type and a thin architectural line drawing carry the page
 * until real assets exist. Mobile-first: the type is the design.
 */
export default function Hero({
  eyebrow = "Kreebz Ltd * Lagos",
  title = "The right property. None of the hard part.",
  subtitle = "A private practice for homes, management and aviation — for people who would rather be advised than sold to.",
}: {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
}) {
  const reduceMotion = useReducedMotion();
  const ease = [0.23, 1, 0.32, 1] as const;

  return (
    <section id="hero" className="relative overflow-hidden border-b border-black bg-white text-black">
      <div className="flex min-h-[100svh] flex-col justify-between px-6 pb-0 pt-[calc(var(--nav-height-mobile)+32px)] sm:px-10 lg:pt-[calc(var(--nav-height-desktop)+56px)] lg:pl-12 lg:pr-12">
        <motion.p
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease }}
          className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#f96300]"
        >
          {eyebrow}
        </motion.p>

        <div className="my-10 max-w-[880px] lg:my-0">
          <motion.h1
            initial={reduceMotion ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease }}
            className="display-serif"
          >
            {title}
          </motion.h1>
          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18, ease }}
            className="mt-6 max-w-md text-[16px] leading-relaxed text-black/68 lg:mt-8 lg:text-[17px]"
          >
            {subtitle}
          </motion.p>
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.28, ease }}
            className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center lg:mt-10"
          >
            <Magnetic>
              <Button
                href="/properties"
                className="px-9 w-fit"
                onClick={() => trackEvent("click_primary_cta", { location: "hero", cta: "browse_portfolio" })}
              >
                Browse the portfolio
              </Button>
            </Magnetic>
            <Magnetic>
              <Button
                href="/contact"
                variant="secondary"
                className="px-9 w-fit"
                onClick={() => trackEvent("click_secondary_cta", { location: "hero", cta: "talk_to_principal" })}
              >
                Talk to a principal
              </Button>
            </Magnetic>
          </motion.div>
        </div>

        {/* Architectural line drawing — a contour skyline in hairline strokes.
            Abstract enough to be honest, specific enough to be Lagos high-rise. */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.1, delay: 0.4 }}
          className="relative mt-12 lg:mt-8"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 260"
            className="block w-full h-auto text-black/80"
            fill="none"
            preserveAspectRatio="xMidYMax meet"
          >
            <g stroke="currentColor" strokeWidth="1">
              {/* ground line */}
              <line x1="0" y1="238" x2="1200" y2="238" />
              {/* low villa block */}
              <path d="M40 238 V190 H180 V238" />
              <path d="M60 190 V176 H160 V190" />
              <line x1="90" y1="238" x2="90" y2="210" />
              <line x1="130" y1="238" x2="130" y2="210" />
              {/* mid terraces */}
              <path d="M220 238 V150 H320 V238" />
              <line x1="220" y1="172" x2="320" y2="172" />
              <line x1="220" y1="194" x2="320" y2="194" />
              <line x1="220" y1="216" x2="320" y2="216" />
              {/* tall tower, setback crown */}
              <path d="M370 238 V60 H470 V238" />
              <path d="M390 60 V40 H450 V60" />
              <line x1="420" y1="40" x2="420" y2="18" />
              <line x1="370" y1="86" x2="470" y2="86" />
              <line x1="370" y1="112" x2="470" y2="112" />
              <line x1="370" y1="138" x2="470" y2="138" />
              <line x1="370" y1="164" x2="470" y2="164" />
              <line x1="370" y1="190" x2="470" y2="190" />
              <line x1="370" y1="216" x2="470" y2="216" />
              {/* stepped twin block */}
              <path d="M520 238 V120 H600 V96 H680 V238" />
              <line x1="520" y1="150" x2="680" y2="150" />
              <line x1="520" y1="180" x2="680" y2="180" />
              <line x1="520" y1="210" x2="680" y2="210" />
              {/* slender high-rise */}
              <path d="M730 238 V84 H810 V238" />
              <line x1="770" y1="84" x2="770" y2="58" />
              <line x1="730" y1="116" x2="810" y2="116" />
              <line x1="730" y1="148" x2="810" y2="148" />
              <line x1="730" y1="180" x2="810" y2="180" />
              <line x1="730" y1="212" x2="810" y2="212" />
              {/* waterfront low-rise row */}
              <path d="M860 238 V178 H960 V238" />
              <line x1="860" y1="200" x2="960" y2="200" />
              <line x1="860" y1="219" x2="960" y2="219" />
              {/* far tower fading right */}
              <path d="M1010 238 V130 H1090 V238" strokeOpacity="0.55" />
              <line x1="1010" y1="160" x2="1090" y2="160" strokeOpacity="0.55" />
              <line x1="1010" y1="190" x2="1090" y2="190" strokeOpacity="0.55" />
              <line x1="1010" y1="216" x2="1090" y2="216" strokeOpacity="0.55" />
              {/* water ripple dashes below grade */}
              <line x1="60" y1="250" x2="200" y2="250" strokeOpacity="0.35" strokeDasharray="14 10" />
              <line x1="420" y1="252" x2="620" y2="252" strokeOpacity="0.35" strokeDasharray="14 10" />
              <line x1="820" y1="250" x2="1060" y2="250" strokeOpacity="0.35" strokeDasharray="14 10" />
            </g>
          </svg>
          <div className="flex items-center justify-between pt-3 pb-5 text-[10px] font-bold uppercase tracking-[0.14em] text-black/56">
            <span>Homes</span>
            <span>Management</span>
            <span>Aviation</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
