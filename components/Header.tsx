"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, Calendar, MessageCircle, Phone } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { clinicInfo } from "@/content/clinic";
import { clinicImages } from "@/content/images";
import { getDefaultWhatsAppUrl } from "@/lib/whatsapp";
import { useSmoothScroll } from "./Providers";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Treatments", href: "/treatments" },
  { label: "Results", href: "/results" },
  { label: "Why Us", href: "/why-choose-us" },
  { label: "Reviews", href: "/reviews" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export function Header() {
  const pathname = usePathname();
  const { scrollTo, setLocked } = useSmoothScroll();
  const [scrolled, setScrolled] = useState(false);
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const menuOpen = openForPath === pathname;
  const setMenuOpen = (open: boolean) => setOpenForPath(open ? pathname : null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
      setLocked(true);
    } else {
      document.body.style.overflow = "";
      setLocked(false);
    }
    return () => {
      document.body.style.overflow = "";
      setLocked(false);
    };
  }, [menuOpen, setLocked]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenForPath(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const handleBookClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    setMenuOpen(false);
    if (pathname === "/") {
      e.preventDefault();
      scrollTo("#contact-booking");
    }
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-[0_8px_28px_rgba(43,42,40,0.07)] border-b border-[#D59F9D]/25"
            : "bg-white/90 backdrop-blur-sm border-b border-[#D59F9D]/20"
        }`}
      >
        {/* Top thin clinic info bar (matching reference desktop top bar) */}
        <div className="hidden md:block border-b border-[#D59F9D]/20 bg-[#FBF4F2]/90">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-1.5 text-[11px] font-medium tracking-wide text-[#5E5A59] lg:px-8">
            <div className="flex items-center gap-3">
              <span className="font-semibold uppercase tracking-[0.14em] text-[#2B2A28]">
                {clinicInfo.name}
              </span>
              <span aria-hidden="true" className="text-[#D59F9D]">
                ·
              </span>
              <span>Ravet, Pune</span>
              <span aria-hidden="true" className="text-[#D59F9D]">
                ·
              </span>
              <span>Clinic: {clinicInfo.hours}</span>
            </div>
            <div className="flex items-center gap-4">
              <a
                href={clinicInfo.phoneHref}
                className="inline-flex items-center gap-1.5 hover:text-[#A85558] transition-colors"
              >
                <Phone className="h-3 w-3 text-[#A85558]" strokeWidth={1.8} />
                {clinicInfo.phone}
              </a>
              <span aria-hidden="true" className="text-[#D59F9D]">
                |
              </span>
              <a
                href={getDefaultWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#A85558] transition-colors"
              >
                <MessageCircle className="h-3 w-3 text-[#25D366]" strokeWidth={2} />
                WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="group flex items-center gap-3 min-w-0"
            aria-label="Doctor Skinn Clinic home"
          >
            <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border border-[#D59F9D] bg-white shadow-sm transition-transform duration-300 group-hover:scale-[1.03]">
              <Image
                src={clinicImages.brandLogo.src!}
                alt={clinicImages.brandLogo.alt}
                width={44}
                height={44}
                className="h-full w-full object-cover"
                preload
              />
            </div>
            <div className="min-w-0">
              <span className="block truncate font-serif text-lg sm:text-xl font-semibold tracking-tight text-[#2B2A28]">
                {clinicInfo.name}
              </span>
              <span className="block truncate text-[10px] font-medium uppercase tracking-[0.2em] text-[#5E5A59]">
                {clinicInfo.tagline}
              </span>
            </div>
          </Link>

          <nav
            className="hidden lg:flex items-center gap-5"
            aria-label="Primary navigation"
          >
            {navLinks.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative text-sm font-medium transition-colors py-1 ${
                    active
                      ? "text-[#A85558]"
                      : "text-[#2B2A28]/85 hover:text-[#A85558]"
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#A85558] rounded-full" />
                  )}
                </Link>
              );
            })}

            <Link
              href={pathname === "/" ? "#contact-booking" : "/contact#contact-booking"}
              onClick={handleBookClick}
              className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#2B2A28] px-5 text-sm font-semibold text-white shadow-[0_6px_18px_rgba(43,42,40,0.18)] transition-all hover:bg-[#A85558] active:scale-[0.97]"
            >
              <Calendar className="h-4 w-4" strokeWidth={1.75} />
              Book Appointment
            </Link>
          </nav>

          {/* Mobile: circular hamburger button ONLY (no call icon) */}
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            className="lg:hidden inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#D59F9D]/70 bg-white/90 text-[#2B2A28] shadow-sm transition-transform active:scale-95"
          >
            <Menu className="h-5 w-5" strokeWidth={1.75} />
          </button>
        </div>
      </header>

      {/* Full-screen charcoal mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            className="fixed inset-0 z-[70] flex flex-col justify-between bg-[#2B2A28] text-[#FBF4F2] px-6 py-5 overflow-y-auto lg:hidden"
          >
            <div className="flex items-center justify-between border-b border-[#D59F9D]/20 pb-4">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 overflow-hidden rounded-full border border-[#D59F9D]/80 bg-white">
                  <Image
                    src={clinicImages.brandLogo.src!}
                    alt={clinicImages.brandLogo.alt}
                    width={40}
                    height={40}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <p className="font-serif text-lg font-medium text-[#FBF4F2]">
                    {clinicInfo.name}
                  </p>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#D59F9D]">
                    Ravet · Pune
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#D59F9D]/40 bg-[#FBF4F2]/10 text-[#FBF4F2] transition-transform active:scale-95"
              >
                <X className="h-5 w-5" strokeWidth={1.75} />
              </button>
            </div>

            <nav aria-label="Mobile menu links" className="my-6 flex flex-col gap-2">
              {navLinks.map((item, idx) => {
                const active = pathname === item.href;
                return (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * idx, duration: 0.22 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className={`flex items-baseline justify-between py-2 border-b border-white/10 font-serif text-3xl transition-colors ${
                        active ? "text-[#D59F9D] italic" : "text-[#FBF4F2] hover:text-[#D59F9D]"
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="font-sans text-xs tracking-widest text-white/40">
                        0{idx + 1}
                      </span>
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            <div className="space-y-3 pt-4 border-t border-[#D59F9D]/20">
              <Link
                href={pathname === "/" ? "#contact-booking" : "/contact#contact-booking"}
                onClick={handleBookClick}
                className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#A85558] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#8F4447]"
              >
                <Calendar className="h-4 w-4" strokeWidth={1.75} />
                Book Appointment
              </Link>

              <a
                href={getDefaultWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="flex h-12 w-full items-center justify-center gap-2 rounded-full border border-[#D59F9D]/50 bg-white/5 px-6 text-sm font-semibold text-[#FBF4F2] transition-colors hover:bg-white/10"
              >
                <MessageCircle className="h-4 w-4 text-[#25D366]" strokeWidth={1.75} />
                WhatsApp Us
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
