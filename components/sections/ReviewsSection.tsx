"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Star } from "lucide-react";
import { clinicInfo } from "@/content/clinic";
import {
  googleReviews,
  reviewsSummary,
  type AvatarTone,
} from "@/content/reviews";
import { Reveal, SectionEyebrow } from "../EditorialPrimitives";
import { useSmoothScroll } from "../Providers";

const avatarToneMap: Record<AvatarTone, string> = {
  rust: "bg-[#B85D43] text-white",
  brown: "bg-[#7C5841] text-white",
  slate: "bg-[#536878] text-white",
  teal: "bg-[#2F7673] text-white",
  plum: "bg-[#7B4B6A] text-white",
  olive: "bg-[#5D6E48] text-white",
  terracotta: "bg-[#C06C54] text-white",
  "navy-slate": "bg-[#4A5B6B] text-white",
};

function GoogleGMark() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4 shrink-0"
      aria-label="Google"
      role="img"
    >
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
      />
    </svg>
  );
}

export function ReviewsSection() {
  const { reducedMotion } = useSmoothScroll();
  const trackRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  // Seamless continuous auto-rotation, pausing on hover/touch or reduced motion
  useEffect(() => {
    if (reducedMotion || paused) return;
    const el = trackRef.current;
    if (!el) return;

    let floatPos = el.scrollLeft;
    let rafId = 0;

    const tick = () => {
      if (!el) return;
      const half = el.scrollWidth / 2;
      if (half > 0) {
        floatPos += 0.55;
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

  const slideBy = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.min(380, el.clientWidth * 0.85);
    el.scrollBy({
      left: direction * step,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  };

  const loopedReviews = [...googleReviews, ...googleReviews];

  return (
    <section id="reviews" className="bg-[#F4E1DF]/55 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <SectionEyebrow label="Patient Words" />
              <h2 className="mt-4 font-serif text-3xl leading-[1.12] font-semibold text-[#2B2A28] sm:text-4xl lg:text-[2.85rem]">
                Trusted by families across{" "}
                <em className="italic text-[#A85558]">Ravet & PCMC.</em>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#5E5A59] sm:text-base">
                Google patient reviews from Ravet & PCMC.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#D59F9D]/60 bg-white px-4 py-2 shadow-2xs">
                <GoogleGMark />
                <span className="font-serif text-xl font-semibold text-[#2B2A28]">
                  {reviewsSummary.rating.toFixed(1)}
                </span>
                <div className="flex items-center gap-0.5 text-[#FBBC04]" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
                <span className="text-xs font-medium text-[#5E5A59]">
                  {reviewsSummary.sourceLabel}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => slideBy(-1)}
                  aria-label="Previous reviews"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#D59F9D]/70 bg-white text-[#2B2A28] transition-colors hover:border-[#A85558] hover:text-[#A85558]"
                >
                  <ChevronLeft className="h-5 w-5" strokeWidth={1.75} />
                </button>
                <button
                  type="button"
                  onClick={() => slideBy(1)}
                  aria-label="Next reviews"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#D59F9D]/70 bg-white text-[#2B2A28] transition-colors hover:border-[#A85558] hover:text-[#A85558]"
                >
                  <ChevronRight className="h-5 w-5" strokeWidth={1.75} />
                </button>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Continuous auto-rotating carousel without scrollbar */}
        <div
          ref={trackRef}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={() => setPaused(true)}
          onTouchEnd={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
          className="no-scrollbar mt-9 flex gap-4 overflow-x-auto pb-2"
        >
          {loopedReviews.map((review, idx) => (
            <article
              key={`${review.id}-${idx}`}
              aria-hidden={idx >= googleReviews.length}
              className="flex w-[85vw] max-w-[340px] shrink-0 flex-col justify-between rounded-[22px] border border-[#D59F9D]/35 bg-white p-6 shadow-[0_10px_28px_rgba(43,42,40,0.04)] sm:w-[46vw] md:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.75rem)] lg:max-w-none"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      aria-hidden="true"
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${
                        avatarToneMap[review.avatarTone]
                      }`}
                    >
                      {review.initial}
                    </div>
                    <p className="truncate text-sm font-semibold text-[#2B2A28]">
                      {review.author}
                    </p>
                  </div>
                  <GoogleGMark />
                </div>

                <div
                  className="mt-3.5 flex items-center gap-0.5 text-[#FBBC04]"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {Array.from({ length: review.rating }).map((_, starIdx) => (
                    <Star key={starIdx} className="h-4 w-4 fill-current" />
                  ))}
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[#2B2A28]/90">
                  {review.text}
                </p>
              </div>

              {review.clinicReply && (
                <div className="mt-4 border-t border-[#D59F9D]/25 pt-3 text-xs text-[#5E5A59]">
                  <span className="font-semibold text-[#A85558]">
                    Reply from the clinic:{" "}
                  </span>
                  {review.clinicReply}
                </div>
              )}
            </article>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <a
            href={clinicInfo.googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center gap-2 rounded-full border border-[#2B2A28]/25 bg-white px-6 text-sm font-semibold text-[#2B2A28] transition-colors hover:border-[#A85558] hover:text-[#A85558]"
          >
            Read all reviews on Google
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
          </a>

          {!reviewsSummary.hasRealReviewsFile && (
            <p className="text-xs text-[#5E5A59]">
              Placeholder cards shown — ready to populate from{" "}
              <code className="rounded bg-white/80 px-1.5 py-0.5 text-[11px]">
                reviews.txt
              </code>
              .
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
