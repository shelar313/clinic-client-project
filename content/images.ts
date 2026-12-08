export interface ImageAsset {
  src: string | null;
  alt: string;
  placeholderTitle: string;
  placeholderNote: string;
  replaceWith: string;
}

export interface ClinicGalleryPhoto {
  id: string;
  src: string;
  title: string;
  subtitle: string;
  aspect: "portrait" | "landscape";
}

/**
 * Central image registry.
 * Real clinic, equipment, doctor, and clinical result photos mapped cleanly.
 */
export const clinicImages = {
  brandLogo: {
    src: "/brand/logo.png",
    alt: "Doctor Skinn Clinic – Skincare Solutions logo",
    placeholderTitle: "Clinic Logo",
    placeholderNote: "Circular rose emblem",
    replaceWith: "/public/brand/logo.png",
  } satisfies ImageAsset,

  doctorPortrait: {
    src: "/images/doctor.jpg",
    alt: "Dr. Namrata Yashwant Bhosale, Founder and Chief Aesthetic Physician at Doctor Skinn Clinic, Ravet",
    placeholderTitle: "Dr. Namrata Yashwant Bhosale",
    placeholderNote: "Doctor portrait",
    replaceWith: "/public/images/doctor.jpg",
  } satisfies ImageAsset,

  clinicInterior: {
    src: "/images/clinic/treatment-room.jpg",
    alt: "Treatment suite with laser platform and pendant lighting at Doctor Skinn Clinic, Ravet",
    placeholderTitle: "Treatment Suite",
    placeholderNote: "Doctor Skinn Clinic, Ravet",
    replaceWith: "/public/images/clinic/treatment-room.jpg",
  } satisfies ImageAsset,

  clinicCard: {
    src: "/images/clinic/clinic-card.jpg",
    alt: "Doctor Skinn Clinic visiting card — Dr. Namrata Y. Bhosale, Yashada Windsong, Ravet",
    width: 1024,
    height: 584,
  },

  services: {
    skinRejuvenation: "/images/services/skin-rejuvenation.jpg",
    hairRestoration: "/images/services/hair-restoration.jpg",
    laserAesthetic: "/images/services/laser-aesthetic.jpg",
    dermatology: "/images/services/dermatology-care.jpg",
    bridal: "/images/services/bridal-prewedding.jpg",
    acneScar: "/images/services/acne-scar-care.jpg",
    pigmentation: "/images/services/pigmentation-care.jpg",
    tanningLightening: "/images/services/tanning-lightening.jpg",
  },

  clinicGallery: [
    {
      id: "diode-laser",
      src: "/images/clinic/diode-laser.jpg",
      title: "Multi-Wavelength Diode Laser",
      subtitle: "808 / 755 / 940 / 1064 nm cooling laser platform",
      aspect: "portrait",
    },
    {
      id: "laser-platform",
      src: "/images/clinic/laser-platform.jpg",
      title: "Laser & Skin Rejuvenation Suite",
      subtitle: "Targeted pigment, toning & facial procedures",
      aspect: "portrait",
    },
    {
      id: "beauty-box",
      src: "/images/clinic/beauty-box.jpg",
      title: "LED Phototherapy & Medi-Facials",
      subtitle: "LED dome & clinical skincare formulations",
      aspect: "landscape",
    },
    {
      id: "prp-rf-setup",
      src: "/images/clinic/prp-rf-setup.jpg",
      title: "PRP Centrifuge, RF Cautery & Microneedling",
      subtitle: "In-house hair PRP/GFC, Dr. Pen & wart removal equipment",
      aspect: "landscape",
    },
    {
      id: "consultation-certificates",
      src: "/images/clinic/consultation-certificates.jpg",
      title: "Consultation Desk & Credentials",
      subtitle: "Medical registration & cosmetology fellowships",
      aspect: "portrait",
    },
    {
      id: "woods-lamp",
      src: "/images/clinic/woods-lamp.jpg",
      title: "Wood's Lamp Skin Analysis",
      subtitle: "UV diagnostic evaluation for pigment & scalp checks",
      aspect: "portrait",
    },
    {
      id: "hair-filler",
      src: "/images/clinic/hair-filler.jpg",
      title: "Peptide Hair Filler Therapy",
      subtitle: "Biomimetic peptide support for thinning hair",
      aspect: "portrait",
    },
  ] satisfies ClinicGalleryPhoto[],

  results: {
    wartsRemoval: {
      beforeSrc: "/images/results/warts-before.jpg",
      afterSrc: "/images/results/warts-after.jpg",
      beforeAlt: "Chin viral warts before clinical removal",
      afterAlt: "Chin skin following viral warts removal procedure",
    },
    lhrNeck: {
      beforeSrc: "/images/results/lhr-neck-before.jpg",
      afterSrc: "/images/results/lhr-neck-after.jpg",
      beforeAlt: "Chin and neck hair growth marked prior to laser hair reduction",
      afterAlt: "Smoother chin and neck skin after Laser Hair Reduction Therapy",
    },
    lhrChinDensity: {
      beforeSrc: "/images/results/lhr-chin-before.jpg",
      afterSrc: "/images/results/lhr-chin-after.jpg",
      beforeAlt: "Coarse chin hair density before laser hair reduction sessions",
      afterAlt: "Visible reduction in chin hair density after LHR therapy",
    },
    ingrowthLhr: {
      beforeSrc: "/images/results/ingrowth-before.jpg",
      afterSrc: "/images/results/ingrowth-after.jpg",
      beforeAlt: "Stubborn chin ingrowths and bumps before LHR sessions",
      afterAlt: "Calmer, smoother chin skin after ingrowth reduction by LHR",
    },
  },

  instagram: {
    highlights: {
      clinic: null as string | null,
      skin: null as string | null,
      hair: null as string | null,
      laser: null as string | null,
      bridal: null as string | null,
    },
    posts: {
      post1: null as string | null,
      post2: null as string | null,
      post3: null as string | null,
      post4: null as string | null,
      post5: null as string | null,
      post6: null as string | null,
    },
  },
} as const;
