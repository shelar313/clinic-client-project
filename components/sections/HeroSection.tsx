"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  MessageCircle,
  Star,
  Sparkles,
  ClipboardCheck,
  Stethoscope,
} from "lucide-react";
import { doctorInfo } from "@/content/clinic";
import { clinicImages } from "@/content/images";
import { getDefaultWhatsAppUrl } from "@/lib/whatsapp";
import { useSmoothScroll } from "../Providers";
import { MagneticAction } from "../EditorialPrimitives";

const headlineWords = [
  { text: "Holistic", italic: false },
  { text: "skin", italic: false },
  { text: "&", italic: false },
  { text: "hair", italic: false },
  { text: "care,", italic: false },
  { text: "guided", italic: true },
  { text: "by", italic: true },
  { text: "medical", italic: true },
  { text: "clarity.", italic: true },
];

const badgeIcons = [Star, Sparkles, ClipboardCheck, Stethoscope];

export function HeroSection() {
  const { scrollTo } = useSmoothScroll();
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });
  const archParallaxY = useTransform(scrollYProgress, [0, 1], [0, 36]);

  return (
    <section
      ref={containerRef}
      className="relative overflow-hidden bg-[#FBF4F2] pb-14 pt-8 sm:pb-20 sm:pt-12 lg:pb-24 lg:pt-14"
    >
      {/* Faint rose studio wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-0 h-[420px] w-[420px] rounded-full bg-[#F4E1DF]/90 blur-3xl sm:h-[540px] sm:w-[540px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 h-[320px] w-[320px] rounded-full bg-[#D59F9D]/20 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left editorial copy — centred on phones, left-aligned on desktop */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 rounded-full border border-[#D59F9D]/65 bg-white/80 px-4 py-1.5 text-xs font-medium tracking-wide text-[#5E5A59] shadow-2xs"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#A85558]" />
              Skin · Hair · Laser Clinic in Ravet, Pune
            </motion.div>

            {/* Masked word-by-word H1 reveal */}
            <h1 className="mt-5 font-serif text-[2.45rem] leading-[1.06] font-normal tracking-tight text-[#2B2A28] sm:text-5xl lg:text-[4.15rem]">
              {headlineWords.map((word, idx) => (
                <span
                  key={`${word.text}-${idx}`}
                  className="inline-block overflow-hidden align-bottom mr-[0.22em]"
                >
                  <motion.span
                    initial={{ y: "105%", opacity: 0 }}
                    animate={{ y: "0%", opacity: 1 }}
                    transition={{
                      duration: 0.55,
                      delay: 0.04 * idx,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`inline-block ${
                      word.italic ? "italic text-[#A85558]" : ""
                    }`}
                  >
                    {word.text}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-[#5E5A59] sm:text-lg lg:mx-0"
            >
              Personalized Skin, Hair, Laser & Beauty Rejuvenation by{" "}
              <strong className="font-semibold text-[#2B2A28]">
                Dr. Namrata Yashwant Bhosale
              </strong>{" "}
              — blending Ayurveda knowledge with Dermatology, Cosmetology &
              Trichology for 15+ years in Ravet, Pune.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start"
            >
              <MagneticAction className="w-full sm:w-auto">
                <Link
                  href="#contact-booking"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo("#contact-booking");
                  }}
                  className="inline-flex h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#A85558] px-7 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(168,85,88,0.28)] transition-all hover:bg-[#8F4447] active:scale-[0.97]"
                >
                  Book Appointment
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                </Link>
              </MagneticAction>

              <MagneticAction className="w-full sm:w-auto">
                <a
                  href={getDefaultWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-[#2B2A28]/25 bg-white/80 px-7 text-sm font-semibold text-[#2B2A28] transition-all hover:border-[#A85558] hover:text-[#A85558] active:scale-[0.97]"
                >
                  <MessageCircle
                    className="h-4 w-4 text-[#25D366]"
                    strokeWidth={2}
                  />
                  WhatsApp Us
                </a>
              </MagneticAction>
            </motion.div>

            {/* Four trust badges */}
            <motion.ul
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 grid grid-cols-1 gap-2.5 text-left sm:grid-cols-2 max-w-xl mx-auto lg:mx-0"
            >
              {doctorInfo.trustBadges.map((badge, index) => {
                const Icon = badgeIcons[index % badgeIcons.length];
                return (
                  <li
                    key={badge}
                    className="flex items-center gap-3 rounded-2xl border border-[#D59F9D]/35 bg-white/75 px-3.5 py-2.5 text-xs sm:text-sm font-medium text-[#2B2A28]"
                  >
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F4E1DF] text-[#A85558]">
                      <Icon className="h-3.5 w-3.5" strokeWidth={1.75} />
                    </span>
                    <span>{badge}</span>
                  </li>
                );
              })}
            </motion.ul>
          </div>

          {/* Right Arch Portrait */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[330px] sm:max-w-[380px] lg:max-w-[420px] pt-4 pb-6">
              {/* Offset parallax rose arch behind portrait */}
              <motion.div
                style={{ y: archParallaxY }}
                aria-hidden="true"
                className="absolute right-0 top-0 bottom-10 left-6 rounded-t-[999px] rounded-b-[28px] border border-[#D59F9D]/70 bg-[#F4E1DF]"
              />

              {/* Main 4:5 portrait arch */}
              <motion.div
                initial={{ clipPath: "inset(12% 0% 0% 0% round 220px 220px 28px 28px)", opacity: 0.4 }}
                animate={{ clipPath: "inset(0% 0% 0% 0% round 220px 220px 28px 28px)", opacity: 1 }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10 mr-4 overflow-hidden rounded-t-[999px] rounded-b-[28px] border-[6px] border-white bg-[#F4E1DF] shadow-[0_24px_54px_rgba(43,42,40,0.14)]"
              >
                <div className="relative aspect-[4/5] w-full">
                  <Image
                    src={clinicImages.doctorPortrait.src!}
                    alt={clinicImages.doctorPortrait.alt}
                    fill
                    sizes="(max-width: 640px) 85vw, (max-width: 1024px) 380px, 420px"
                    className="object-cover object-top"
                    preload
                  />
                </div>
              </motion.div>

              {/* Floating Nameplate */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-20 -mt-7 ml-5 mr-1 rounded-[20px] border border-[#D59F9D]/55 bg-white/95 px-5 py-3.5 shadow-[0_14px_34px_rgba(43,42,40,0.10)] backdrop-blur-sm"
              >
                <p className="font-serif text-lg font-semibold text-[#2B2A28]">
                  {doctorInfo.nameplateTitle}
                </p>
                <p className="mt-0.5 text-xs font-medium text-[#A85558]">
                  {doctorInfo.nameplateSubtitle}
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
