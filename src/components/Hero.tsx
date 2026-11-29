"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * Typography-led editorial hero — deliberately no photography, video,
 * drawings or buttons. The statement is the design; the only ask is
 * that you scroll into the rest of the page.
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

        {/* Composition: statement + asymmetric meta column. No buttons —
            the page is the pitch; the hero only asks you to keep reading. */}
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
            </motion.div>
          </div>
        </div>

        {/* Scroll invitation + practice strip */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="pb-5"
        >
          <div className="flex items-end justify-between pb-6">
            <div className="flex items-center gap-4">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-black/45">Scroll</span>
              <span className="relative block h-10 w-px bg-black/20 overflow-hidden" aria-hidden="true">
                {!reduceMotion && (
                  <motion.span
                    className="absolute left-0 top-0 h-3 w-px bg-black/70"
                    animate={{ y: [-12, 40] }}
                    transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                  />
                )}
              </span>
            </div>
          </div>
          <div className="flex items-center justify-between border-t border-black/15 pt-4 text-[10px] font-bold uppercase tracking-[0.14em] text-black/56">
            <span>Homes</span>
            <span>Management</span>
            <span>Aviation</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
