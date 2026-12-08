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
    id: "body-lightening",
    name: "Body Lightening",
    detail: "Targeted body peels and brightening care for sun tan & dark zones",
    idealFor: "Uneven body tone, neck, underarms & elbows",
  },
  {
    id: "body-polishing",
    name: "Body Polishing",
    detail: "Gentle full-body exfoliation and nourishing hydration wrap",
    idealFor: "Rough texture, dry skin & pre-wedding glow",
  },
  {
    id: "bridal-radiance",
    name: "Bridal Radiance Ritual",
    detail: "Multi-step glow-boosting facial with skin prep serums",
    idealFor: "Pre-event and bridal skincare",
  },
  {
    id: "hollywood-carbon",
    name: "Hollywood Carbon Facial",
    detail: "Activated carbon & laser exfoliation for instant brightness",
    idealFor: "Oily, acne-prone, and pigmented skin",
  },
  {
    id: "hydraglow",
    name: "HydraGlow Facial",
    detail: "Deep cleansing & hydration glow booster serum infusion",
    idealFor: "Dull, dehydrated, or tired skin",
  },
  {
    id: "medi-facial-acne-pigment-glow",
    name: "Medi-Facial for Acne / Pigmentation / Skin Glow",
    detail: "Customized clinical cleansing, gentle peel & soothing glow mask",
    idealFor: "Acne-prone, uneven tone, and dull skin",
  },
];

export const treatmentCategories: TreatmentCategory[] = [
  {
    id: "acne-scar",
    title: "Acne & Scar Treatments",
    shortTitle: "Acne & Scar Treatments",
    summary: "Calming active breakouts and smoothing post-acne texture.",
    available: true,
    services: [
      "Acne Laser",
      "Anti-Acne Peels",
      "Carbon Facial",
      "Laser Resurfacing",
      "RF Microneedling",
      "Sebum Control",
      "Soft Tissue Fillers",
    ],
  },
  {
    id: "advanced-aesthetic",
    title: "Advanced Aesthetics",
    shortTitle: "Advanced Aesthetics",
    summary: "Triple-wavelength laser hair reduction & aesthetic contouring.",
    available: true,
    services: [
      "Cavitation Fat Reduction",
      "Chin/Jawline Contouring",
      "Dark Circle Treatment",
      "Laser Hair Removal (808/755/1064 nm)",
      "Stretch Mark Reduction",
      "Tattoo Removal",
      "Upper Lip/Underarm Hair Reduction",
    ],
  },
  {
    id: "bridal-pre-wedding",
    title: "Bridal & Pre-Wedding",
    shortTitle: "Bridal & Pre-Wedding",
    summary: "Custom bride & groom glow plans (start 45+ days prior).",
    available: true,
    services: [
      "Body Laser",
      "Body Peels",
      "Body Polishing",
      "Bridal Medi Facials",
      "Custom Skincare Regimen",
      "De-tan",
      "IV Skin Glow Drips",
      "Party Peels",
      "Skin Lightening",
    ],
  },
  {
    id: "hair-restoration",
    title: "Hair Restoration Solutions",
    shortTitle: "Hair Restoration",
    summary: "Root-cause scalp care, PRP/GFC, hair fillers & LLLT.",
    available: true,
    services: [
      "Alopecia Areata",
      "Dandruff/Scalp Concerns",
      "FUE Hair Transplant",
      "Hair Filler Injections (DR. CYJ)",
      "Hair PRP/GFC",
      "Mesotherapy",
      "PCOD/PCOS-related Hair Concerns",
      "Postpartum Hairloss",
      "Scalp Detox",
      "Scalp Peel",
      "Stem Cell Therapy",
    ],
  },
  {
    id: "pigmentation",
    title: "Pigmentation",
    shortTitle: "Pigmentation",
    summary: "Targeted tone-balancing care for melasma, freckles & dark spots.",
    available: true,
    services: [
      "Carbon Laser Facial",
      "De-pigmentation Peels",
      "Freckles",
      "Melasma",
      "Microneedling/Meso",
      "Perioral Pigmentation",
      "Pigmentation Laser",
    ],
  },
  {
    id: "dermatology-fungal",
    title: "Skin Infections & Skin Concerns",
    shortTitle: "Skin Concerns",
    summary: "Medical care for skin allergies, infections, rashes & warts.",
    available: true,
    services: [
      "Bacterial/Viral Infections",
      "Eczema",
      "Fungal Infections",
      "Psoriasis",
      "Rosacea",
      "Skin Allergy/Patch Testing",
      "Urticaria",
      "Vitiligo",
      "Warts/Moles/Corns/Skin Tags",
    ],
  },
  {
    id: "skin-rejuvenation",
    title: "Skin Rejuvenation & Anti-Aging",
    shortTitle: "Skin Rejuvenation",
    summary: "Hydration, texture refinement, and balanced skin renewal.",
    available: true,
    services: [
      "Biorepeel",
      "Botox & Dermal Fillers",
      "Chemical Peels",
      "Collagen & Peptide Meso Solutions",
      "Hydrafacial",
      "Laser Toning",
      "PRP/GFC",
      "RF Microneedling",
      "Skin Boosters",
      "Vampire Facial",
    ],
  },
  {
    id: "tanning-lightening",
    title: "Tanning & Skin Lightening",
    shortTitle: "Tanning & Lightening",
    summary: "Gentle de-tan and brightening protocols for uneven sun-tanned zones.",
    available: true,
    services: [
      "Body Polishing & De-tan",
      "De-tan Peels",
      "Intimate Area Brightening",
      "Neck / Knee / Elbow Lightening",
      "Skin Glow & Brightening Care",
      "Underarm Lightening",
    ],
  },
];

export const marqueeTreatmentNames: string[] = [
  "Acne & Scar Treatments",
  "Body Polishing",
  "Bridal Radiance Ritual",
  "FUE Hair Transplant",
  "Hair Restoration Solutions",
  "Hollywood Carbon Facial",
  "HydraGlow Facial",
  "Laser Hair Removal",
  "Pigmentation & Melasma",
  "Tanning & Skin Lightening",
];
