"use client";

import { useEffect, useState } from "react";
import { ArrowUp, MessageCircle, Sparkles } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { getDefaultWhatsAppUrl } from "@/lib/whatsapp";
import { useSmoothScroll } from "./Providers";
import { SkinnAssist } from "./SkinnAssist";

export function FloatingControls() {
  const { scrollTo } = useSmoothScroll();
  const [showTop, setShowTop] = useState(false);
  const [assistOpen, setAssistOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <SkinnAssist open={assistOpen} onClose={() => setAssistOpen(false)} />

      {/* Bottom-right floating stack: safe-area aware, 48px targets, no phone/instagram/bottom call bar */}
      <div className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-[60] flex flex-col items-end gap-2.5 sm:bottom-6 sm:right-6">
        <AnimatePresence>
          {showTop && (
            <motion.button
              type="button"
              onClick={() => scrollTo(0)}
              initial={{ opacity: 0, y: 10, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.9 }}
              transition={{ duration: 0.2 }}
              aria-label="Back to top"
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#D59F9D]/70 bg-white/95 text-[#2B2A28] shadow-[0_8px_24px_rgba(43,42,40,0.14)] backdrop-blur-sm transition-transform hover:-translate-y-0.5 active:scale-95"
            >
              <ArrowUp className="h-5 w-5" strokeWidth={1.75} />
            </motion.button>
          )}
        </AnimatePresence>

        {/* Ask Skinn AI Assistant trigger */}
        <button
          type="button"
          onClick={() => setAssistOpen((prev) => !prev)}
          aria-expanded={assistOpen}
          aria-label="Open Skinn Assist clinic assistant"
          className="inline-flex h-12 items-center gap-2 rounded-full border border-[#D59F9D]/45 bg-[#2B2A28] px-4 text-sm font-medium text-[#FBF4F2] shadow-[0_10px_28px_rgba(43,42,40,0.24)] transition-transform hover:-translate-y-0.5 active:scale-95"
        >
          <Sparkles className="h-4 w-4 text-[#D59F9D]" strokeWidth={1.75} />
          <span>Ask Skinn</span>
        </button>

        {/* WhatsApp button with gentle pulse */}
        <div className="relative flex items-center justify-center">
          <span
            aria-hidden="true"
            className="animate-whatsapp-pulse pointer-events-none absolute inset-0 rounded-full bg-[#25D366]"
          />
          <a
            href={getDefaultWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp with Doctor Skinn Clinic"
            className="relative inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-[#111B21] shadow-[0_10px_26px_rgba(37,211,102,0.35)] transition-transform hover:scale-105 active:scale-95"
          >
            <MessageCircle className="h-6 w-6" strokeWidth={2} />
          </a>
        </div>
      </div>
    </>
  );
}
