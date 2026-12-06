import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { PageIntro } from "@/components/EditorialPrimitives";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { StatsSection } from "@/components/sections/StatsSection";
import { ContactBookingSection } from "@/components/sections/ContactBookingSection";

export const metadata: Metadata = buildPageMetadata({
  title: "Patient Reviews | Doctor Skinn Clinic, Ravet Pune",
  description:
    "Read patient experiences and Google review highlights for Doctor Skinn Clinic – Skincare Solutions in Ravet, Pimpri-Chinchwad, Pune.",
  path: "/reviews",
});

export default function ReviewsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Patient Reviews"
        title="Rated 4.8★ across"
        accentWord="59 Google reviews."
        description="Feedback from patients visiting Doctor Skinn Clinic from Ravet, Punawale, Wakad, Thergaon, and PCMC."
      />
      <StatsSection />
      <ReviewsSection />
      <ContactBookingSection />
    </>
  );
}
