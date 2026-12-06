import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { PageIntro } from "@/components/EditorialPrimitives";
import { FaqSection } from "@/components/sections/FaqSection";
import { ContactBookingSection } from "@/components/sections/ContactBookingSection";

export const metadata: Metadata = buildPageMetadata({
  title: "Frequently Asked Questions | Doctor Skinn Clinic, Ravet Pune",
  description:
    "Answers about laser safety for Indian skin, session counts, downtime, FUE hair transplant duration, bridal packages, and booking at Doctor Skinn Clinic, Ravet.",
  path: "/faq",
});

export default function FaqPage() {
  return (
    <>
      <PageIntro
        eyebrow="FAQ"
        title="Questions patients ask"
        accentWord="most often."
        description="Honest, practical information on laser safety, sessions, recovery, and booking an appointment with Dr. Namrata."
      />
      <FaqSection />
      <ContactBookingSection />
    </>
  );
}
