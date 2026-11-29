"use client";

import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Button from "./ui/Button";

const pillars = [
  {
    title: "Official marketing partner",
    body: "We position every project with the precision it deserves.",
  },
  {
    title: "Facility management, held to your standard",
    body: "From estate operations to daily maintenance, a dedicated Kreebz principal stays present so your property is never left to chance.",
  },
  {
    title: "Lifestyle & resident care",
    body: "Private aviation, concierge services, and a trusted network of contractors — plumbers, electricians, and more — ready for residents whenever needed.",
  },
];

export default function AboutContent() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  gsap.registerPlugin(ScrollTrigger, useGSAP);

  useGSAP(() => {
    // Reveal philosophy text
    gsap.from(".philosophy-text", {
      scrollTrigger: {
        trigger: ".philosophy-section",
        start: "top 80%",
      },
      y: 40,
      opacity: 0,
      duration: 1.2,
      ease: "power3.out"
    });
    
    // Reveal pillars
    gsap.from(".pillar-item", {
      scrollTrigger: {
        trigger: ".pillars-section",
        start: "top 75%",
      },
      y: 50,
      opacity: 0,
      duration: 1,
      stagger: 0.15,
      ease: "power3.out"
    });
    
    // Reveal CTA
    gsap.from(".cta-content", {
      scrollTrigger: {
        trigger: ".cta-section",
        start: "top 80%",
      },
      y: 30,
      opacity: 0,
      duration: 1.2,
      ease: "power2.out"
    });

    // Deep parallax for Pitch Black block
    gsap.to(".pillars-bg", {
      scrollTrigger: {
        trigger: ".pillars-section",
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
      y: "15%",
      ease: "none"
    });
  }, { scope: containerRef });

  return (
    <div ref={containerRef} className="bg-obsidian">
      {/* Philosophy */}
      <section className="philosophy-section py-20 lg:py-28">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <p className="philosophy-text font-editorial font-light text-[clamp(1.6rem,3.2vw,2.6rem)] text-off-white leading-[1.3] max-w-4xl">
            We market developments, manage properties, arrange flights, and look after
            residents — <span className="italic text-gold-light">one team, one phone number, one standard</span>. Where others manage, we represent.
          </p>
        </div>
      </section>

      {/* Pillars */}
      <section className="pillars-section bg-obsidian py-32 lg:py-48 relative overflow-hidden">
        <div className="pillars-bg absolute inset-0 bg-obsidian z-0" style={{ height: "130%", top: "-15%" }} />
        <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 lg:gap-20">
            {pillars.map((pillar, index) => (
              <div key={pillar.title} className="pillar-item">
                <span className="font-serif text-sm tracking-[0.2em] mb-6 block text-gold">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="text-h3 text-off-white mb-5">
                  {pillar.title}
                </h3>
                <p className="text-body leading-relaxed text-muted">
                  {pillar.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section py-32 lg:py-40 text-center">
        <div className="cta-content max-w-[800px] mx-auto px-6 lg:px-12">
          <h2 className="display-serif-sm text-off-white mb-12">
            Want a principal on{" "}
            <span className="italic text-gold-light">your side?</span>
          </h2>
          <Button href="/contact" variant="secondary" className="inline-flex items-center gap-4">
            Talk to us
            <ArrowRight size={16} strokeWidth={1.5} className="transition-transform duration-500 group-hover:translate-x-2" />
          </Button>
        </div>
      </section>
    </div>
  );
}
