import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { PageIntro } from "@/components/EditorialPrimitives";
import { ContactBookingSection } from "@/components/sections/ContactBookingSection";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact & Book Appointment | Doctor Skinn Clinic, Ravet Pune",
  description:
    "Book a skin, hair, or laser consultation at Doctor Skinn Clinic, Yashada Windsong, SB Patil School Rd, Ravet, Pimpri-Chinchwad, Pune. Call or WhatsApp +91 91457 05656.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageIntro
        eyebrow="Contact & Booking"
        title="Book your visit in"
        accentWord="Ravet, Pune."
        description="Find our clinic address opposite Irani Cafe, check daily timings, get Google Maps directions, or send your appointment request via WhatsApp."
      />
      <ContactBookingSection />
    </>
  );
}
