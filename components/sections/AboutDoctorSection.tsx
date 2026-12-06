"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Camera, ChevronLeft, ChevronRight, GraduationCap, Quote } from "lucide-react";
import { doctorInfo } from "@/content/clinic";
import { clinicImages } from "@/content/images";
import { Reveal, SectionEyebrow } from "../EditorialPrimitives";
import { useSmoothScroll } from "../Providers";

export function AboutDoctorSection() {
  const interior = clinicImages.clinicInterior;
  const { reducedMotion } = useSmoothScroll();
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
        {/* Part 1: Clinic intro (text before image on mobile) */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-6">
            <SectionEyebrow label="About the Clinic" />
            <h2 className="mt-4 font-serif text-3xl leading-[1.12] font-normal text-[#2B2A28] sm:text-4xl lg:text-[2.75rem]">
              {doctorInfo.introHeading}
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-[#5E5A59]">
              {doctorInfo.introParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-[#D59F9D]/60 bg-[#FBF4F2] px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#2B2A28]">
              <span className="h-2 w-2 rounded-full bg-[#A85558]" />
              15+ Years Experience · Holistic & Clinical Care
            </div>
          </Reveal>

          {/* Adjusted portrait 3:4 frame for treatment-room.jpg (768x1024) */}
          <Reveal delay={0.1} className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="w-full max-w-[420px] overflow-hidden rounded-[26px] border border-[#D59F9D]/45 bg-[#FBF4F2] p-3 shadow-[0_18px_46px_rgba(43,42,40,0.06)]">
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[20px] bg-[#F4E1DF]">
                {interior.src ? (
                  <Image
                    src={interior.src}
                    alt={interior.alt}
                    fill
                    sizes="(max-width: 1024px) 92vw, 420px"
                    className="object-cover"
                    loading="lazy"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center px-6 text-center">
                    <Camera className="h-6 w-6 text-[#A85558]" strokeWidth={1.6} />
                    <p className="mt-3 font-serif text-xl text-[#2B2A28]">
                      {interior.placeholderTitle}
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-3 flex items-center justify-between px-2 pb-1 text-xs text-[#5E5A59]">
                <span>Treatment Suite · Yashada Windsong, Ravet</span>
                <span className="font-medium text-[#A85558]">PCMC, Pune</span>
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
                <h3 className="mt-3 font-serif text-3xl sm:text-4xl font-normal text-[#2B2A28]">
                  {doctorInfo.name}
                </h3>
                <p className="mt-1 text-sm font-semibold uppercase tracking-[0.14em] text-[#A85558]">
                  {doctorInfo.role} · 15+ Years Experience
                </p>

                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {doctorInfo.credentials.map((cred) => (
                    <li
                      key={cred}
                      className="flex items-start gap-3 rounded-2xl border border-[#D59F9D]/40 bg-white/85 px-4 py-3 text-sm text-[#2B2A28]"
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
              <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-normal text-[#2B2A28]">
                Clinic spaces & clinical equipment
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
