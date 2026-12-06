"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { clinicImages } from "@/content/images";
import { useSmoothScroll } from "./Providers";

const INTRO_STORAGE_KEY = "dsc_intro_seen_v1";

export function IntroSplash() {
  const { reducedMotion } = useSmoothScroll();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (reducedMotion) return;
    try {
      const seen = sessionStorage.getItem(INTRO_STORAGE_KEY);
      if (seen) return;
      sessionStorage.setItem(INTRO_STORAGE_KEY, "1");
    } catch {
      return;
    }

    const showTimer = window.setTimeout(() => {
      setVisible(true);
    }, 0);
    const hideTimer = window.setTimeout(() => {
      setVisible(false);
    }, 480);

    return () => {
      window.clearTimeout(showTimer);
      window.clearTimeout(hideTimer);
    };
  }, [reducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-[#FBF4F2] px-6"
          aria-label="Opening Doctor Skinn Clinic"
        >
          <div className="relative flex items-center justify-center w-36 h-36 sm:w-40 sm:h-40">
            <svg
              viewBox="0 0 160 160"
              className="absolute inset-0 w-full h-full -rotate-90"
              aria-hidden="true"
            >
              <circle
                cx="80"
                cy="80"
                r="74"
                fill="none"
                stroke="#F4E1DF"
                strokeWidth="2"
              />
              <motion.circle
                cx="80"
                cy="80"
                r="74"
                fill="none"
                stroke="#A85558"
                strokeWidth="2.5"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
              />
            </svg>
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden border border-[#D59F9D]/60 bg-white shadow-sm"
            >
              <Image
                src={clinicImages.brandLogo.src!}
                alt={clinicImages.brandLogo.alt}
                width={128}
                height={128}
                className="w-full h-full object-cover"
                preload
              />
            </motion.div>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.25 }}
            className="mt-5 font-serif text-lg tracking-wide text-[#2B2A28]"
          >
            Doctor Skinn Clinic
          </motion.p>

          <button
            type="button"
            onClick={() => setVisible(false)}
            className="mt-6 rounded-full border border-[#D59F9D]/70 bg-white/80 px-4 py-1.5 text-xs font-medium tracking-wider uppercase text-[#5E5A59] hover:text-[#2B2A28] transition-colors"
          >
            Skip
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
