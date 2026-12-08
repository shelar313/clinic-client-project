"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Droplets,
  GraduationCap,
  Leaf,
  Quote,
  Sparkles,
} from "lucide-react";
import { clinicInfo, doctorInfo } from "@/content/clinic";
import { clinicImages } from "@/content/images";
import { Reveal, SectionEyebrow } from "../EditorialPrimitives";
import { useSmoothScroll } from "../Providers";

const clinicPillars = [
  {
    icon: Leaf,
    title: "Ayurveda + Clinical Dermatology",
    detail:
      "Uniting 15+ years of Ayurvedic perspective with evidence-based dermatology for lasting skin balance.",
  },
  {
    icon: Droplets,
    title: "Root-Cause Hair & Scalp Care",
    detail:
      "Detailed evaluation of nutrition, stress, hormones, and scalp health paired with PRP/GFC & hair fillers.",
  },
  {
    icon: Sparkles,
    title: "Precision Laser & Medi-Facials",
    detail:
      "Triple-wavelength cooling diode laser and targeted facials calibrated specifically for Indian skin.",
  },
];

export function AboutDoctorSection() {
  const { reducedMotion, scrollTo } = useSmoothScroll();
  const galleryRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  // Seamless continuous auto-rotation for clinic & equipment gallery
  useEffect(() => {
    if (reducedMotion || paused) return;
    const el = galleryRef.current;
    if (!el) return;

    let floatPos = el.scrollLeft;
    let rafId = 0;

    const tick = () => {
      if (!el) return;
      const half = el.scrollWidth / 2;
      if (half > 0) {
        floatPos += 0.6;
        if (floatPos >= half) {
          floatPos -= half;
        }
        el.scrollLeft = floatPos;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [paused, reducedMotion]);

  const slideGallery = (direction: -1 | 1) => {
    const el = galleryRef.current;
    if (!el) return;
    const step = 320;
    el.scrollBy({
      left: direction * step,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  };

  const loopedGallery = [...clinicImages.clinicGallery, ...clinicImages.clinicGallery];

  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Part 1: Clinic intro + Structured Clinical Approach UI card */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-6">
            <SectionEyebrow label="About the Clinic" />
            <h2 className="mt-4 font-serif text-3xl leading-[1.12] font-semibold text-[#2B2A28] sm:text-4xl lg:text-[2.75rem]">
              {doctorInfo.introHeading}
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-[#5E5A59]">
              {doctorInfo.introParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-[#D59F9D]/60 bg-[#FBF4F2] px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#2B2A28]">
              <span className="h-2 w-2 rounded-full bg-[#A85558]" />
              15+ Years Experience · Holistic &amp; Clinical Care
            </div>
          </Reveal>

          {/* Clean editorial UI panel replacing the treatment-room photo */}
          <Reveal delay={0.08} className="lg:col-span-6">
            <div className="rounded-[26px] border border-[#D59F9D]/45 bg-[#FFF9F7] p-6 sm:p-8 shadow-[0_14px_40px_rgba(43,42,40,0.05)]">
              <div className="flex items-center justify-between border-b border-[#D59F9D]/30 pb-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A85558]">
                  The Doctor Skinn Approach
                </p>
                <span className="rounded-full border border-[#D59F9D]/55 bg-white px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#2B2A28]">
                  Ravet · PCMC
                </span>
              </div>

              <div className="mt-5 space-y-4">
                {clinicPillars.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <div
                      key={pillar.title}
                      className="flex items-start gap-4 rounded-2xl border border-[#D59F9D]/30 bg-white p-4 transition-colors hover:border-[#A85558]/45"
                    >
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F4E1DF]/80 text-[#A85558]">
                        <Icon className="h-4 w-4" strokeWidth={1.75} />
                      </span>
                      <div>
                        <h3 className="font-serif text-xl font-medium text-[#2B2A28]">
                          {pillar.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-[#5E5A59] sm:text-sm">
                          {pillar.detail}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#D59F9D]/30 pt-4 text-xs">
                <span className="font-medium text-[#5E5A59]">
                  {clinicInfo.hours} · Yashada Windsong, Ravet
                </span>
                <Link
                  href="#contact-booking"
                  onClick={(e) => {
                    if (window.location.pathname === "/") {
                      e.preventDefault();
                      scrollTo("#contact-booking");
                    }
                  }}
                  className="inline-flex items-center gap-1.5 font-semibold text-[#A85558] hover:text-[#8F4447] transition-colors"
                >
                  Schedule a Consultation
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.8} />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Part 2: Soft-rose Doctor Profile Panel */}
        <Reveal delay={0.08} className="mt-14 lg:mt-20">
          <div className="overflow-hidden rounded-[28px] border border-[#D59F9D]/45 bg-[#F4E1DF]/70 p-6 sm:p-10 lg:p-12">
            <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-4 flex justify-center lg:justify-start">
                <div className="relative w-60 sm:w-68 overflow-hidden rounded-t-[999px] rounded-b-[24px] border-4 border-white bg-white shadow-[0_18px_40px_rgba(43,42,40,0.10)]">
                  <div className="relative aspect-[4/5] w-full">
                    <Image
                      src={clinicImages.doctorPortrait.src!}
                      alt={clinicImages.doctorPortrait.alt}
                      fill
                      sizes="(max-width: 768px) 260px, 280px"
                      className="object-cover object-top"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-8">
                <SectionEyebrow label="Meet the Doctor" />
                <h3 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold text-[#2B2A28]">
                  {doctorInfo.name}
                </h3>
                <p className="mt-1 text-sm font-semibold uppercase tracking-[0.14em] text-[#A85558]">
                  {doctorInfo.role} · 15+ Years Experience
                </p>

                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {doctorInfo.credentials.map((cred) => (
                    <li
                      key={cred}
                      className="flex items-start gap-3 rounded-2xl border border-[#D59F9D]/40 bg-white/85 px-4 py-3 text-sm font-medium text-[#2B2A28]"
                    >
                      <GraduationCap
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#A85558]"
                        strokeWidth={1.75}
                      />
                      <span>{cred}</span>
                    </li>
                  ))}
                </ul>

                <figure className="mt-6 rounded-2xl border border-[#D59F9D]/45 bg-white/75 p-5">
                  <Quote
                    className="h-5 w-5 text-[#A85558]/60 mb-2"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                  <blockquote className="font-serif text-xl sm:text-2xl italic leading-snug text-[#2B2A28]">
                    “{doctorInfo.philosophy}”
                  </blockquote>
                </figure>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Part 3: Auto-rotating Clinic & Equipment Gallery (no scrollbar) */}
        <Reveal delay={0.1} className="mt-14">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <SectionEyebrow label="Inside Doctor Skinn Clinic" />
              <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-[#2B2A28]">
                Clinic spaces &amp; clinical equipment
              </h3>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => slideGallery(-1)}
                aria-label="Previous clinic photo"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D59F9D]/70 bg-[#FBF4F2] text-[#2B2A28] transition-colors hover:border-[#A85558] hover:text-[#A85558]"
              >
                <ChevronLeft className="h-4 w-4" strokeWidth={1.75} />
              </button>
              <button
                type="button"
                onClick={() => slideGallery(1)}
                aria-label="Next clinic photo"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D59F9D]/70 bg-[#FBF4F2] text-[#2B2A28] transition-colors hover:border-[#A85558] hover:text-[#A85558]"
              >
                <ChevronRight className="h-4 w-4" strokeWidth={1.75} />
              </button>
            </div>
          </div>

          <div
            ref={galleryRef}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onTouchStart={() => setPaused(true)}
            onTouchEnd={() => setPaused(false)}
            onFocusCapture={() => setPaused(true)}
            onBlurCapture={() => setPaused(false)}
            className="no-scrollbar mt-6 -mx-4 px-4 flex gap-4 overflow-x-auto pb-2 sm:mx-0 sm:px-0"
          >
            {loopedGallery.map((photo, idx) => (
              <figure
                key={`${photo.id}-${idx}`}
                aria-hidden={idx >= clinicImages.clinicGallery.length}
                className="shrink-0 overflow-hidden rounded-[22px] border border-[#D59F9D]/40 bg-[#FBF4F2] p-2.5 shadow-2xs"
              >
                <div
                  className={`relative h-64 sm:h-72 overflow-hidden rounded-[16px] bg-white ${
                    photo.aspect === "landscape"
                      ? "aspect-[5/4]"
                      : "aspect-[3/4]"
                  }`}
                >
                  <Image
                    src={photo.src}
                    alt={photo.title}
                    fill
                    sizes="(max-width: 640px) 72vw, 340px"
                    className="object-cover"
                    loading="eager"
                  />
                </div>
                <figcaption className="mt-2.5 px-1.5 pb-0.5 max-w-[260px]">
                  <p className="font-serif text-base font-semibold text-[#2B2A28] leading-snug">
                    {photo.title}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#5E5A59] line-clamp-2">
                    {photo.subtitle}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
