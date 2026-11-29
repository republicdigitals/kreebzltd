"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, ArrowRight } from "lucide-react";

export interface FaqItem {
  question: string;
  answer: string;
}

const defaultFaqs: FaqItem[] = [
  {
    question: "I'm abroad — how do I buy or manage property in Lagos safely?",
    answer: "Most of our clients are. You get a named principal, verified documentation, and video walkthroughs before you commit a naira — and the same team manages the property after you buy."
  },
  {
    question: "Do you handle both residential and commercial properties?",
    answer: "Yes — homes, penthouses, and commercial spaces across Lagos, mainly for private clients and corporate buyers."
  },
  {
    question: "What is your typical response time for property inquiries?",
    answer: "Within one business day — from a named principal who stays on your file, not a shared inbox."
  },
  {
    question: "Do you offer property management services?",
    answer: "Yes. Repairs, staff, compliance, tenants — we run the property so you don't have to. Ideal for absentee owners and busy professionals."
  },
  {
    question: "Are all your properties listed on the website?",
    answer: "No — a lot of our best properties never get listed publicly. Tell us what you're looking for and we'll source it discreetly."
  },
  {
    question: "How do you ensure the security of transactions?",
    answer: "Every transaction goes through independent legal review and verified documentation before money moves. We can walk you through the exact checks before you commit."
  }
];

interface FAQProps {
  items?: FaqItem[];
  heading?: string;
  eyebrow?: string;
}

export default function FAQ({
  items = defaultFaqs,
  heading = "Frequently Asked Questions",
  eyebrow = "Straight answers",
}: FAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-20 lg:py-28 bg-white border-b border-black/10">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <p className="eyebrow text-[#f96300] mb-4">{eyebrow}</p>
            <h2 className="display-serif-sm text-black">{heading}</h2>
            <p className="mt-4 text-sm leading-relaxed text-black/60 max-w-xs">
              Direct answers for buyers, diaspora investors, and asset owners.
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.2em] text-black hover:text-[#f96300] transition-colors"
            >
              <span>Speak with a principal</span>
              <ArrowRight size={14} strokeWidth={1.5} />
            </Link>
          </div>

          <div className="lg:col-span-8 border-t border-black/15">
            {items.map((faq, i) => {
              const isOpen = openIndex === i;
              return (
                <div
                  key={faq.question}
                  className="border-b border-black/12 transition-colors duration-200"
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between py-6 text-left focus:outline-none group"
                  >
                    <span className="font-sans font-medium text-[17px] lg:text-[18px] text-black group-hover:text-[#f96300] transition-colors pr-8">
                      {faq.question}
                    </span>
                    <span className={`shrink-0 w-7 h-7 border flex items-center justify-center transition-colors ${isOpen ? 'border-black bg-black text-white' : 'border-black/25 text-black/60 group-hover:border-black group-hover:text-black'}`}>
                      {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="pb-6 pr-10 text-[15px] text-black/65 leading-relaxed max-w-2xl">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
