"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, Sparkles } from "lucide-react";
import { clinicImages } from "@/content/images";
import { buildTreatmentWhatsAppUrl } from "@/lib/whatsapp";
import { useSmoothScroll } from "../Providers";
import { Reveal } from "../EditorialPrimitives";

const weddingPlans = [
  {
    title: "2–4 Months Bridal Radiance Plan",
    detail: "Comprehensive acne, pigmentation, body laser & barrier care",
  },
  {
    title: "45-Day Glow & Body Prep Plan",
    detail: "Focused corrective peels, body polishing & hair nourishment",
  },
  {
    title: "Pre-Event Express Glow Plan",
    detail: "HydraGlow & Bridal Radiance medi-facials with IV glow support",
  },
];

export function PreWeddingSection() {
  const { scrollTo } = useSmoothScroll();

  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Portrait Frame */}
          <Reveal className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[430px] overflow-hidden rounded-[24px] border border-[#D59F9D]/45 bg-[#F4E1DF] shadow-[0_20px_50px_rgba(43,42,40,0.08)]">
              <div className="relative aspect-[4/5] w-full">
                <Image
                  src={clinicImages.services.bridal}
                  alt="Bridal and pre-wedding skin radiance care at Doctor Skinn Clinic, Ravet"
                  fill
                  sizes="(max-width: 1024px) 92vw, 430px"
                  className="object-cover"
                  loading="lazy"
                />
              </div>

              <div className="absolute bottom-4 left-4 rounded-xl border border-[#D59F9D]/40 bg-white/95 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#A85558] shadow-sm">
                Tailored Protocols
              </div>
            </div>
          </Reveal>

          {/* Right Bridal Editorial Copy */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A85558]">
              <Sparkles className="h-3.5 w-3.5" strokeWidth={1.75} />
              Pre-Wedding Excellence
            </p>

            <h2 className="mt-3 font-serif text-3xl leading-[1.1] font-semibold text-[#2B2A28] sm:text-4xl lg:text-[3.1rem]">
              Your Journey to{" "}
              <em className="italic text-[#A85558]">Radiant Wedding Skin</em>
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#5E5A59] sm:text-base">
              Begin your bridal and groom skincare journey with personalized,
              clinically guided care. From pigmentation and body polishing to
              custom medi-facials and IV glow drips, our plans are paced around
              your celebration dates.
            </p>

            <ul className="mt-6 space-y-2.5 text-sm text-[#2B2A28]">
              {weddingPlans.map((plan) => (
                <li key={plan.title} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A85558]" />
                  <span>
                    <strong className="font-semibold">{plan.title}:</strong>{" "}
                    <span className="text-[#5E5A59]">{plan.detail}</span>
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="#contact-booking"
                onClick={(e) => {
                  if (window.location.pathname === "/") {
                    e.preventDefault();
                    scrollTo("#contact-booking");
                  }
                }}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#2B2A28] px-6 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-all hover:bg-[#A85558]"
              >
                <Calendar className="h-4 w-4" strokeWidth={1.75} />
                Book Consultation
              </Link>

              <a
                href={buildTreatmentWhatsAppUrl("Bridal & Pre-Wedding Packages")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-[#D59F9D] bg-[#FBF4F2] px-6 text-xs font-semibold uppercase tracking-[0.14em] text-[#2B2A28] transition-colors hover:border-[#A85558] hover:text-[#A85558]"
              >
                View Pre-Wedding Plans
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
