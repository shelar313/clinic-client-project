"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Camera, MoveHorizontal } from "lucide-react";
import {
  resultCases,
  resultFilterCategories,
  resultsDisclaimer,
  type ResultCase,
  type ResultFilterCategory,
} from "@/content/results";
import { Reveal, SectionEyebrow } from "../EditorialPrimitives";

function BeforeAfterCard({ item }: { item: ResultCase }) {
  const [position, setPosition] = useState(50);
  const frameRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const updateFromClientX = (clientX: number) => {
    if (!frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(8, Math.min(92, Math.round(raw)));
    setPosition(clamped);
  };

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-[24px] border border-[#D59F9D]/45 bg-white shadow-[0_12px_34px_rgba(43,42,40,0.05)]">
      {/* 1:1 interactive comparison frame — matches both 4:3 and 3:4 clinical photos cleanly */}
      <div
        ref={frameRef}
        onPointerDown={(e) => {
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
        className="relative aspect-square w-full select-none touch-pan-y overflow-hidden bg-[#F4E1DF] cursor-ew-resize"
      >
        {/* AFTER layer (full) */}
        <div className="absolute inset-0">
          {item.afterImage ? (
            <Image
              src={item.afterImage}
              alt={item.afterAlt}
              fill
              sizes="(max-width: 768px) 84vw, (max-width: 1024px) 46vw, 32vw"
              className="object-cover"
              loading="lazy"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#FBF4F2] to-[#F4E1DF] px-6 text-center">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#D59F9D] bg-white/90 text-[#A85558]">
                <Camera className="h-5 w-5" strokeWidth={1.6} />
              </span>
              <p className="mt-3 font-serif text-xl text-[#2B2A28]">
                Photo coming soon
              </p>
              <p className="mt-1 text-xs text-[#5E5A59]">
                After — Consented patient image
              </p>
            </div>
          )}
        </div>

        {/* BEFORE layer (clipped by position%) */}
        <div
          className="absolute inset-0"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          {item.beforeImage ? (
            <Image
              src={item.beforeImage}
              alt={item.beforeAlt}
              fill
              sizes="(max-width: 768px) 84vw, (max-width: 1024px) 46vw, 32vw"
              className="object-cover"
              loading="lazy"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#E6BFBD]/60 to-[#D59F9D]/40 px-6 text-center">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#A85558]/40 bg-white/85 text-[#2B2A28]">
                <Camera className="h-5 w-5" strokeWidth={1.6} />
              </span>
              <p className="mt-3 font-serif text-xl text-[#2B2A28]">
                Photo coming soon
              </p>
              <p className="mt-1 text-xs text-[#5E5A59]">
                Before — Consented patient image
              </p>
            </div>
          )}
        </div>

        {/* Labels */}
        <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-[#2B2A28]/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur-xs">
          Before
        </span>
        <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-[#A85558]/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur-xs">
          After
        </span>

        {/* Draggable divider line + circular handle */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 w-[2px] bg-white shadow-[0_0_10px_rgba(43,42,40,0.4)]"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-[#D59F9D] bg-white text-[#2B2A28] shadow-md">
            <MoveHorizontal className="h-4 w-4 text-[#A85558]" strokeWidth={1.8} />
          </div>
        </div>

        {/* Accessible keyboard slider */}
        <input
          type="range"
          min={8}
          max={92}
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          aria-label={`Before and after comparison slider for ${item.title}`}
          className="sr-only"
        />
      </div>

      {/* Card footer */}
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <span className="inline-block rounded-full border border-[#D59F9D]/55 bg-[#FBF4F2] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#A85558]">
            {item.category}
          </span>
          <h3 className="mt-3 font-serif text-xl font-medium text-[#2B2A28]">
            {item.title}
          </h3>
          <p className="mt-1 text-xs font-medium text-[#5E5A59]">
            {item.sessionLabel}
          </p>
        </div>
        <p className="mt-3 border-t border-[#D59F9D]/25 pt-3 text-xs leading-relaxed text-[#5E5A59]">
          {item.note}
        </p>
      </div>
    </article>
  );
}

export function ResultsSection() {
  const [activeFilter, setActiveFilter] = useState<ResultFilterCategory>("All");

  const filtered =
    activeFilter === "All"
      ? resultCases
      : resultCases.filter((c) => c.category === activeFilter);

  return (
    <section id="results" className="bg-[#FBF4F2] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <SectionEyebrow label="Clinical Progress" />
              <h2 className="mt-4 font-serif text-3xl leading-[1.12] font-normal text-[#2B2A28] sm:text-4xl lg:text-[2.85rem]">
                Before & after{" "}
                <em className="italic text-[#A85558]">patient journeys.</em>
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[#5E5A59]">
              Drag the circular handle to compare stages.
            </p>
          </div>
        </Reveal>

        {/* Pill filter tabs */}
        <div
          role="tablist"
          aria-label="Filter results by concern"
          className="mt-8 flex items-center gap-2 overflow-x-auto pb-2"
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
                className={`inline-flex h-11 shrink-0 items-center rounded-full px-5 text-xs font-semibold uppercase tracking-[0.12em] transition-all ${
                  active
                    ? "bg-[#A85558] text-white shadow-sm"
                    : "border border-[#D59F9D]/55 bg-white text-[#2B2A28] hover:border-[#A85558] hover:text-[#A85558]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Mobile: swipeable snap gallery (next card partly visible). Tablet: 2 col, Desktop: 4 col */}
        <div className="mt-8 -mx-4 px-4 flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 md:mx-0 md:px-0 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible md:pb-0 lg:grid-cols-4">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="w-[82vw] max-w-[340px] shrink-0 snap-start md:w-auto md:max-w-none md:shrink"
            >
              <BeforeAfterCard item={item} />
            </div>
          ))}
        </div>

        <p className="mt-6 text-xs text-[#5E5A59]">{resultsDisclaimer}</p>
      </div>
    </section>
  );
}
