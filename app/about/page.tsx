import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { PageIntro } from "@/components/EditorialPrimitives";
import { AboutDoctorSection } from "@/components/sections/AboutDoctorSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { ContactBookingSection } from "@/components/sections/ContactBookingSection";

export const metadata: Metadata = buildPageMetadata({
  title: "About Dr. Namrata Y. Bhosale | Doctor Skinn Clinic, Ravet Pune",
  description:
    "Meet Dr. Namrata Y. Bhosale (BAMS, MSc in Facial Aesthetics & Trichology, Fellowship in Medical Cosmetology, Germany) at Doctor Skinn Clinic in Ravet, PCMC, Pune.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageIntro
        eyebrow="About the Clinic"
        title="Doctor-led care in"
        accentWord="Ravet, Pune."
        description="Get to know Dr. Namrata Y. Bhosale and the calm, clinical philosophy behind Doctor Skinn Clinic – Skincare Solutions."
      />
      <AboutDoctorSection />
      <ProcessSection />
      <ContactBookingSection />
    </>
  );
}
