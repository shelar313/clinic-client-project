import { clinicInfo, doctorInfo } from "./clinic";
import { treatmentCategories } from "./treatments";
import { faqItems } from "./faqs";
import { buildAssistantWhatsAppUrl } from "@/lib/whatsapp";

export interface AssistantQuickReply {
  id: string;
  label: string;
  query: string;
}

export interface AssistantReply {
  id: string;
  text: string;
  bullets?: string[];
  disclaimer?: string;
  whatsappCtaLabel?: string;
  whatsappUrl?: string;
  suggestedFollowUps?: string[];
}

export const assistantConfig = {
  title: "Skinn Assist",
  subtitle: "Clinic guide · Ravet, Pune",
  notice: "Automated assistant. Not a doctor.",
  greeting:
    "Namaste! Welcome to Doctor Skinn Clinic, Ravet. I can help you explore Dr. Namrata's treatments, clinic timings, address, FAQs, or prepare a WhatsApp appointment request.",
  quickReplies: [
    { id: "qr-book", label: "Book appointment", query: "Book appointment" },
    { id: "qr-treatments", label: "Treatments", query: "What treatments do you offer?" },
    { id: "qr-hair", label: "Hair fall", query: "Hair fall treatments" },
    { id: "qr-laser", label: "Laser hair removal", query: "Tell me about laser hair removal" },
    { id: "qr-timings", label: "Timings and location", query: "Clinic timings and location" },
    { id: "qr-doctor", label: "Talk to the doctor", query: "Talk to the doctor" },
  ] satisfies AssistantQuickReply[],
} as const;

interface KnowledgeIntent {
  id: string;
  keywords: string[];
  hinglish: string[];
  reply: (query: string, userName?: string) => AssistantReply;
}

function normalizeText(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9\s/+]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** Bounded Levenshtein distance for lightweight typo tolerance */
function editDistance(a: string, b: string): number {
  if (Math.abs(a.length - b.length) > 2) return 99;
  const dp: number[] = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    let prev = dp[0];
    dp[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const temp = dp[j];
      if (a[i - 1] === b[j - 1]) {
        dp[j] = prev;
      } else {
        dp[j] = 1 + Math.min(prev, dp[j], dp[j - 1]);
      }
      prev = temp;
    }
  }
  return dp[b.length];
}

function matchesTokenOrFuzzy(words: string[], phrase: string): boolean {
  const cleanPhrase = normalizeText(phrase);
  if (!cleanPhrase) return false;
  if (cleanPhrase.includes(" ")) {
    const joined = words.join(" ");
    return joined.includes(cleanPhrase);
  }
  return words.some((word) => {
    if (word === cleanPhrase || word.includes(cleanPhrase)) return true;
    if (cleanPhrase.length >= 5 && word.length >= 4) {
      return editDistance(word, cleanPhrase) <= 1;
    }
    return false;
  });
}

function scoreIntent(words: string[], raw: string, keywords: string[], hinglish: string[]): number {
  let score = 0;
  for (const kw of keywords) {
    if (raw.includes(kw)) score += kw.includes(" ") ? 4 : 2;
    else if (matchesTokenOrFuzzy(words, kw)) score += 1.5;
  }
  for (const hw of hinglish) {
    if (raw.includes(hw)) score += 2.5;
    else if (matchesTokenOrFuzzy(words, hw)) score += 1.5;
  }
  return score;
}

const intents: KnowledgeIntent[] = [
  {
    id: "booking",
    keywords: [
      "book",
      "appointment",
      "slot",
      "consult",
      "consultation",
      "visit",
      "schedule",
      "talk to doctor",
      "talk to the doctor",
    ],
    hinglish: ["milna hai", "number lagana", "appointment chahiye", "doctor se baat"],
    reply: (query, userName) => ({
      id: "booking",
      text: `You can request an appointment with ${doctorInfo.name} directly on WhatsApp. Our clinic team in Ravet will confirm a suitable slot during ${clinicInfo.hours}.`,
      bullets: [
        `Address: ${clinicInfo.address.line1}, ${clinicInfo.address.line2}, ${clinicInfo.address.city}`,
        `Hours: ${clinicInfo.hours}`,
      ],
      whatsappCtaLabel: "Book on WhatsApp",
      whatsappUrl: buildAssistantWhatsAppUrl(query, userName),
      suggestedFollowUps: ["Timings and location", "Treatments"],
    }),
  },
  {
    id: "location-timings",
    keywords: [
      "timing",
      "timings",
      "hours",
      "open",
      "close",
      "address",
      "location",
      "where",
      "ravet",
      "map",
      "directions",
      "phone",
      "contact",
      "email",
      "sunday",
    ],
    hinglish: ["kaha hai", "kidhar", "kab khulta", "baje", "pata"],
    reply: () => ({
      id: "location-timings",
      text: `${clinicInfo.name} is located in Ravet, Pimpri-Chinchwad, Pune — easily reachable from Punawale, Wakad, and Thergaon.`,
      bullets: [
        `Address: ${clinicInfo.address.full}`,
        `Timings: ${clinicInfo.hours}`,
        `Phone / WhatsApp: ${clinicInfo.phone}`,
        `Email: ${clinicInfo.email}`,
      ],
      whatsappCtaLabel: "Message Clinic on WhatsApp",
      whatsappUrl: buildAssistantWhatsAppUrl("Clinic timings and directions"),
      suggestedFollowUps: ["Book appointment", "Talk to the doctor"],
    }),
  },
  {
    id: "pricing",
    keywords: ["price", "cost", "fee", "fees", "charge", "charges", "rate", "package", "budget"],
    hinglish: ["kitna paisa", "kharcha", "kitne ka", "rate kya"],
    reply: (query, userName) => ({
      id: "pricing",
      text: "Exact treatment charges depend on your skin or hair assessment, the area covered, and the number of sessions Dr. Namrata recommends — so fixed prices are not listed online.",
      disclaimer:
        "An in-person consultation helps you get a transparent plan with no unnecessary sessions.",
      whatsappCtaLabel: "Ask Fee Guidance on WhatsApp",
      whatsappUrl: buildAssistantWhatsAppUrl(query, userName),
      suggestedFollowUps: ["Book appointment", "Treatments"],
    }),
  },
  {
    id: "hair",
    keywords: [
      "hair",
      "hairfall",
      "hair fall",
      "hairloss",
      "hair loss",
      "thinning",
      "bald",
      "baldness",
      "dandruff",
      "scalp",
      "prp",
      "gfc",
      "fue",
      "transplant",
      "alopecia",
      "postpartum",
      "pcos",
      "pcod",
    ],
    hinglish: ["baal", "baal jhadna", "ganja", "rusy", "rusi", "baal girna"],
    reply: (query, userName) => {
      const cat = treatmentCategories.find((c) => c.id === "hair-restoration");
      return {
        id: "hair",
        text: "For hair fall and scalp concerns, Dr. Namrata conducts a scalp and root-cause assessment before suggesting a plan. Our Hair Restoration & Hairfall services include:",
        bullets: cat?.services.slice(0, 8),
        disclaimer:
          "Because shedding can stem from nutrition, stress, scalp conditions, or hormones (such as PCOD/postpartum changes), an in-person examination is needed before starting any procedure.",
        whatsappCtaLabel: "Discuss Hair Concern on WhatsApp",
        whatsappUrl: buildAssistantWhatsAppUrl(query, userName),
        suggestedFollowUps: ["How long do FUE results last?", "Book appointment"],
      };
    },
  },
  {
    id: "laser-hair-removal",
    keywords: [
      "laser hair",
      "hair removal",
      "hair reduction",
      "upper lip",
      "underarm",
      "body laser",
      "unwanted hair",
      "laser",
    ],
    hinglish: ["chaati ke baal", "chehre ke baal", "permanent hair"],
    reply: (query, userName) => ({
      id: "laser-hair-removal",
      text: "We offer Laser Hair Removal (upper lip, underarm, chin, facial, and body laser reduction) using triple-wavelength 808/755/1064 nm cooling diode technology calibrated for Indian skin.",
      bullets: [
        "Cooling-assisted sessions for minimized discomfort",
        "Helps reduce coarse regrowth and stubborn ingrown hair",
        "Patch testing and sun-protection advice provided during consultation",
      ],
      disclaimer:
        "Hair growth cycles vary from person to person, so Dr. Namrata examines hair thickness and skin tone before estimating sessions.",
      whatsappCtaLabel: "Enquire About Laser on WhatsApp",
      whatsappUrl: buildAssistantWhatsAppUrl(query, userName),
      suggestedFollowUps: ["Is laser safe for Indian skin?", "Book appointment"],
    }),
  },
  {
    id: "acne-scars",
    keywords: [
      "acne",
      "pimple",
      "pimples",
      "breakout",
      "scar",
      "scars",
      "oily",
      "sebum",
      "carbon facial",
      "rf microneedling",
      "open pores",
    ],
    hinglish: ["muhase", "fodi", "gaddhe", "keel"],
    reply: (query, userName) => {
      const cat = treatmentCategories.find((c) => c.id === "acne-scar");
      return {
        id: "acne-scars",
        text: "Active acne and post-acne scars are treated in stages — calming inflammation first, then gradually refining texture.",
        bullets: cat?.services,
        disclaimer:
          "An in-clinic skin examination is required to choose safe peels, laser settings, or microneedling without irritating your barrier.",
        whatsappCtaLabel: "Consult for Acne / Scars",
        whatsappUrl: buildAssistantWhatsAppUrl(query, userName),
        suggestedFollowUps: ["Is there downtime?", "Book appointment"],
      };
    },
  },
  {
    id: "pigmentation",
    keywords: [
      "pigmentation",
      "melasma",
      "tan",
      "tanning",
      "detan",
      "de-tan",
      "dark spots",
      "freckles",
      "dark circle",
      "dark circles",
      "perioral",
      "underarm",
      "intimate",
      "uneven tone",
    ],
    hinglish: ["dag", "daag", "dhabbe", "jhaiya", "jhaiyan", "kala pan", "aankho ke niche"],
    reply: (query, userName) => {
      const catPig = treatmentCategories.find((c) => c.id === "pigmentation");
      const catTan = treatmentCategories.find((c) => c.id === "tanning-lightening");
      const combined = [...(catPig?.services ?? []), ...(catTan?.services ?? [])];
      return {
        id: "pigmentation",
        text: "Pigmentation concerns (melasma, freckles, perioral darkening) and tanning / skin lightening are treated gently and consistently so pigment does not rebound.",
        bullets: combined.slice(0, 8),
        disclaimer:
          "Dr. Namrata checks pigment depth and triggers before recommending peels, lasers, or medical topicals. No instant or guaranteed results are promised.",
        whatsappCtaLabel: "Discuss Pigmentation on WhatsApp",
        whatsappUrl: buildAssistantWhatsAppUrl(query, userName),
        suggestedFollowUps: ["How many sessions are needed?", "Book appointment"],
      };
    },
  },
  {
    id: "bridal",
    keywords: ["bridal", "wedding", "bride", "groom", "pre-wedding", "party peel", "glow", "polishing"],
    hinglish: ["shaadi", "dulhan", "dulha", "nikhar"],
    reply: (query, userName) => {
      const cat = treatmentCategories.find((c) => c.id === "bridal-pre-wedding");
      return {
        id: "bridal",
        text: "Our Bridal & Pre-Wedding programs are tailored around your ceremony dates — ideally starting 2 to 4 months ahead, with gentle options even for shorter timelines.",
        bullets: cat?.services,
        disclaimer:
          "Every pre-wedding plan is customized after checking your skin sensitivity so there are no surprises close to the function.",
        whatsappCtaLabel: "Plan Bridal Skincare on WhatsApp",
        whatsappUrl: buildAssistantWhatsAppUrl(query, userName),
        suggestedFollowUps: ["Book appointment", "Treatments"],
      };
    },
  },
  {
    id: "dermatology",
    keywords: [
      "fungal",
      "allergy",
      "rash",
      "eczema",
      "psoriasis",
      "vitiligo",
      "urticaria",
      "rosacea",
      "wart",
      "warts",
      "mole",
      "moles",
      "corn",
      "skin tag",
      "infection",
      "itch",
      "itching",
    ],
    hinglish: ["khujli", "daad", "fungi", "massa", "safed daag", "chamdi"],
    reply: (query, userName) => {
      const cat = treatmentCategories.find((c) => c.id === "dermatology-fungal");
      return {
        id: "dermatology",
        text: "Doctor Skinn Clinic provides clinical evaluation for medical skin conditions alongside aesthetic care:",
        bullets: cat?.services,
        disclaimer:
          "I cannot diagnose rashes, infections, or growths in chat. Please visit Dr. Namrata for an accurate examination.",
        whatsappCtaLabel: "Book Dermatology Check on WhatsApp",
        whatsappUrl: buildAssistantWhatsAppUrl(query, userName),
        suggestedFollowUps: ["Timings and location", "Book appointment"],
      };
    },
  },
  {
    id: "rejuvenation",
    keywords: [
      "hydrafacial",
      "hydraglow",
      "hollywood",
      "facial",
      "anti aging",
      "anti-aging",
      "wrinkles",
      "botox",
      "filler",
      "fillers",
      "vampire",
      "biorepeel",
      "skin booster",
      "peel",
      "contouring",
      "jawline",
      "tattoo",
      "stretch mark",
      "cavitation",
    ],
    hinglish: ["jhuriyan", "chehra chamak", "skin tight"],
    reply: (query, userName) => {
      const cat = treatmentCategories.find((c) => c.id === "skin-rejuvenation");
      return {
        id: "rejuvenation",
        text: "For skin rejuvenation, hydration, and fine-line care, Dr. Namrata offers tailored clinical options after assessing skin elasticity and barrier health:",
        bullets: cat?.services,
        disclaimer:
          "Suitability for injectables, peels, or energy-based treatments is decided strictly after consultation.",
        whatsappCtaLabel: "Enquire on WhatsApp",
        whatsappUrl: buildAssistantWhatsAppUrl(query, userName),
        suggestedFollowUps: ["Is there downtime?", "Book appointment"],
      };
    },
  },
  {
    id: "doctor",
    keywords: ["doctor", "namrata", "bhosale", "qualification", "degree", "bams", "msc", "germany", "ycm", "men", "male"],
    hinglish: ["kaisi doctor", "lady doctor", "aadmi", "gents"],
    reply: () => ({
      id: "doctor",
      text: `${doctorInfo.name} is the ${doctorInfo.role} at Doctor Skinn Clinic, Ravet, bringing over 15 years of experience blending Ayurveda knowledge with Dermatology, Cosmetology & Trichology. Both women and men visit the clinic.`,
      bullets: [...doctorInfo.credentials],
      whatsappCtaLabel: "Message Clinic on WhatsApp",
      whatsappUrl: buildAssistantWhatsAppUrl("Consultation with Dr. Namrata"),
      suggestedFollowUps: ["Book appointment", "Treatments"],
    }),
  },
  {
    id: "all-treatments",
    keywords: ["treatment", "treatments", "services", "offer", "menu", "categories", "help", "what do you do"],
    hinglish: ["kya hota hai", "kya kya hai"],
    reply: () => ({
      id: "all-treatments",
      text: "Doctor Skinn Clinic covers 8 core treatment areas (45+ clinical services):",
      bullets: treatmentCategories.map((c) => `${c.title} (${c.services.length} services)`),
      whatsappCtaLabel: "Ask About a Treatment on WhatsApp",
      whatsappUrl: buildAssistantWhatsAppUrl("Treatment options enquiry"),
      suggestedFollowUps: ["Hair fall", "Laser hair removal", "Book appointment"],
    }),
  },
];

/**
 * Pure rule-based reply resolver over /content data.
 * Designed behind a single function so an LLM endpoint can replace it later without UI changes.
 */
export function getAssistantReply(
  query: string,
  userName?: string
): AssistantReply {
  const raw = normalizeText(query);
  if (!raw) {
    return {
      id: "empty",
      text: assistantConfig.greeting,
      suggestedFollowUps: ["Book appointment", "Treatments", "Timings and location"],
    };
  }

  const words = raw.split(" ");

  // Direct FAQ match check when the user asks a question matching our FAQ entries
  for (const faq of faqItems) {
    const faqNorm = normalizeText(faq.question);
    const faqWords = faqNorm.split(" ").filter((w) => w.length > 3);
    const overlap = faqWords.filter((w) => words.includes(w)).length;
    if (raw === faqNorm || (faqWords.length > 0 && overlap >= 3)) {
      return {
        id: `faq-${faq.id}`,
        text: faq.answer,
        whatsappCtaLabel: "Ask Dr. Namrata on WhatsApp",
        whatsappUrl: buildAssistantWhatsAppUrl(faq.question, userName),
        suggestedFollowUps: ["Book appointment", "Timings and location"],
      };
    }
  }

  // Score intents
  let bestIntent: KnowledgeIntent | null = null;
  let bestScore = 0;

  for (const intent of intents) {
    const s = scoreIntent(words, raw, intent.keywords, intent.hinglish);
    if (s > bestScore) {
      bestScore = s;
      bestIntent = intent;
    }
  }

  if (bestIntent && bestScore >= 1.5) {
    return bestIntent.reply(query, userName);
  }

  // Fallback: never invent answers or diagnose
  return {
    id: "fallback",
    text: "I can share general information about our 7 skin, hair, and laser categories, clinic timings, and directions in Ravet. For specific skin or scalp concerns, Dr. Namrata assesses each case in person before advising treatment.",
    disclaimer:
      "Would you like to send your concern directly to our clinic on WhatsApp?",
    whatsappCtaLabel: "Continue on WhatsApp",
    whatsappUrl: buildAssistantWhatsAppUrl(query, userName),
    suggestedFollowUps: ["Treatments", "Timings and location", "Book appointment"],
  };
}
