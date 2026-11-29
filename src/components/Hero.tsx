"use client";

import { motion, useReducedMotion } from "framer-motion";
import Magnetic from "./Magnetic";
import Button from "./ui/Button";
import { trackEvent } from "@/lib/analytics";

/**
 * Typography-led editorial hero — deliberately no photography or video.
 * Rendered CGI passed off as media undercuts the "inspected and real"
 * positioning; type and a thin architectural line drawing carry the page
 * until real assets exist. The composition is the design: an oversized
 * editorial serif with an italic counter-movement, asymmetric meta
 * column, and the skyline contour rising behind the footer strip.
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

  // First sentence sets roman; the rest answers in italic — a deliberate
  // two-part rhythm. Falls back to all-roman when there is one sentence.
  const splitAt = title.indexOf(". ");
  const roman = splitAt > 0 ? title.slice(0, splitAt + 1) : title;
  const italic = splitAt > 0 ? title.slice(splitAt + 2) : "";

  return (
    <section id="hero" className="relative overflow-hidden border-b border-black bg-white text-black">
      <div className="flex min-h-[100svh] flex-col px-6 pt-[calc(var(--nav-height-mobile)+32px)] sm:px-10 lg:pt-[calc(var(--nav-height-desktop)+48px)] lg:px-12">

        {/* Eyebrow with hairline */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease }}
          className="flex items-center gap-5"
        >
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#f96300] shrink-0">
            {eyebrow}
          </p>
          <span className="h-px flex-1 bg-black/15" aria-hidden="true" />
          <span className="hidden sm:block text-[10px] uppercase tracking-[0.18em] text-black/40">Est. Lagos</span>
        </motion.div>

        {/* Composition: statement + asymmetric meta column */}
        <div className="flex-1 flex flex-col justify-center py-10 lg:py-0">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-6 items-end">
            <motion.h1
              initial={reduceMotion ? false : { opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease }}
              className="lg:col-span-8 font-editorial font-light text-[clamp(2.6rem,7.2vw,6.2rem)] leading-[1.02] tracking-[-0.02em]"
            >
              {roman}
              {italic && (
                <>
                  {" "}
                  <em className="font-light">{italic}</em>
                </>
              )}
            </motion.h1>

            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24, ease }}
              className="lg:col-span-4 lg:pb-3 lg:pl-6 lg:border-l lg:border-black/15"
            >
              <p className="max-w-sm text-[15px] lg:text-[16px] leading-relaxed text-black/65">
                {subtitle}
              </p>
              <div className="mt-7 flex flex-col items-start gap-3.5 xl:flex-row xl:items-center">
                <Magnetic>
                  <Button
                    href="/properties"
                    className="px-8 w-fit whitespace-nowrap"
                    onClick={() => trackEvent("click_primary_cta", { location: "hero", cta: "browse_portfolio" })}
                  >
                    Browse the portfolio
                  </Button>
                </Magnetic>
                <Magnetic>
                  <Button
                    href="/contact"
                    variant="secondary"
                    className="px-8 w-fit whitespace-nowrap"
                    onClick={() => trackEvent("click_secondary_cta", { location: "hero", cta: "talk_to_principal" })}
                  >
                    Talk to a principal
                  </Button>
                </Magnetic>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Skyline contour — rises into the composition rather than sitting
            under it. Strokes stay whisper-light; it is drawing, not media. */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.4 }}
          className="relative -mx-6 sm:-mx-10 lg:-mx-12"
        >
          <svg
            viewBox="0 0 1200 300"
            className="block w-full h-auto text-black"
            fill="none"
            preserveAspectRatio="xMidYMax meet"
            aria-hidden="true"
          >
            <g stroke="currentColor" strokeWidth="1" strokeOpacity="0.35">
              {/* low villa block */}
              <path d="M40 268 V205 H180 V268" />
              <path d="M60 205 V188 H160 V205" />
              <line x1="90" y1="268" x2="90" y2="228" />
              <line x1="130" y1="268" x2="130" y2="228" />
              {/* mid terraces */}
              <path d="M220 268 V158 H320 V268" />
              <line x1="220" y1="186" x2="320" y2="186" />
              <line x1="220" y1="214" x2="320" y2="214" />
              <line x1="220" y1="242" x2="320" y2="242" />
              {/* tall tower, setback crown */}
              <path d="M370 268 V52 H470 V268" />
              <path d="M390 52 V30 H450 V52" />
              <line x1="420" y1="30" x2="420" y2="10" />
              <line x1="370" y1="88" x2="470" y2="88" />
              <line x1="370" y1="124" x2="470" y2="124" />
              <line x1="370" y1="160" x2="470" y2="160" />
              <line x1="370" y1="196" x2="470" y2="196" />
              <line x1="370" y1="232" x2="470" y2="232" />
              {/* stepped twin block */}
              <path d="M520 268 V140 H600 V112 H680 V268" />
              <line x1="520" y1="172" x2="680" y2="172" />
              <line x1="520" y1="206" x2="680" y2="206" />
              <line x1="520" y1="240" x2="680" y2="240" />
              {/* slender high-rise */}
              <path d="M730 268 V90 H810 V268" />
              <line x1="770" y1="90" x2="770" y2="62" />
              <line x1="730" y1="126" x2="810" y2="126" />
              <line x1="730" y1="162" x2="810" y2="162" />
              <line x1="730" y1="198" x2="810" y2="198" />
              <line x1="730" y1="234" x2="810" y2="234" />
              {/* waterfront low-rise row */}
              <path d="M860 268 V198 H960 V268" />
              <line x1="860" y1="224" x2="960" y2="224" />
              <line x1="860" y1="246" x2="960" y2="246" />
              {/* far tower fading right */}
              <path d="M1010 268 V150 H1090 V268" strokeOpacity="0.2" />
              <line x1="1010" y1="182" x2="1090" y2="182" strokeOpacity="0.2" />
              <line x1="1010" y1="214" x2="1090" y2="214" strokeOpacity="0.2" />
              <line x1="1010" y1="244" x2="1090" y2="244" strokeOpacity="0.2" />
            </g>
            {/* ground line in full ink — the drawing's baseline */}
            <line x1="0" y1="268" x2="1200" y2="268" stroke="currentColor" strokeWidth="1" strokeOpacity="0.7" />
            {/* water ripple dashes below grade */}
            <g stroke="currentColor" strokeWidth="1" strokeOpacity="0.2" strokeDasharray="14 10">
              <line x1="60" y1="284" x2="200" y2="284" />
              <line x1="420" y1="288" x2="620" y2="288" />
              <line x1="820" y1="284" x2="1060" y2="284" />
            </g>
          </svg>
          <div className="flex items-center justify-between px-6 sm:px-10 lg:px-12 pt-3 pb-5 text-[10px] font-bold uppercase tracking-[0.14em] text-black/56">
            <span>Homes</span>
            <span>Management</span>
            <span>Aviation</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
