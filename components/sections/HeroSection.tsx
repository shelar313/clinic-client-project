"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar, MessageCircle, Star } from "lucide-react";
import { doctorInfo } from "@/content/clinic";
import { clinicImages } from "@/content/images";
import { reviewsSummary } from "@/content/reviews";
import { getDefaultWhatsAppUrl } from "@/lib/whatsapp";
import { useSmoothScroll } from "../Providers";
import { MagneticAction } from "../EditorialPrimitives";

export function HeroSection() {
  const { scrollTo } = useSmoothScroll();

  return (
    <section className="relative overflow-hidden bg-[#FBF4F2] pb-14 pt-8 sm:pb-20 sm:pt-12 lg:pb-24 lg:pt-14">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left editorial copy */}
          <div className="lg:col-span-6 text-center lg:text-left">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A85558]"
            >
              Doctor Skinn Clinic · Ravet, Pune
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 font-serif text-[2.55rem] leading-[1.06] font-normal tracking-tight text-[#2B2A28] sm:text-5xl lg:text-[4rem]"
            >
              Personalised
              <span className="block italic text-[#A85558]">
                Skin, Hair &amp; Laser
              </span>
              Care in Pune
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.16 }}
              className="mt-4 text-base font-medium text-[#2B2A28]"
            >
              Advanced Skin, Hair &amp; Laser Treatments in Ravet, Pune
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.2 }}
              className="mt-1 font-serif text-lg italic text-[#5E5A59]"
            >
              Where Ayurveda Knowledge Meets Modern Aesthetics
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.24 }}
              className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-[#5E5A59] sm:text-base lg:mx-0"
            >
              Led by{" "}
              <strong className="font-semibold text-[#2B2A28]">
                {doctorInfo.name}
              </strong>{" "}
              (Ayurveda · Dermatology · Cosmetology · Trichology). Dedicated to
              personalized clinical care and holistic results with{" "}
              <strong className="font-semibold text-[#2B2A28]">
                15+ Years of Experience
              </strong>{" "}
              in Ravet, PCMC.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.3 }}
              className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start"
            >
              <MagneticAction className="w-full sm:w-auto">
                <Link
                  href="#contact-booking"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo("#contact-booking");
                  }}
                  className="inline-flex h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#2B2A28] px-6 text-xs font-semibold uppercase tracking-[0.14em] text-white shadow-[0_10px_26px_rgba(43,42,40,0.2)] transition-all hover:bg-[#A85558] active:scale-[0.97]"
                >
                  <Calendar className="h-4 w-4" strokeWidth={1.75} />
                  Book a Consultation
                </Link>
              </MagneticAction>

              <MagneticAction className="w-full sm:w-auto">
                <a
                  href={getDefaultWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-[#D59F9D] bg-white px-6 text-xs font-semibold uppercase tracking-[0.14em] text-[#2B2A28] transition-all hover:border-[#A85558] hover:text-[#A85558] active:scale-[0.97]"
                >
                  <MessageCircle
                    className="h-4 w-4 text-[#25D366]"
                    strokeWidth={2}
                  />
                  WhatsApp Us
                </a>
              </MagneticAction>
            </motion.div>
          </div>

          {/* Right Centered Doctor Card (equal margin both sides on mobile & desktop, matching reference) */}
          <div className="lg:col-span-6 flex justify-center">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto w-full max-w-[440px] overflow-hidden rounded-[24px] border border-[#D59F9D]/45 bg-white shadow-[0_24px_54px_rgba(43,42,40,0.10)]"
            >
              {/* Doctor portrait with floating top-right Google Rating pill */}
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#F4E1DF]">
                <Image
                  src={clinicImages.doctorPortrait.src!}
                  alt={clinicImages.doctorPortrait.alt}
                  fill
                  sizes="(max-width: 640px) 92vw, 440px"
                  className="object-cover object-top"
                  preload
                />

                {/* Top-right floating Google Rating badge */}
                <div className="absolute right-3.5 top-3.5 flex items-center gap-2.5 rounded-xl border border-[#D59F9D]/40 bg-white/95 px-3.5 py-2 shadow-md backdrop-blur-xs">
                  <span className="inline-flex items-center gap-1 text-sm font-bold text-[#A85558]">
                    <Star className="h-3.5 w-3.5 fill-[#FBBC04] text-[#FBBC04]" />
                    {reviewsSummary.rating.toFixed(1)}
                  </span>
                  <div className="border-l border-[#D59F9D]/40 pl-2.5 leading-tight">
                    <p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-[#5E5A59]">
                      Google Rating
                    </p>
                    <p className="text-[11px] font-medium text-[#2B2A28]">
                      {reviewsSummary.sourceLabel}
                    </p>
                  </div>
                </div>
              </div>

              {/* Attached bottom white card with exact degrees + badge */}
              <div className="flex flex-col gap-3 border-t border-[#D59F9D]/25 bg-white px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <p className="font-serif text-xl font-medium text-[#2B2A28]">
                    {doctorInfo.name}
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#5E5A59]">
                    BAMS · MSc in Facial Aesthetics &amp; Trichology · Fellowship in
                    Medical Cosmetology (Germany) · Ex. Medical Officer, Y.C.M.
                    Hospital
                  </p>
                </div>

                <span className="shrink-0 self-start sm:self-center rounded-lg border border-[#D59F9D]/60 bg-[#FBF4F2] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#A85558]">
                  Aesthetic Expert
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
