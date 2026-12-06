"use client";

import { useState } from "react";
import { ArrowUpRight, Check, ChevronDown, Sparkles } from "lucide-react";
import { signatureFacials, treatmentCategories } from "@/content/treatments";
import { buildTreatmentWhatsAppUrl } from "@/lib/whatsapp";
import { Reveal, SectionEyebrow } from "../EditorialPrimitives";

export function TreatmentsSection() {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    [treatmentCategories[0].id]: true,
  });

  const toggleCategory = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="treatments"
      className="bg-[#F4E1DF]/60 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <SectionEyebrow label="Clinical Services" />
            <h2 className="mt-4 font-serif text-3xl leading-[1.12] font-normal text-[#2B2A28] sm:text-4xl lg:text-[2.85rem]">
              Seven focused areas of{" "}
              <em className="italic text-[#A85558]">skin, hair & laser</em> care.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#5E5A59]">
            Planned after consultation. Tap any category to enquire on WhatsApp.
          </p>
        </div>

        {/* 1 col phone, 2 col tablet, 3 col desktop (7th card spans full width gracefully on lg) */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {treatmentCategories.map((category, idx) => {
            const isExpanded = Boolean(expandedIds[category.id]);
            const isSeventh = idx === treatmentCategories.length - 1;

            return (
              <Reveal
                key={category.id}
                delay={0.04 * idx}
                className={isSeventh ? "md:col-span-2 lg:col-span-3" : ""}
              >
                <article
                  id={category.id}
                  className={`flex h-full flex-col justify-between rounded-[24px] border border-[#D59F9D]/45 bg-white p-6 sm:p-7 shadow-[0_10px_32px_rgba(43,42,40,0.04)] transition-shadow hover:shadow-[0_16px_40px_rgba(43,42,40,0.08)] ${
                    isSeventh ? "lg:flex-row lg:items-center lg:gap-10" : ""
                  }`}
                >
                  <div className={isSeventh ? "lg:w-5/12" : ""}>
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-serif text-2xl italic text-[#D59F9D]">
                        0{idx + 1}
                      </span>
                      <span className="rounded-full bg-[#FBF4F2] border border-[#D59F9D]/40 px-3 py-1 text-[11px] font-medium text-[#5E5A59]">
                        {category.services.length} services
                      </span>
                    </div>

                    <h3 className="mt-3 font-serif text-2xl font-medium text-[#2B2A28]">
                      {category.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#5E5A59]">
                      {category.summary}
                    </p>
                  </div>

                  <div className={isSeventh ? "lg:w-7/12" : "mt-5 flex-1 flex flex-col justify-between"}>
                    {/* Mobile collapsible toggle */}
                    <button
                      type="button"
                      onClick={() => toggleCategory(category.id)}
                      aria-expanded={isExpanded}
                      aria-controls={`list-${category.id}`}
                      className="mt-4 flex h-11 w-full items-center justify-between rounded-full border border-[#D59F9D]/45 bg-[#FBF4F2] px-4 text-xs font-semibold uppercase tracking-[0.12em] text-[#2B2A28] md:hidden"
                    >
                      <span>
                        {isExpanded ? "Hide treatments" : "View all treatments"}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 text-[#A85558] transition-transform duration-200 ${
                          isExpanded ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {/* Checklist: collapsible on phone, always visible on tablet/desktop */}
                    <ul
                      id={`list-${category.id}`}
                      className={`mt-4 gap-x-4 gap-y-2 ${
                        isExpanded ? "grid" : "hidden md:grid"
                      } ${
                        isSeventh
                          ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
                          : "grid-cols-1"
                      }`}
                    >
                      {category.services.map((service) => (
                        <li
                          key={service}
                          className="flex items-start gap-2.5 text-sm text-[#2B2A28]/90"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#A85558]"
                            strokeWidth={1.85}
                          />
                          <span>{service}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 pt-4 border-t border-[#D59F9D]/25">
                      <a
                        href={buildTreatmentWhatsAppUrl(category.title)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-11 w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#A85558] px-5 text-xs font-semibold uppercase tracking-[0.1em] text-white transition-all hover:bg-[#8F4447] active:scale-[0.97]"
                      >
                        Book This Treatment
                        <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Signature Medi-Facials highlight from clinic brochure */}
        <Reveal delay={0.08} className="mt-10">
          <div className="rounded-[24px] border border-[#D59F9D]/50 bg-white p-6 sm:p-8 shadow-[0_10px_30px_rgba(43,42,40,0.04)]">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between border-b border-[#D59F9D]/30 pb-4">
              <div className="flex items-center gap-2.5">
                <Sparkles className="h-4 w-4 text-[#A85558]" strokeWidth={1.75} />
                <h3 className="font-serif text-2xl font-normal text-[#2B2A28]">
                  Signature Medi-Facials
                </h3>
              </div>
              <span className="text-xs text-[#5E5A59]">
                Targeted clinical facials tailored to your skin type
              </span>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {signatureFacials.map((facial) => (
                <div
                  key={facial.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#D59F9D]/35 bg-[#FBF4F2]/75 p-4"
                >
                  <div>
                    <p className="font-serif text-xl font-medium text-[#2B2A28]">
                      {facial.name}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#5E5A59]">
                      {facial.detail}
                    </p>
                  </div>
                  <p className="mt-3 pt-2.5 border-t border-[#D59F9D]/25 text-[11px] font-medium text-[#A85558]">
                    Ideal for: {facial.idealFor}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
