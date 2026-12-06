import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { PageIntro } from "@/components/EditorialPrimitives";
import { ResultsSection } from "@/components/sections/ResultsSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { ContactBookingSection } from "@/components/sections/ContactBookingSection";

export const metadata: Metadata = buildPageMetadata({
  title: "Before & After Results | Doctor Skinn Clinic, Ravet Pune",
  description:
    "Compare patient care journeys across acne, pigmentation, hair restoration, laser hair reduction, and scar revision at Doctor Skinn Clinic, Ravet.",
  path: "/results",
});

export default function ResultsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Results"
        title="Measured progress,"
        accentWord="shared transparently."
        description="Browse concern-wise clinical progress cards. Individual responses vary and suitability is decided after examination."
      />
      <ResultsSection />
      <ProcessSection />
      <ContactBookingSection />
    </>
  );
}
