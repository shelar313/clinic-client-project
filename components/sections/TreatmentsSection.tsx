"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight, Calendar, Check, ChevronDown, Sparkles } from "lucide-react";
import {
  signatureFacials,
  treatmentCategories,
  type TreatmentCategory,
} from "@/content/treatments";
import { clinicImages } from "@/content/images";
import { buildTreatmentWhatsAppUrl } from "@/lib/whatsapp";
import { Reveal } from "../EditorialPrimitives";

const categoryImageMap: Record<string, { src: string; eyebrow: string }> = {
  "skin-rejuvenation": {
    src: clinicImages.services.skinRejuvenation,
    eyebrow: "In-Clinic Care",
  },
  "hair-restoration": {
    src: clinicImages.services.hairRestoration,
    eyebrow: "Trichology & Scalp",
  },
  "advanced-aesthetic": {
    src: clinicImages.services.laserAesthetic,
    eyebrow: "Precision Laser",
  },
  "dermatology-fungal": {
    src: clinicImages.services.dermatology,
    eyebrow: "Clinical Dermatology",
  },
  "bridal-pre-wedding": {
    src: clinicImages.services.bridal,
    eyebrow: "Pre-Wedding Care",
  },
  "acne-scar": {
    src: clinicImages.services.acneScar,
    eyebrow: "Clarifying Therapy",
  },
  pigmentation: {
    src: clinicImages.services.pigmentation,
    eyebrow: "Tone Restoration",
  },
  "tanning-lightening": {
    src: clinicImages.services.tanningLightening,
    eyebrow: "De-Tan & Brightening",
  },
};

function SpecialtyCard({
  category,
  idx,
  isExpanded,
  onToggle,
}: {
  category: TreatmentCategory;
  idx: number;
  isExpanded: boolean;
  onToggle: () => void;
}) {
  const media = categoryImageMap[category.id];

  return (
    <Reveal delay={0.04 * idx}>
      <article
        id={category.id}
        className="flex h-full flex-col overflow-hidden rounded-[22px] border border-[#D59F9D]/45 bg-white shadow-[0_10px_30px_rgba(43,42,40,0.04)] transition-all hover:shadow-[0_16px_40px_rgba(43,42,40,0.08)]"
      >
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F4E1DF]">
          <Image
            src={media.src}
            alt={category.title}
            fill
            sizes="(max-width: 768px) 92vw, (max-width: 1024px) 46vw, 31vw"
            className="object-cover transition-transform duration-500 hover:scale-105"
            loading="lazy"
          />
        </div>

        <div className="flex flex-1 flex-col justify-between p-6">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#A85558]">
              {media.eyebrow}
            </p>
            <h3 className="mt-2 font-serif text-2xl font-semibold text-[#2B2A28]">
              {category.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#5E5A59]">
              {category.summary}
            </p>

            <button
              type="button"
              onClick={onToggle}
              aria-expanded={isExpanded}
              aria-controls={`list-${category.id}`}
              className="mt-4 inline-flex h-10 items-center gap-2 rounded-full border border-[#D59F9D]/55 bg-[#FBF4F2] px-4 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#2B2A28] transition-colors hover:border-[#A85558] hover:text-[#A85558]"
            >
              <span>
                {isExpanded
                  ? "Hide treatments"
                  : `View ${category.services.length} treatments`}
              </span>
              <ChevronDown
                className={`h-3.5 w-3.5 text-[#A85558] transition-transform duration-200 ${
                  isExpanded ? "rotate-180" : ""
                }`}
              />
            </button>

            {isExpanded && (
              <ul
                id={`list-${category.id}`}
                className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 border-t border-[#D59F9D]/25 pt-3"
              >
                {category.services.map((service) => (
                  <li
                    key={service}
                    className="flex items-start gap-2 text-xs text-[#2B2A28]/90"
                  >
                    <Check
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#A85558]"
                      strokeWidth={1.85}
                    />
                    <span>{service}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#D59F9D]/25 pt-4">
            <a
              href={buildTreatmentWhatsAppUrl(category.title)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2B2A28] hover:text-[#A85558] transition-colors"
            >
              WhatsApp Enquiry
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.8} />
            </a>

            <a
              href={buildTreatmentWhatsAppUrl(category.title)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#2B2A28] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#A85558]"
            >
              <Calendar className="h-3.5 w-3.5" strokeWidth={1.75} />
              Book Now
            </a>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export function TreatmentsSection() {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const toggleCategory = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const firstSix = treatmentCategories.slice(0, 6);
  const lastTwo = treatmentCategories.slice(6);

  return (
    <section
      id="treatments"
      className="bg-[#F4E1DF]/50 py-16 sm:py-20 lg:py-24 border-y border-[#D59F9D]/25"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A85558]">
              <Sparkles className="h-3.5 w-3.5" strokeWidth={1.75} />
              Disciplines of Care
            </p>
            <h2 className="mt-3 font-serif text-3xl leading-[1.12] font-semibold text-[#2B2A28] sm:text-4xl lg:text-[2.95rem]">
              Doctor Skinn Specialties
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5E5A59] sm:text-base">
              Evidence-based skin, hair &amp; laser protocols personally evaluated
              and guided by Dr. Namrata Yashwant Bhosale.
            </p>
          </div>
        </Reveal>

        {/* Top 6 cards in balanced 3-col desktop grid */}
        <div className="mt-11 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {firstSix.map((category, idx) => (
            <SpecialtyCard
              key={category.id}
              category={category}
              idx={idx}
              isExpanded={Boolean(expandedIds[category.id])}
              onToggle={() => toggleCategory(category.id)}
            />
          ))}
        </div>

        {/* Pigmentation + Tanning & Skin Lightening paired cleanly in 2 balanced columns */}
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mx-auto lg:max-w-4xl">
          {lastTwo.map((category, idx) => (
            <SpecialtyCard
              key={category.id}
              category={category}
              idx={idx + 6}
              isExpanded={Boolean(expandedIds[category.id])}
              onToggle={() => toggleCategory(category.id)}
            />
          ))}
        </div>

        {/* Signature Medi-Facials & Body Care */}
        <Reveal delay={0.08} className="mt-10">
          <div className="rounded-[22px] border border-[#D59F9D]/45 bg-white p-6 sm:p-8 shadow-[0_10px_30px_rgba(43,42,40,0.04)]">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between border-b border-[#D59F9D]/30 pb-4">
              <div className="flex items-center gap-2.5">
                <Sparkles className="h-4 w-4 text-[#A85558]" strokeWidth={1.75} />
                <h3 className="font-serif text-2xl font-semibold text-[#2B2A28]">
                  Signature Medi-Facials &amp; Body Care
                </h3>
              </div>
              <span className="text-xs text-[#5E5A59]">
                Targeted clinical facials, body polishing &amp; lightening care
              </span>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {signatureFacials.map((facial) => (
                <div
                  key={facial.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#D59F9D]/35 bg-[#FBF4F2]/75 p-4"
                >
                  <div>
                    <p className="font-serif text-xl font-semibold text-[#2B2A28]">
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
