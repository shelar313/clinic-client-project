"use client";

import { processSteps } from "@/content/clinic";
import { Reveal, SectionEyebrow } from "../EditorialPrimitives";

export function ProcessSection() {
  return (
    <section id="process" className="bg-[#FBF4F2] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <SectionEyebrow label="Your Visit" />
            <h2 className="mt-4 font-serif text-3xl leading-[1.12] font-semibold text-[#2B2A28] sm:text-4xl lg:text-[2.85rem]">
              How your care unfolds,{" "}
              <em className="italic text-[#A85558]">step by step.</em>
            </h2>
          </div>
        </Reveal>

        {/* Desktop horizontal 4-col with connecting line; Mobile vertical timeline */}
        <div className="relative mt-12">
          {/* Desktop horizontal connecting line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-6 right-6 top-6 hidden h-[1px] bg-[#D59F9D]/65 lg:block"
          />

          {/* Mobile vertical connecting line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-10 left-6 top-6 w-[1px] bg-[#D59F9D]/65 lg:hidden"
          />

          <ol className="grid grid-cols-1 gap-6 lg:grid-cols-4 lg:gap-6">
            {processSteps.map((item, idx) => (
              <Reveal key={item.step} delay={0.05 * idx}>
                <li className="relative flex gap-5 lg:flex-col lg:gap-5">
                  <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#A85558]/50 bg-white font-serif text-lg font-semibold text-[#A85558] shadow-xs">
                    {item.step}
                  </div>

                  <div className="flex-1 rounded-[22px] border border-[#D59F9D]/40 bg-white p-5 sm:p-6 shadow-[0_8px_24px_rgba(43,42,40,0.03)]">
                    <h3 className="font-serif text-2xl font-semibold text-[#2B2A28]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#5E5A59]">
                      {item.description}
                    </p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
