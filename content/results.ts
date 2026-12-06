import { clinicImages } from "./images";

export type ResultFilterCategory =
  | "All"
  | "Laser Hair Removal"
  | "Dermatology";

export interface ResultCase {
  id: string;
  category: Exclude<ResultFilterCategory, "All">;
  title: string;
  sessionLabel: string;
  note: string;
  beforeImage: string;
  afterImage: string;
  beforeAlt: string;
  afterAlt: string;
}

export const resultFilterCategories: ResultFilterCategory[] = [
  "All",
  "Laser Hair Removal",
  "Dermatology",
];

export const resultsDisclaimer =
  "Results may vary from person to person. Clinical images shared with patient consent.";

export const resultCases: ResultCase[] = [
  {
    id: "lhr-chin-neck",
    category: "Laser Hair Removal",
    title: "Laser Hair Reduction — Chin & Neck",
    sessionLabel: "Triple-wavelength diode LHR sessions",
    note: "Marked treatment zone before sessions vs. smoother, finer skin after therapy.",
    beforeImage: clinicImages.results.lhrNeck.beforeSrc,
    afterImage: clinicImages.results.lhrNeck.afterSrc,
    beforeAlt: clinicImages.results.lhrNeck.beforeAlt,
    afterAlt: clinicImages.results.lhrNeck.afterAlt,
  },
  {
    id: "lhr-chin-density",
    category: "Laser Hair Removal",
    title: "Laser Hair Reduction — Chin Density",
    sessionLabel: "Progressive LHR therapy",
    note: "Noticeable reduction in coarse chin hair regrowth with cooling comfort.",
    beforeImage: clinicImages.results.lhrChinDensity.beforeSrc,
    afterImage: clinicImages.results.lhrChinDensity.afterSrc,
    beforeAlt: clinicImages.results.lhrChinDensity.beforeAlt,
    afterAlt: clinicImages.results.lhrChinDensity.afterAlt,
  },
  {
    id: "ingrowth-reduction-lhr",
    category: "Laser Hair Removal",
    title: "Ingrowth Reduction by LHR",
    sessionLabel: "Ingrown hair & bump reduction",
    note: "Calming recurrent chin ingrowths and follicular bumps through laser reduction.",
    beforeImage: clinicImages.results.ingrowthLhr.beforeSrc,
    afterImage: clinicImages.results.ingrowthLhr.afterSrc,
    beforeAlt: clinicImages.results.ingrowthLhr.beforeAlt,
    afterAlt: clinicImages.results.ingrowthLhr.afterAlt,
  },
  {
    id: "viral-warts-removal",
    category: "Dermatology",
    title: "Viral Warts Removal",
    sessionLabel: "Clinical RF cautery removal",
    note: "Clean, targeted wart removal on the chin with minimal surrounding skin trauma.",
    beforeImage: clinicImages.results.wartsRemoval.beforeSrc,
    afterImage: clinicImages.results.wartsRemoval.afterSrc,
    beforeAlt: clinicImages.results.wartsRemoval.beforeAlt,
    afterAlt: clinicImages.results.wartsRemoval.afterAlt,
  },
];
