export interface TreatmentCategory {
  id: string;
  title: string;
  shortTitle: string;
  summary: string;
  available: boolean;
  services: string[];
}

export interface SignatureFacial {
  id: string;
  name: string;
  detail: string;
  idealFor: string;
}

export const signatureFacials: SignatureFacial[] = [
  {
    id: "hydraglow",
    name: "HydraGlow Facial",
    detail: "Deep cleansing & hydration glow booster serum infusion",
    idealFor: "Dull, dehydrated, or tired skin",
  },
  {
    id: "hollywood-carbon",
    name: "Hollywood Carbon Facial",
    detail: "Activated carbon & laser exfoliation for instant brightness",
    idealFor: "Oily, acne-prone, and pigmented skin",
  },
  {
    id: "bridal-radiance",
    name: "Bridal Radiance Ritual",
    detail: "Multi-step glow-boosting facial with skin prep serums",
    idealFor: "Pre-event and bridal skincare",
  },
  {
    id: "medi-facial-acne-pigment-glow",
    name: "Medi-Facial for Acne / Pigmentation / Skin Glow",
    detail: "Customized clinical cleansing, gentle peel & soothing glow mask",
    idealFor: "Acne-prone, uneven tone, and dull skin",
  },
  {
    id: "body-polishing",
    name: "Body Polishing",
    detail: "Gentle full-body exfoliation and nourishing hydration wrap",
    idealFor: "Rough texture, dry skin & pre-wedding glow",
  },
  {
    id: "body-lightening",
    name: "Body Lightening",
    detail: "Targeted body peels and brightening care for sun tan & dark zones",
    idealFor: "Uneven body tone, neck, underarms & elbows",
  },
];

export const treatmentCategories: TreatmentCategory[] = [
  {
    id: "skin-rejuvenation",
    title: "Skin Rejuvenation & Anti-Aging",
    shortTitle: "Skin Rejuvenation",
    summary: "Hydration, texture refinement, and balanced skin renewal.",
    available: true,
    services: [
      "Laser Toning",
      "RF Microneedling",
      "Botox & Dermal Fillers",
      "Vampire Facial",
      "PRP/GFC",
      "Chemical Peels",
      "Skin Boosters",
      "Collagen & Peptide Meso Solutions",
      "Hydrafacial",
      "Biorepeel",
    ],
  },
  {
    id: "hair-restoration",
    title: "Hair Restoration Solutions",
    shortTitle: "Hair Restoration",
    summary: "Root-cause scalp care, PRP/GFC, hair fillers & LLLT.",
    available: true,
    services: [
      "Scalp Peel",
      "Stem Cell Therapy",
      "Scalp Detox",
      "Hair PRP/GFC",
      "Mesotherapy",
      "Hair Filler Injections (DR. CYJ)",
      "Dandruff/Scalp Concerns",
      "Alopecia Areata",
      "FUE Hair Transplant",
      "Postpartum Hairloss",
      "PCOD/PCOS-related Hair Concerns",
    ],
  },
  {
    id: "advanced-aesthetic",
    title: "Advanced Aesthetics",
    shortTitle: "Advanced Aesthetics",
    summary: "Triple-wavelength laser hair reduction & aesthetic contouring.",
    available: true,
    services: [
      "Laser Hair Removal (808/755/1064 nm)",
      "Cavitation Fat Reduction",
      "Tattoo Removal",
      "Stretch Mark Reduction",
      "Dark Circle Treatment",
      "Chin/Jawline Contouring",
      "Upper Lip/Underarm Hair Reduction",
    ],
  },
  {
    id: "dermatology-fungal",
    title: "Skin Infections & Skin Concerns",
    shortTitle: "Skin Concerns",
    summary: "Medical care for skin allergies, infections, rashes & warts.",
    available: true,
    services: [
      "Rosacea",
      "Skin Allergy/Patch Testing",
      "Bacterial/Viral Infections",
      "Warts/Moles/Corns/Skin Tags",
      "Fungal Infections",
      "Eczema",
      "Psoriasis",
      "Vitiligo",
      "Urticaria",
    ],
  },
  {
    id: "bridal-pre-wedding",
    title: "Bridal & Pre-Wedding",
    shortTitle: "Bridal & Pre-Wedding",
    summary: "Custom bride & groom glow plans (start 45+ days prior).",
    available: true,
    services: [
      "Body Polishing",
      "Body Laser",
      "Body Peels",
      "De-tan",
      "Party Peels",
      "IV Skin Glow Drips",
      "Bridal Medi Facials",
      "Skin Lightening",
      "Custom Skincare Regimen",
    ],
  },
  {
    id: "acne-scar",
    title: "Acne & Scar",
    shortTitle: "Acne & Scar",
    summary: "Calming active breakouts and smoothing post-acne texture.",
    available: true,
    services: [
      "Anti-Acne Peels",
      "Acne Laser",
      "Carbon Facial",
      "Sebum Control",
      "Laser Resurfacing",
      "RF Microneedling",
      "Soft Tissue Fillers",
    ],
  },
  {
    id: "pigmentation",
    title: "Pigmentation",
    shortTitle: "Pigmentation",
    summary: "Targeted tone-balancing care for melasma, freckles & dark spots.",
    available: true,
    services: [
      "De-pigmentation Peels",
      "Pigmentation Laser",
      "Microneedling/Meso",
      "Melasma",
      "Freckles",
      "Carbon Laser Facial",
      "Perioral Pigmentation",
    ],
  },
  {
    id: "tanning-lightening",
    title: "Tanning & Skin Lightening",
    shortTitle: "Tanning & Lightening",
    summary: "Gentle de-tan and brightening protocols for uneven sun-tanned zones.",
    available: true,
    services: [
      "De-tan Peels",
      "Body Polishing & De-tan",
      "Underarm Lightening",
      "Neck / Knee / Elbow Lightening",
      "Intimate Area Brightening",
      "Skin Glow & Brightening Care",
    ],
  },
];

export const marqueeTreatmentNames: string[] = [
  "Laser Hair Removal",
  "HydraGlow Facial",
  "Hair Restoration Solutions",
  "Hollywood Carbon Facial",
  "Body Polishing",
  "Viral Warts Removal",
  "Pigmentation & Melasma",
  "Tanning & Skin Lightening",
  "Bridal Radiance Ritual",
  "FUE Hair Transplant",
];
