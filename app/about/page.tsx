import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { PageIntro } from "@/components/EditorialPrimitives";
import { SpecializationSection } from "@/components/sections/SpecializationSection";
import { AboutDoctorSection } from "@/components/sections/AboutDoctorSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { ContactBookingSection } from "@/components/sections/ContactBookingSection";

export const metadata: Metadata = buildPageMetadata({
  title: "About Dr. Namrata Yashwant Bhosale | Doctor Skinn Clinic, Ravet Pune",
  description:
    "Meet Dr. Namrata Yashwant Bhosale (BAMS, MSc in Facial Aesthetics & Trichology, Fellowship in Medical Cosmetology, Germany) with 15+ years experience at Doctor Skinn Clinic, Ravet.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageIntro
        eyebrow="About the Clinic"
        title="Doctor-led care in"
        accentWord="Ravet, Pune."
        description="Get to know Dr. Namrata Yashwant Bhosale and 15+ years of holistic dermatology, trichology, and cosmetology care."
      />
      <SpecializationSection />
      <AboutDoctorSection />
      <ProcessSection />
      <ContactBookingSection />
    </>
  );
}
