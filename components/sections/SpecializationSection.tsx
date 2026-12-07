"use client";

import Link from "next/link";
import { ArrowRight, Heart, ShieldCheck, Sparkles } from "lucide-react";
import { doctorInfo } from "@/content/clinic";
import { Reveal } from "../EditorialPrimitives";

const specializations = [
  {
    id: "aesthetic-dermatology",
    icon: Sparkles,
    title: "Aesthetic Dermatology",
    description:
      "Doctor-led clinical treatments focused on skin clarity, acne & scar repair, pigmentation control, chemical peeling, and natural facial rejuvenation.",
  },
  {
    id: "trichologist",
    icon: ShieldCheck,
    title: "Trichology & Hair Care",
    description:
      "Root-cause scalp diagnostics and regenerative therapies including Hair PRP, GFC, DR. CYJ hair fillers, stem cell care, and FUE guidance.",
  },
  {
    id: "cosmetologist",
    icon: Heart,
    title: "Cosmetology & Laser",
    description:
      "Ayurveda-informed cosmetology paired with triple-wavelength diode laser hair reduction and bespoke medi-facials calibrated for Indian skin.",
  },
];

export function SpecializationSection() {
  return (
    <section className="bg-[#FBF4F2] py-14 sm:py-18 lg:py-20 border-t border-[#D59F9D]/25">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.85rem] font-normal text-[#2B2A28]">
              Specialization
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5E5A59] sm:text-base">
              Doctor-led clinical disciplines practiced by {doctorInfo.name} at{" "}
              Doctor Skinn Clinic, Ravet, Pune.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {specializations.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.id} delay={0.05 * idx}>
                <article className="flex h-full flex-col justify-between rounded-[22px] border border-[#D59F9D]/45 bg-[#FFF9F7] p-6 sm:p-7 shadow-[0_8px_24px_rgba(43,42,40,0.03)] transition-all hover:border-[#A85558]/50 hover:shadow-[0_14px_32px_rgba(43,42,40,0.06)]">
                  <div>
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#D59F9D]/50 bg-[#F4E1DF]/80 text-[#A85558]">
                      <Icon className="h-5 w-5" strokeWidth={1.65} />
                    </span>

                    <h3 className="mt-5 font-serif text-2xl font-normal text-[#2B2A28]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#5E5A59]">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#D59F9D]/30 pt-4 text-xs">
                    <span className="font-medium text-[#A85558]">
                      Doctor-Led Care
                    </span>
                    <Link
                      href="/about"
                      className="inline-flex items-center gap-1 font-semibold text-[#2B2A28] hover:text-[#A85558] transition-colors"
                    >
                      Meet Dr. Namrata
                      <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.8} />
                    </Link>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
