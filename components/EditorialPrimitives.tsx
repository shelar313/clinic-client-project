"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { marqueeTreatmentNames } from "@/content/treatments";

export function Reveal({
  children,
  className = "",
  delay = 0,
  y = 18,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.52, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SectionEyebrow({
  label,
  dark = false,
}: {
  label: string;
  dark?: boolean;
}) {
  return (
    <div className="inline-flex items-center gap-3">
      <span
        aria-hidden="true"
        className={`h-[1px] w-7 ${dark ? "bg-[#D59F9D]" : "bg-[#A85558]/65"}`}
      />
      <span
        className={`text-[11px] font-semibold uppercase tracking-[0.22em] ${
          dark ? "text-[#D59F9D]" : "text-[#A85558]"
        }`}
      >
        {label}
      </span>
    </div>
  );
}

/**
 * Decorative circular rotating text seal for the Hero portrait.
 * Does not replace the real logo.
 */
export function RotatingSealBadge({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <svg
        viewBox="0 0 140 140"
        className="animate-slow-spin h-28 w-28 sm:h-32 sm:w-32 text-[#2B2A28]"
      >
        <defs>
          <path
            id="dsc-circle-text-path"
            d="M 70, 70 m -50, 0 a 50,50 0 1,1 100,0 a 50,50 0 1,1 -100,0"
          />
        </defs>
        <circle
          cx="70"
          cy="70"
          r="64"
          fill="#FBF4F2"
          fillOpacity="0.88"
          stroke="#D59F9D"
          strokeWidth="1"
        />
        <circle
          cx="70"
          cy="70"
          r="35"
          fill="none"
          stroke="#D59F9D"
          strokeWidth="1"
          strokeDasharray="2 3"
        />
        <text
          fill="#2B2A28"
          fontSize="8.6"
          fontWeight="600"
          letterSpacing="2.35"
        >
          <textPath href="#dsc-circle-text-path" startOffset="0%">
            DOCTOR SKINN CLINIC • SKINCARE SOLUTIONS •
          </textPath>
        </text>
      </svg>
    </div>
  );
}

/**
 * Subtle magnetic button wrapper on desktop (pointer: fine), crisp tap scale on mobile.
 */
export function MagneticAction({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) * 0.14;
    const y = (e.clientY - (rect.top + rect.height / 2)) * 0.14;
    setOffset({ x, y });
  };

  const reset = () => setOffset({ x: 0, y: 0 });

  return (
    <motion.div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={reset}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: "spring", stiffness: 260, damping: 20, mass: 0.4 }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}

export function TreatmentMarquee() {
  const repeated = [...marqueeTreatmentNames, ...marqueeTreatmentNames];

  return (
    <div
      aria-hidden="true"
      className="marquee-wrap relative overflow-hidden border-y border-[#D59F9D]/40 bg-[#F4E1DF]/55 py-3.5"
    >
      <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap">
        {repeated.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-8">
            <span className="font-serif text-lg sm:text-xl italic text-[#2B2A28]/85">
              {item}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#A85558]/60" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function PageIntro({
  eyebrow,
  title,
  accentWord,
  description,
}: {
  eyebrow: string;
  title: string;
  accentWord?: string;
  description: string;
}) {
  return (
    <section className="border-b border-[#D59F9D]/30 bg-gradient-to-b from-[#F4E1DF]/65 to-[#FBF4F2] py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#5E5A59] mb-4">
          <Link href="/" className="hover:text-[#A85558] transition-colors">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#2B2A28] font-medium">{eyebrow}</span>
        </div>

        <SectionEyebrow label={eyebrow} />
        <h1 className="mt-4 max-w-3xl font-serif text-4xl leading-[1.08] font-normal tracking-tight text-[#2B2A28] sm:text-5xl lg:text-[3.5rem]">
          {title}{" "}
          {accentWord && (
            <em className="italic font-normal text-[#A85558]">{accentWord}</em>
          )}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#5E5A59] sm:text-lg">
          {description}
        </p>
      </div>
    </section>
  );
}
