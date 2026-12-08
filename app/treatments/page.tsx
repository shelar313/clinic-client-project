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
    "Explore 45+ treatments across 8 categories: skin rejuvenation, hair restoration solutions, advanced aesthetics, skin infections, bridal care, acne, pigmentation & tanning in Ravet.",
  path: "/treatments",
});

export default function TreatmentsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Treatments"
        title="Tailored protocols for"
        accentWord="skin & hair."
        description="Explore all 8 clinical treatment categories and signature medi-facials & body care offered at Doctor Skinn Clinic, Ravet."
      />
      <TreatmentMarquee />
      <TreatmentsSection />
      <PreWeddingSection />
      <ProcessSection />
      <ContactBookingSection />
    </>
  );
}
