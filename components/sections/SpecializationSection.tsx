"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Heart, ShieldCheck, Sparkles } from "lucide-react";
import { doctorInfo } from "@/content/clinic";
import { clinicImages } from "@/content/images";
import { Reveal } from "../EditorialPrimitives";

const specializations = [
  {
    id: "aesthetic-dermatology",
    icon: Sparkles,
    eyebrow: "Clinical Dermatology & Barrier Care",
    title: "Aesthetic Dermatology",
    image: clinicImages.services.pigmentation,
    imageAlt: "Clinical aesthetic dermatology and laser skin care at Doctor Skinn Clinic",
    description:
      "Doctor-led clinical treatments focused on skin clarity, acne & scar repair, pigmentation control, chemical peeling, and natural facial rejuvenation.",
  },
  {
    id: "cosmetologist",
    icon: Heart,
    eyebrow: "Precision Laser & Medi-Facials",
    title: "Cosmetology & Laser",
    image: clinicImages.services.laserAesthetic,
    imageAlt: "Cosmetology and contact-cooled laser treatment session",
    description:
      "Ayurveda-informed cosmetology paired with triple-wavelength diode laser hair reduction and bespoke medi-facials calibrated for Indian skin.",
  },
  {
    id: "trichologist",
    icon: ShieldCheck,
    eyebrow: "Scientific Trichology & Scalp Care",
    title: "Trichology & Hair Care",
    image: clinicImages.services.hairRestoration,
    imageAlt: "Trichology scalp diagnostics and hair restoration consultation",
    description:
      "Root-cause scalp diagnostics and regenerative therapies including Hair PRP, GFC, DR. CYJ hair fillers, stem cell care, and FUE guidance.",
  },
];

export function SpecializationSection() {
  return (
    <section className="bg-[#FBF4F2] py-14 sm:py-18 lg:py-20 border-t border-[#D59F9D]/25">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.85rem] font-semibold text-[#2B2A28]">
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
                <article className="flex h-full flex-col overflow-hidden rounded-[22px] border border-[#D59F9D]/45 bg-[#FFF9F7] shadow-[0_8px_24px_rgba(43,42,40,0.03)] transition-all hover:border-[#A85558]/50 hover:shadow-[0_14px_32px_rgba(43,42,40,0.06)]">
                  {/* Top visual image per specialization point */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F4E1DF]">
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      sizes="(max-width: 768px) 92vw, 31vw"
                      className="object-cover transition-transform duration-500 hover:scale-105"
                      loading="lazy"
                    />
                    <span className="absolute left-3.5 bottom-3.5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#D59F9D]/60 bg-white/95 text-[#A85558] shadow-xs">
                      <Icon className="h-4 w-4" strokeWidth={1.75} />
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#A85558]">
                        {item.eyebrow}
                      </p>
                      <h3 className="mt-2 font-serif text-2xl font-semibold text-[#2B2A28]">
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
