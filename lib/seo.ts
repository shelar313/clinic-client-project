import type { Metadata } from "next";
import { clinicInfo } from "@/content/clinic";

export function buildPageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const url = `${clinicInfo.domain}${path === "/" ? "" : path}`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: clinicInfo.fullName,
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: `${clinicInfo.domain}/images/doctor.jpg`,
          width: 796,
          height: 1024,
          alt: `${clinicInfo.name} — Dr. Namrata Y. Bhosale, Ravet, Pune`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${clinicInfo.domain}/images/doctor.jpg`],
    },
  };
}

/**
 * JSON-LD MedicalClinic / LocalBusiness schema.
 * Intentionally omits aggregateRating as requested.
 */
export function getClinicJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["MedicalClinic", "LocalBusiness"],
    name: clinicInfo.fullName,
    url: clinicInfo.domain,
    image: `${clinicInfo.domain}/images/doctor.jpg`,
    logo: `${clinicInfo.domain}/brand/logo.png`,
    telephone: clinicInfo.phone,
    email: clinicInfo.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${clinicInfo.address.line1}, ${clinicInfo.address.line2}`,
      addressLocality: "Ravet, Pimpri-Chinchwad",
      addressRegion: "Maharashtra",
      postalCode: clinicInfo.address.postalCode,
      addressCountry: "IN",
    },
    areaServed: clinicInfo.serviceAreas,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "10:30",
        closes: "20:30",
      },
    ],
    sameAs: [clinicInfo.instagramUrl],
  };
}
