"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, Plus } from "lucide-react";
import { faqItems } from "@/content/faqs";
import { getDefaultWhatsAppUrl } from "@/lib/whatsapp";
import { Reveal, SectionEyebrow } from "../EditorialPrimitives";

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(faqItems[0].id);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-4">
            <SectionEyebrow label="Common Questions" />
            <h2 className="mt-4 font-serif text-3xl leading-[1.12] font-semibold text-[#2B2A28] sm:text-4xl lg:text-[2.75rem]">
              Clear answers before{" "}
              <em className="italic text-[#A85558]">you visit.</em>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#5E5A59] sm:text-base">
              Have a question not listed here? Ask Skinn Assist in the corner
              or write to our Ravet clinic team on WhatsApp.
            </p>
            <a
              href={getDefaultWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex h-11 items-center gap-2 rounded-full border border-[#D59F9D] bg-[#FBF4F2] px-5 text-sm font-semibold text-[#2B2A28] transition-colors hover:border-[#A85558] hover:text-[#A85558]"
            >
              <MessageCircle className="h-4 w-4 text-[#25D366]" strokeWidth={2} />
              Ask on WhatsApp
            </a>
          </Reveal>

          <div className="lg:col-span-8 divide-y divide-[#D59F9D]/40 border-y border-[#D59F9D]/40">
            {faqItems.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id} className="py-1">
                  <h3>
                    <button
                      type="button"
                      onClick={() => toggle(item.id)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      id={`faq-btn-${item.id}`}
                      className="flex min-h-[56px] w-full items-center justify-between gap-4 py-4 text-left transition-colors hover:text-[#A85558]"
                    >
                      <span className="font-serif text-xl sm:text-2xl font-normal text-[#2B2A28]">
                        {item.question}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all ${
                          isOpen
                            ? "border-[#A85558] bg-[#A85558] text-white rotate-45"
                            : "border-[#D59F9D]/60 bg-[#FBF4F2] text-[#2B2A28]"
                        }`}
                      >
                        <Plus className="h-4 w-4" strokeWidth={1.8} />
                      </span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-panel-${item.id}`}
                        role="region"
                        aria-labelledby={`faq-btn-${item.id}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-5 pr-6 text-sm leading-relaxed text-[#5E5A59] sm:text-base">
                          {item.answer}
                        </p>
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
