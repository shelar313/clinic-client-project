"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  ChevronLeft,
  ChevronRight,
  MoveHorizontal,
  Sparkles,
} from "lucide-react";
import {
  resultCases,
  resultFilterCategories,
  resultsDisclaimer,
  type ResultCase,
  type ResultFilterCategory,
} from "@/content/results";
import { buildTreatmentWhatsAppUrl } from "@/lib/whatsapp";
import { Reveal } from "../EditorialPrimitives";
import { useSmoothScroll } from "../Providers";

function BeforeAfterCard({
  item,
  index,
}: {
  item: ResultCase;
  index: number;
}) {
  const { reducedMotion } = useSmoothScroll();
  const [position, setPosition] = useState(50);
  const [manualOverride, setManualOverride] = useState(false);
  const [hovered, setHovered] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  // Gentle automated Before <-> After sweep until user hovers or drags
  useEffect(() => {
    if (reducedMotion || manualOverride || hovered) return;
    let rafId = 0;
    const start = performance.now();
    const phaseOffset = index * 0.9;

    const tick = (now: number) => {
      const t = (now - start) / 1000 + phaseOffset;
      const pct = 50 + Math.sin(t * 1.15) * 24;
      setPosition(Math.round(pct));
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [hovered, index, manualOverride, reducedMotion]);

  const updateFromClientX = (clientX: number) => {
    if (!frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(8, Math.min(92, Math.round(raw)));
    setPosition(clamped);
  };

  return (
    <article
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="flex h-full flex-col overflow-hidden rounded-[22px] border border-[#D59F9D]/45 bg-white shadow-[0_12px_34px_rgba(43,42,40,0.05)]"
    >
      {/* Clean landscape-friendly 16:10 comparison frame like reference */}
      <div className="p-3 pb-0">
        <div
          ref={frameRef}
          onPointerDown={(e) => {
            setManualOverride(true);
            draggingRef.current = true;
            e.currentTarget.setPointerCapture(e.pointerId);
            updateFromClientX(e.clientX);
          }}
          onPointerMove={(e) => {
            if (!draggingRef.current) return;
            updateFromClientX(e.clientX);
          }}
          onPointerUp={() => {
            draggingRef.current = false;
          }}
          onPointerCancel={() => {
            draggingRef.current = false;
          }}
          className="relative aspect-[16/10] w-full select-none touch-pan-y overflow-hidden rounded-[16px] bg-[#F4E1DF] cursor-ew-resize"
        >
          {/* AFTER layer */}
          <div className="absolute inset-0">
            <Image
              src={item.afterImage}
              alt={item.afterAlt}
              fill
              sizes="(max-width: 768px) 84vw, 48vw"
              className="object-cover"
              loading="lazy"
            />
          </div>

          {/* BEFORE layer */}
          <div
            className="absolute inset-0"
            style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
          >
            <Image
              src={item.beforeImage}
              alt={item.beforeAlt}
              fill
              sizes="(max-width: 768px) 84vw, 48vw"
              className="object-cover"
              loading="lazy"
            />
          </div>

          <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-[#2B2A28]/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur-xs">
            Before
          </span>
          <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-[#A85558]/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur-xs">
            After
          </span>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 w-[2px] bg-white shadow-[0_0_10px_rgba(43,42,40,0.4)]"
            style={{ left: `${position}%` }}
          >
            <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full border border-[#D59F9D] bg-white text-[#2B2A28] shadow-md">
              <MoveHorizontal className="h-4 w-4 text-[#A85558]" strokeWidth={1.8} />
            </div>
          </div>

          <input
            type="range"
            min={8}
            max={92}
            value={position}
            onChange={(e) => {
              setManualOverride(true);
              setPosition(Number(e.target.value));
            }}
            aria-label={`Before and after comparison slider for ${item.title}`}
            className="sr-only"
          />
        </div>
      </div>

      {/* Card body matching reference Before & After Studies layout */}
      <div className="flex flex-1 flex-col justify-between bg-[#FFF9F7] m-3 rounded-[16px] p-5 border border-[#D59F9D]/25">
        <div>
          <div className="flex items-center justify-between gap-2 text-[10px] font-semibold uppercase tracking-[0.16em]">
            <span className="text-[#A85558]">{item.category}</span>
            <span className="text-[#5E5A59]">{item.sessionLabel}</span>
          </div>

          <h3 className="mt-2.5 font-serif text-2xl font-semibold text-[#2B2A28]">
            {item.title}
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-[#5E5A59]">
            {item.note}
          </p>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#D59F9D]/30 pt-4">
          <Link
            href="/treatments"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2B2A28] hover:text-[#A85558] transition-colors"
          >
            Explore Treatment
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.8} />
          </Link>

          <a
            href={buildTreatmentWhatsAppUrl(item.title)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#2B2A28] px-3.5 text-xs font-semibold text-white transition-colors hover:bg-[#A85558]"
          >
            <Calendar className="h-3.5 w-3.5" strokeWidth={1.75} />
            Book Consultation
          </a>
        </div>
      </div>
    </article>
  );
}

export function ResultsSection() {
  const { reducedMotion } = useSmoothScroll();
  const [activeFilter, setActiveFilter] = useState<ResultFilterCategory>("All");
  const [carouselPaused, setCarouselPaused] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);

  const filtered =
    activeFilter === "All"
      ? resultCases
      : resultCases.filter((c) => c.category === activeFilter);

  useEffect(() => {
    if (reducedMotion || carouselPaused) return;
    const el = trackRef.current;
    if (!el) return;

    const timer = window.setInterval(() => {
      if (!el || el.scrollWidth <= el.clientWidth + 8) return;
      const step = Math.min(340, el.clientWidth * 0.84);
      const nearEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 20;
      el.scrollTo({
        left: nearEnd ? 0 : el.scrollLeft + step,
        behavior: "smooth",
      });
    }, 3400);

    return () => window.clearInterval(timer);
  }, [activeFilter, carouselPaused, reducedMotion]);

  const slideResults = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.min(340, el.clientWidth * 0.84);
    el.scrollBy({
      left: direction * step,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <section id="results" className="bg-[#FBF4F2] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A85558]">
                <Sparkles className="h-3.5 w-3.5" strokeWidth={1.75} />
                Clinical Documentation
              </p>
              <h2 className="mt-3 font-serif text-3xl leading-[1.12] font-semibold text-[#2B2A28] sm:text-4xl lg:text-[2.95rem]">
                Before &amp; After Studies
              </h2>
              <p className="mt-2 text-sm text-[#5E5A59]">
                Authentic patient case progress documented at Doctor Skinn
                Clinic under Dr. Namrata Yashwant Bhosale.
              </p>
            </div>

            <Link
              href="/results"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2B2A28] underline decoration-[#D59F9D] underline-offset-4 hover:text-[#A85558] shrink-0"
            >
              View All Case Studies
              <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
            </Link>
          </div>
        </Reveal>

        {/* Pill filter tabs + mobile arrows */}
        <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
          <div
            role="tablist"
            aria-label="Filter results by concern"
            className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1"
          >
            {resultFilterCategories.map((category) => {
              const active = activeFilter === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(category)}
                  className={`inline-flex h-10 shrink-0 items-center rounded-full px-5 text-xs font-semibold uppercase tracking-[0.12em] transition-all ${
                    active
                      ? "bg-[#2B2A28] text-white shadow-sm"
                      : "border border-[#D59F9D]/55 bg-white text-[#2B2A28] hover:border-[#A85558] hover:text-[#A85558]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={() => slideResults(-1)}
              aria-label="Previous result card"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D59F9D]/70 bg-white text-[#2B2A28]"
            >
              <ChevronLeft className="h-4 w-4" strokeWidth={1.75} />
            </button>
            <button
              type="button"
              onClick={() => slideResults(1)}
              aria-label="Next result card"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D59F9D]/70 bg-white text-[#2B2A28]"
            >
              <ChevronRight className="h-4 w-4" strokeWidth={1.75} />
            </button>
          </div>
        </div>

        {/* 2-column grid on desktop matching reference Before & After Studies */}
        <div
          ref={trackRef}
          onMouseEnter={() => setCarouselPaused(true)}
          onMouseLeave={() => setCarouselPaused(false)}
          onTouchStart={() => setCarouselPaused(true)}
          onTouchEnd={() => setCarouselPaused(false)}
          className="no-scrollbar mt-7 -mx-4 px-4 flex gap-4 overflow-x-auto snap-x snap-mandatory pb-2 md:mx-0 md:px-0 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:pb-0"
        >
          {filtered.map((item, idx) => (
            <div
              key={item.id}
              className="w-[84vw] max-w-[360px] shrink-0 snap-start md:w-auto md:max-w-none md:shrink"
            >
              <BeforeAfterCard item={item} index={idx} />
            </div>
          ))}
        </div>

        <p className="mt-6 text-xs text-[#5E5A59]">{resultsDisclaimer}</p>
      </div>
    </section>
  );
}
