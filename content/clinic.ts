export interface ClinicStat {
  id: string;
  value: number;
  decimals: number;
  suffix: string;
  label: string;
  sublabel: string;
  verified: boolean;
}

export interface WhyChooseItem {
  id: string;
  icon:
    | "stethoscope"
    | "sparkles"
    | "clipboard"
    | "shield"
    | "message"
    | "star";
  title: string;
  description: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export const clinicInfo = {
  name: "Doctor Skinn Clinic",
  fullName: "Doctor Skinn Clinic – Skincare Solutions",
  tagline: "Skin · Hair · Laser · Cosmetology",
  domain: "https://doctorskinnclinic.com",
  locationShort: "Ravet, Pimpri-Chinchwad, Pune",
  serviceAreas: ["Ravet", "Punawale", "Wakad", "Thergaon", "PCMC", "Pune"],
  address: {
    line1: "First Floor, Yashada Windsong, B121",
    line2: "SB Patil School Rd, opposite Irani Cafe, above Samsung Gallery",
    city: "Ravet, Pimpri-Chinchwad",
    state: "Maharashtra",
    postalCode: "412101",
    country: "IN",
    full: "First Floor, Yashada Windsong, B121, SB Patil School Rd, opposite Irani Cafe, above Samsung Gallery, Ravet, Pimpri-Chinchwad, Maharashtra 412101",
  },
  phone: "+91 91457 05656",
  phoneHref: "tel:+919145705656",
  email: "drbnamrata24@gmail.com",
  emailHref: "mailto:drbnamrata24@gmail.com",
  // TODO: Confirm exact daily opening hours and weekly off (if any) with Dr. Namrata
  hours: "10:30 AM – 8:30 PM daily",
  hoursNote: "Appointments recommended to avoid waiting",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=Doctor+Skinn+Clinic+Ravet&output=embed",
  directionsUrl:
    "https://www.google.com/maps/search/?api=1&query=Doctor+Skinn+Clinic+Yashada+Windsong+Ravet+Pune",
  googleReviewsUrl: "https://g.co/kgs/WoDgQ73",
  instagramHandle: "@doctor_skinn_clinic",
  instagramUrl: "https://www.instagram.com/doctor_skinn_clinic/",
} as const;

export const doctorInfo = {
  name: "Dr. Namrata Yashwant Bhosale",
  role: "Founder & Chief Aesthetic Physician",
  nameplateTitle: "Dr. Namrata Y. Bhosale",
  nameplateSubtitle: "Facial Aesthetics · Trichology · 15+ Yrs Exp.",
  credentials: [
    "BAMS (Bachelor of Ayurvedic Medicine & Surgery)",
    "MSc in Facial Aesthetics & Trichology",
    "Fellowship in Medical Cosmetology (Germany)",
    "Ex. Medical Officer, Y.C.M. Hospital",
  ],
  philosophy:
    "Welcome to Doctor Skinn Clinic, your destination for personalized Skin, Hair, Laser & Beauty Rejuvenation — uniting Ayurvedic insight with advanced Dermatology, Cosmetology & Trichology.",
  introHeading: "Science meets skin, naturally.",
  introParagraphs: [
    "Welcome to Doctor Skinn Clinic, your destination for personalized Skin, Hair, Laser & Beauty Rejuvenation. With a unique blend of Ayurveda knowledge and certification in advanced Dermatology, Cosmetology & Trichology, Dr. Namrata Yashwant Bhosale brings more than 15 years of experience in transforming lives through a holistic approach for Skin, Hair & Beauty Solutions.",
    "Located at Yashada Windsong on SB Patil School Road in Ravet, we combine international-grade laser platforms, clinical trichology, and evidence-based medi-facials in a calm, patient-first setting.",
  ],
  trustBadges: [
    "15+ years clinical experience",
    "4.8 Google rating (59 reviews)",
    "Multi-wavelength laser & PRP suite",
    "Personalized holistic plans",
  ],
} as const;

export const clinicStats: ClinicStat[] = [
  {
    id: "experience",
    value: 15,
    decimals: 0,
    suffix: "+",
    label: "Years of experience",
    sublabel: "Ayurveda, aesthetics & trichology",
    verified: true,
  },
  {
    id: "rating",
    value: 4.8,
    decimals: 1,
    suffix: "★",
    label: "Google rating",
    sublabel: "Patient-rated care in Ravet",
    verified: true,
  },
  {
    id: "reviews",
    value: 59,
    decimals: 0,
    suffix: "",
    label: "Google reviews",
    sublabel: "Across PCMC & Pune",
    verified: true,
  },
  {
    id: "categories",
    value: 7,
    decimals: 0,
    suffix: "",
    label: "Treatment categories",
    sublabel: "Skin, hair, laser & dermatology",
    verified: true,
  },
  {
    id: "services",
    value: 45,
    decimals: 0,
    suffix: "+",
    label: "Clinical services",
    sublabel: "Tailored to your concern",
    verified: true,
  },
  {
    id: "patients",
    value: 1000,
    decimals: 0,
    suffix: "+",
    label: "Patients guided",
    sublabel: "Pending clinic confirmation",
    verified: false,
  },
];

export const whyChooseItems: WhyChooseItem[] = [
  {
    id: "qualified-doctor",
    icon: "stethoscope",
    title: "15+ Years Holistic Experience",
    description:
      "Led by Dr. Namrata Yashwant Bhosale — uniting BAMS Ayurveda knowledge with MSc Facial Aesthetics, Trichology & Fellowship in Medical Cosmetology (Germany).",
  },
  {
    id: "modern-tech",
    icon: "sparkles",
    title: "Triple-Wavelength Diode Laser",
    description:
      "Equipped with 808/755/1064 nm cooling laser technology, Wood's lamp diagnostics, RF cautery, and LED phototherapy calibrated for Indian skin.",
  },
  {
    id: "personalized-plans",
    icon: "clipboard",
    title: "Root-Cause Hair & Skin Care",
    description:
      "We assess genetics, stress, diet, hormones, and skin barrier health before pairing PRP/GFC, hair fillers, peels, or medi-facials.",
  },
  {
    id: "hygiene-safety",
    icon: "shield",
    title: "Safe, Evidence-Based Practice",
    description:
      "Hygienic treatment rooms in Ravet with medical sterilization, patch testing where needed, and gentle minimal-downtime protocols.",
  },
  {
    id: "honest-advice",
    icon: "message",
    title: "Patient-First Guidance",
    description:
      "Clear expectations on session counts, pre-wedding timelines (45+ days ideal), and simple home regimens.",
  },
  {
    id: "patient-trust",
    icon: "star",
    title: "4.8★ Rated in Ravet & PCMC",
    description:
      "59 Google reviews from patients visiting from Ravet, Punawale, Wakad, and Thergaon.",
  },
];

export const processSteps: ProcessStep[] = [
  {
    step: "01",
    title: "Consultation",
    description:
      "Discuss your skin or hair history and goals privately with Dr. Namrata.",
  },
  {
    step: "02",
    title: "Skin / Hair Analysis",
    description:
      "Targeted examination including Wood's lamp & scalp evaluation.",
  },
  {
    step: "03",
    title: "Personalized Plan",
    description:
      "Clear treatment roadmap with realistic session counts and home care.",
  },
  {
    step: "04",
    title: "Treatment & Follow-up",
    description:
      "Gentle clinical sessions with regular reviews as your skin or hair responds.",
  },
];
