import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { PageIntro } from "@/components/EditorialPrimitives";
import { WhyChooseSection } from "@/components/sections/WhyChooseSection";
import { StatsSection } from "@/components/sections/StatsSection";
import { ContactBookingSection } from "@/components/sections/ContactBookingSection";

export const metadata: Metadata = buildPageMetadata({
  title: "Why Choose Us | Doctor Skinn Clinic, Ravet Pune",
  description:
    "Why patients across Ravet, Punawale, Wakad, and Thergaon trust Dr. Namrata Y. Bhosale for personalized skincare, trichology, and laser treatments.",
  path: "/why-choose-us",
});

export default function WhyChooseUsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Why Choose Us"
        title="Clinical rigor meets"
        accentWord="calm hospitality."
        description="Six principles that guide every consultation, treatment session, and follow-up at Doctor Skinn Clinic."
      />
      <StatsSection />
      <WhyChooseSection />
      <ContactBookingSection />
    </>
  );
}
