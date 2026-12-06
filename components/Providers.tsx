"use client";

import React, { createContext, useContext, useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import { MotionConfig } from "framer-motion";

interface LenisContextValue {
  scrollTo: (target: string | number) => void;
  setLocked: (locked: boolean) => void;
  reducedMotion: boolean;
}

const LenisContext = createContext<LenisContextValue>({
  scrollTo: () => {},
  setLocked: () => {},
  reducedMotion: false,
});

export function useSmoothScroll() {
  return useContext(LenisContext);
}

export function Providers({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReducedMotion(media.matches);
    updatePreference();
    media.addEventListener("change", updatePreference);
    return () => media.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      lenisRef.current?.destroy();
      lenisRef.current = null;
      return;
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.2,
    });

    lenisRef.current = lenis;
    let rafId = 0;

    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  const scrollTo = (target: string | number) => {
    if (typeof target === "string" && target.startsWith("#")) {
      const el = document.querySelector(target);
      if (el) {
        if (lenisRef.current && !reducedMotion) {
          lenisRef.current.scrollTo(el as HTMLElement, { offset: -76 });
        } else {
          el.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
        }
        return;
      }
    }

    if (lenisRef.current && !reducedMotion) {
      lenisRef.current.scrollTo(target, { offset: -76 });
    } else if (typeof target === "number") {
      window.scrollTo({ top: target, behavior: reducedMotion ? "auto" : "smooth" });
    }
  };

  const setLocked = (locked: boolean) => {
    if (locked) {
      lenisRef.current?.stop();
    } else {
      lenisRef.current?.start();
    }
  };

  return (
    <LenisContext.Provider value={{ scrollTo, setLocked, reducedMotion }}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LenisContext.Provider>
  );
}
