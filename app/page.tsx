import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { HeroSection } from "@/components/sections/HeroSection";
import { SpecializationSection } from "@/components/sections/SpecializationSection";
import { AboutDoctorSection } from "@/components/sections/AboutDoctorSection";
import { StatsSection } from "@/components/sections/StatsSection";
import { TreatmentMarquee } from "@/components/EditorialPrimitives";
import { TreatmentsSection } from "@/components/sections/TreatmentsSection";
import { PreWeddingSection } from "@/components/sections/PreWeddingSection";
import { ResultsSection } from "@/components/sections/ResultsSection";
import { WhyChooseSection } from "@/components/sections/WhyChooseSection";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { InstagramSection } from "@/components/sections/InstagramSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { ContactBookingSection } from "@/components/sections/ContactBookingSection";

export const metadata: Metadata = buildPageMetadata({
  title: "Doctor Skinn Clinic | Best skin and hair clinic in Pune",
  description:
    "Doctor Skinn Clinic – Skincare Solutions by Dr. Namrata Yashwant Bhosale in Ravet, Pune. Clinical skin, hair restoration, laser hair removal, acne & pigmentation care.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <SpecializationSection />
      <TreatmentMarquee />
      <TreatmentsSection />
      <StatsSection />
      <AboutDoctorSection />
      <PreWeddingSection />
      <ResultsSection />
      <WhyChooseSection />
      <ReviewsSection />
      <InstagramSection />
      <ProcessSection />
      <FaqSection />
      <ContactBookingSection />
    </>
  );
}
