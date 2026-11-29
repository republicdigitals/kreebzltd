"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const services = [
  {
    title: "Buyers & Renters",
    desc: "Vetted listings, video walkthroughs, and a named principal beside you, from first viewing to keys.",
    href: "/properties",
    cta: "Browse homes",
  },
  {
    title: "Owners & Landlords",
    desc: "Full management of staff, repairs, compliance, and tenants, plus concierge and aviation when you need it.",
    href: "/management",
    cta: "See management",
  },
  {
    title: "Developers",
    desc: "Sales, positioning and aftercare for premium developments. Quiet partnerships, serious buyers.",
    href: "/partnerships",
    cta: "Partner with us",
  },
  {
    title: "Private Aviation",
    desc: "Charter on your schedule. Aircraft, crew, and ground movement arranged through one principal.",
    href: "/services/private-jet",
    cta: "Charter a jet",
  },
];

export default function ServiceCards() {
  return (
    <section id="services" className="py-20 lg:py-28 bg-obsidian border-b border-border">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end mb-14 lg:mb-20">
          <div className="lg:col-span-7">
            <p className="eyebrow text-gold tracking-[0.25em] mb-6">What we do</p>
            <h2 className="display-serif-sm text-off-white">One partner, end to end</h2>
          </div>
          <p className="text-muted text-lead lg:col-span-4 lg:col-start-9 lg:pb-2">
            Homes, management, and aviation, arranged through one principal who answers for all of it.
          </p>
        </div>

        <div className="border-t border-border">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: i * 0.05, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <Link
                href={service.href}
                className="group grid gap-3 lg:grid-cols-12 lg:items-baseline py-8 lg:py-10 border-b border-border transition-colors duration-300 hover:bg-obsidian/60 px-2 lg:px-4 -mx-2 lg:-mx-4"
              >
                <span className="font-serif font-light text-muted text-sm lg:col-span-1">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-serif font-light text-off-white text-[clamp(24px,3vw,38px)] leading-tight lg:col-span-4 transition-transform duration-500 ease-out lg:group-hover:translate-x-2">
                  {service.title}
                </h3>
                <p className="text-muted leading-relaxed text-sm max-w-md lg:col-span-5">
                  {service.desc}
                </p>
                <span className="inline-flex items-center gap-2 text-off-white text-sm font-medium lg:col-span-2 lg:justify-self-end border-b border-transparent group-hover:border-gold group-hover:text-gold transition-colors duration-300 pb-0.5 w-fit">
                  {service.cta}
                  <ArrowRight size={15} strokeWidth={1.5} className="transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
