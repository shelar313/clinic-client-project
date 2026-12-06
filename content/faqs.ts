export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const faqItems: FaqItem[] = [
  {
    id: "laser-safety-indian-skin",
    question: "Are laser treatments safe for Indian skin tones?",
    answer:
      "Yes, when calibrated for melanin-rich Indian skin. Dr. Namrata evaluates your skin tone and sun exposure first, performs patch tests when needed, and advises strict sunscreen care.",
  },
  {
    id: "number-of-sessions",
    question: "How many sessions will I need to see improvement?",
    answer:
      "It varies by concern and skin response — facials or peels often span 3 to 6 visits, while laser reduction or scar care uses a spaced series. A realistic range is shared after consultation.",
  },
  {
    id: "downtime",
    question: "Is there downtime after peels, lasers, or RF microneedling?",
    answer:
      "Most sessions have minimal downtime. Medi-facials and toning lasers usually allow same-day routines, while mild peels or microneedling may cause temporary redness or flaking for 1 to 4 days.",
  },
  {
    id: "fue-duration",
    question: "How long do FUE hair transplant results last?",
    answer:
      "Donor follicles from the back or sides of the scalp typically grow long term. Because surrounding non-transplanted hair can still thin, Dr. Namrata discusses maintenance care upfront.",
  },
  {
    id: "bridal-packages",
    question: "When should we start bridal or pre-wedding skincare packages?",
    answer:
      "Starting 2 to 4 months ahead gives time for gentle, steady results. For closer dates, we focus purely on calming, barrier-safe glow facials.",
  },
  {
    id: "how-to-book",
    question: "How do I book an appointment at Doctor Skinn Clinic?",
    answer:
      "Tap any Book Appointment or WhatsApp button, or submit the form on this page to send a prefilled request to +91 91457 05656.",
  },
  {
    id: "discomfort",
    question: "Do treatments like PRP, microneedling, or laser hurt?",
    answer:
      "Discomfort is kept mild using active cooling or numbing cream prior to PRP/GFC, RF microneedling, and laser sessions.",
  },
  {
    id: "treatments-for-men",
    question: "Are treatments available for men as well?",
    answer:
      "Yes. Men regularly visit for hair fall, dandruff, FUE evaluation, acne scars, tanning, beard-line laser, and general dermatology care.",
  },
];
