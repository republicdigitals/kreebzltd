"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

/**
 * Shared editorial hero for service pages — full-bleed media with a
 * left-aligned typographic composition. Replaces the old centered
 * uppercase template; one system across sell, management, partnerships,
 * concierge and aviation.
 */
export default function EditorialMediaHero({
  eyebrow,
  titleRoman,
  titleItalic,
  subtitle,
  note,
  videoSrc,
  poster,
  mediaPosition = "center",
  primaryAction,
  secondaryAction,
  minHeight = "min-h-[88svh]",
}: {
  eyebrow: string;
  titleRoman: string;
  titleItalic?: string;
  subtitle: string;
  /** Small quiet line under the actions, e.g. a rate. */
  note?: string;
  videoSrc: string;
  poster: string;
  mediaPosition?: string;
  primaryAction: { label: string; href: string; external?: boolean };
  secondaryAction?: { label: string; href: string; external?: boolean };
  minHeight?: string;
}) {
  const ease = [0.23, 1, 0.32, 1] as const;

  return (
    <section className={`relative ${minHeight} flex items-end overflow-hidden`}>
      <div className="absolute inset-0">
        <video
          src={videoSrc}
          poster={poster}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className={`w-full h-full object-cover ${mediaPosition}`}
        />
        {/* Left-weighted scrim: legible type without flattening the imagery */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/50 to-black/20" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60" />
      </div>

      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 lg:px-12 pb-16 lg:pb-20 pt-[calc(var(--nav-height-mobile)+48px)] lg:pt-[calc(var(--nav-height-desktop)+64px)]">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
          className="flex items-center gap-3 mb-8"
        >
          <span className="h-1.5 w-1.5 shrink-0 bg-[#f96300]" aria-hidden="true" />
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-white/85">
            {eyebrow}
          </p>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.08, ease }}
          className="font-editorial font-light text-white text-[clamp(2.5rem,5.8vw,5rem)] leading-[1.02] tracking-[-0.02em] max-w-[16ch]"
        >
          {titleRoman}
          {titleItalic && (
            <>
              {" "}
              <em className="font-light text-white/65">{titleItalic}</em>
            </>
          )}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease }}
          className="mt-6 text-[15px] lg:text-[16px] leading-relaxed text-white/75 max-w-lg"
        >
          {subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.32, ease }}
          className="mt-9 flex flex-wrap items-center gap-4"
        >
          <a
            href={primaryAction.href}
            {...(primaryAction.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="group inline-flex items-center gap-3 bg-[#f96300] hover:bg-white text-white hover:text-black px-7 py-3.5 text-[13px] font-bold uppercase tracking-[0.12em] transition-colors duration-300"
          >
            {primaryAction.label}
            <ArrowRight size={15} strokeWidth={1.5} className="transition-transform duration-300 group-hover:translate-x-1" />
          </a>
          {secondaryAction && (
            <a
              href={secondaryAction.href}
              {...(secondaryAction.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="inline-flex items-center gap-3 border border-white/35 text-white px-7 py-3.5 text-[13px] font-bold uppercase tracking-[0.12em] transition-colors duration-300 hover:border-white hover:bg-white/10"
            >
              {secondaryAction.label}
            </a>
          )}
        </motion.div>

        {note && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="mt-6 text-[12px] uppercase tracking-[0.16em] text-white/55"
          >
            {note}
          </motion.p>
        )}
      </div>
    </section>
  );
}
