import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, MessageCircle, Phone, Clock } from "lucide-react";
import { InstagramIcon } from "@/components/BrandIcons";
import { clinicInfo } from "@/content/clinic";
import { clinicImages } from "@/content/images";
import { treatmentCategories } from "@/content/treatments";
import { getDefaultWhatsAppUrl } from "@/lib/whatsapp";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Dr. Namrata", href: "/about" },
  { label: "Before & After Results", href: "/results" },
  { label: "Why Choose Us", href: "/why-choose-us" },
  { label: "Patient Reviews", href: "/reviews" },
  { label: "FAQs", href: "/faq" },
  { label: "Visit & Book", href: "/contact" },
];

export function Footer() {
  return (
    <footer className="bg-[#2B2A28] text-[#FBF4F2] border-t border-[#D59F9D]/20">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-flex items-center gap-3.5">
              <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full border border-[#D59F9D] bg-white">
                <Image
                  src={clinicImages.brandLogo.src!}
                  alt={clinicImages.brandLogo.alt}
                  width={56}
                  height={56}
                  className="h-full w-full object-cover"
                />
              </div>
              <div>
                <p className="font-serif text-2xl font-medium text-[#FBF4F2]">
                  {clinicInfo.name}
                </p>
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#D59F9D]">
                  {clinicInfo.tagline}
                </p>
              </div>
            </Link>

            <p className="text-sm leading-relaxed text-[#FBF4F2]/75 max-w-xs">
              Doctor-led skincare, hair restoration, and laser care in Ravet,
              Pune by Dr. Namrata Y. Bhosale.
            </p>

            {/* Circular social icons */}
            <div className="flex items-center gap-3 pt-1">
              <a
                href={clinicInfo.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Doctor Skinn Clinic on Instagram"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#D59F9D]/40 bg-white/5 text-[#FBF4F2] transition-colors hover:border-[#D59F9D] hover:bg-[#D59F9D]/15"
              >
                <InstagramIcon className="h-4 w-4" strokeWidth={1.75} />
              </a>
              <a
                href={getDefaultWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Message Doctor Skinn Clinic on WhatsApp"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#D59F9D]/40 bg-white/5 text-[#FBF4F2] transition-colors hover:border-[#25D366] hover:bg-[#25D366]/15"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={1.75} />
              </a>
              <a
                href={clinicInfo.emailHref}
                aria-label="Email Doctor Skinn Clinic"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#D59F9D]/40 bg-white/5 text-[#FBF4F2] transition-colors hover:border-[#D59F9D] hover:bg-[#D59F9D]/15"
              >
                <Mail className="h-4 w-4" strokeWidth={1.75} />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D59F9D]">
              Clinic
            </h2>
            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#FBF4F2]/75 transition-colors hover:text-[#D59F9D]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Treatments */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D59F9D]">
              Treatments
            </h2>
            <ul className="mt-4 space-y-2.5">
              {treatmentCategories.map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/treatments#${cat.id}`}
                    className="text-sm text-[#FBF4F2]/75 transition-colors hover:text-[#D59F9D]"
                  >
                    {cat.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D59F9D]">
              Visit Ravet Clinic
            </h2>
            <address className="mt-4 space-y-3 not-italic text-sm text-[#FBF4F2]/80">
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-[#D59F9D] mt-1" strokeWidth={1.75} />
                <span className="leading-relaxed">{clinicInfo.address.full}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#D59F9D]" strokeWidth={1.75} />
                <a
                  href={clinicInfo.phoneHref}
                  className="hover:text-[#D59F9D] transition-colors"
                >
                  {clinicInfo.phone}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#D59F9D]" strokeWidth={1.75} />
                <a
                  href={clinicInfo.emailHref}
                  className="break-all hover:text-[#D59F9D] transition-colors"
                >
                  {clinicInfo.email}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-[#D59F9D]" strokeWidth={1.75} />
                <span>{clinicInfo.hours}</span>
              </div>
            </address>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-xs text-[#FBF4F2]/60">
          <p>
            © 2026 {clinicInfo.fullName}. All rights reserved.
          </p>
          <p className="max-w-xl leading-relaxed">
            Information on this website is general and not a substitute for medical advice. Treatment suitability is decided after consultation.
          </p>
        </div>
      </div>
    </footer>
  );
}
