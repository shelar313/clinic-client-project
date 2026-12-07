import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { PageIntro, TreatmentMarquee } from "@/components/EditorialPrimitives";
import { TreatmentsSection } from "@/components/sections/TreatmentsSection";
import { PreWeddingSection } from "@/components/sections/PreWeddingSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { ContactBookingSection } from "@/components/sections/ContactBookingSection";

export const metadata: Metadata = buildPageMetadata({
  title: "Skin, Hair & Laser Treatments in Ravet, Pune | Doctor Skinn Clinic",
  description:
    "Explore 45+ treatments across 7 categories: skin rejuvenation, hair fall & PRP/GFC, laser hair removal, clinical dermatology, bridal care, acne & pigmentation in Ravet.",
  path: "/treatments",
});

export default function TreatmentsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Treatments"
        title="Tailored protocols for"
        accentWord="skin & hair."
        description="Explore all 7 clinical treatment categories and signature medi-facials offered at Doctor Skinn Clinic, Ravet."
      />
      <TreatmentMarquee />
      <TreatmentsSection />
      <PreWeddingSection />
      <ProcessSection />
      <ContactBookingSection />
    </>
  );
}
