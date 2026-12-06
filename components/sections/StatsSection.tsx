"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { clinicStats, type ClinicStat } from "@/content/clinic";
import { useSmoothScroll } from "../Providers";

function AnimatedNumber({ stat }: { stat: ClinicStat }) {
  const { reducedMotion } = useSmoothScroll();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [displayValue, setDisplayValue] = useState(
    stat.value.toFixed(stat.decimals)
  );

  useEffect(() => {
    if (!inView || reducedMotion) return;

    const duration = 900;
    const start = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = stat.value * eased;
      setDisplayValue(current.toFixed(stat.decimals));
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        setDisplayValue(stat.value.toFixed(stat.decimals));
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, reducedMotion, stat.decimals, stat.value]);

  return (
    <span ref={ref}>
      {displayValue}
      {stat.suffix}
    </span>
  );
}

export function StatsSection() {
  const verifiedStats = clinicStats.filter((stat) => stat.verified);

  return (
    <section
      aria-label="Clinic verified figures"
      className="border-y border-[#D59F9D]/35 bg-[#FBF4F2] py-10 sm:py-12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5 lg:gap-0 lg:divide-x lg:divide-[#D59F9D]/40">
          {verifiedStats.map((stat) => (
            <div
              key={stat.id}
              className="flex flex-col items-start lg:px-6 first:lg:pl-0 last:lg:pr-0"
            >
              <p className="font-serif text-4xl font-normal tracking-tight text-[#A85558] sm:text-5xl">
                <AnimatedNumber stat={stat} />
              </p>
              <p className="mt-1.5 text-sm font-semibold text-[#2B2A28]">
                {stat.label}
              </p>
              <p className="mt-0.5 text-xs text-[#5E5A59]">{stat.sublabel}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
