"use client";

import { Sparkles } from "lucide-react";
import { whyChooseItems } from "@/content/clinic";
import { Reveal } from "../EditorialPrimitives";

export function WhyChooseSection() {
  const topFour = whyChooseItems.slice(0, 4);

  return (
    <section
      id="why-choose-us"
      className="bg-[#FBF4F2] py-16 sm:py-20 lg:py-24 border-y border-[#D59F9D]/25"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A85558]">
              <Sparkles className="h-3.5 w-3.5" strokeWidth={1.75} />
              What&apos;s Special at Doctor Skinn
            </p>
            <h2 className="mt-3 font-serif text-3xl leading-[1.12] font-semibold text-[#2B2A28] sm:text-4xl lg:text-[2.95rem]">
              Why Choose Doctor Skinn Clinic
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5E5A59] sm:text-base">
              Holistic dermatology built around 15+ years of clinical integrity,
              personalized evaluations, and gentle aesthetics.
            </p>
          </div>
        </Reveal>

        {/* 4 clean numbered cards matching reference screenshot */}
        <div className="mt-11 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {topFour.map((item, idx) => (
            <Reveal key={item.id} delay={0.04 * idx}>
              <article className="flex h-full flex-col justify-between rounded-[22px] border border-[#D59F9D]/45 bg-[#FFF9F7] p-6 shadow-[0_8px_24px_rgba(43,42,40,0.03)] transition-all hover:border-[#A85558]/55 hover:shadow-[0_14px_32px_rgba(43,42,40,0.06)]">
                <div>
                  <span className="font-serif text-2xl font-normal text-[#D59F9D]">
                    0{idx + 1}
                  </span>

                  <h3 className="mt-4 font-serif text-2xl leading-snug font-semibold text-[#2B2A28]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#5E5A59]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#D59F9D]/30 pt-4">
                  <span className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#5E5A59]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#A85558]" />
                    Verified Standard
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
