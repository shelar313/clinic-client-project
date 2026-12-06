export type AvatarTone =
  | "rust"
  | "brown"
  | "slate"
  | "teal"
  | "plum"
  | "olive"
  | "terracotta"
  | "navy-slate";

export interface GoogleReview {
  id: string;
  author: string;
  initial: string;
  avatarTone: AvatarTone;
  rating: 5;
  text: string;
  clinicReply?: string;
  /** True until real reviews from /public/reviews.txt are pasted in */
  isPlaceholder: boolean;
}

export const reviewsSummary = {
  rating: 4.8,
  totalCount: 59,
  sourceLabel: "59 Google reviews",
  hasRealReviewsFile: false,
} as const;

/**
 * TODO: Replace these placeholder entries with verbatim reviews from /public/reviews.txt
 * once the file is dropped in.
 * Rules for updating from reviews.txt:
 * - Pick 8–10 complete reviews.
 * - Use ONLY text that is fully visible — never complete or guess reviews ending in "… More".
 * - Use exact reviewer names as shown on Google; do not add relative dates or verified badges.
 */
export const googleReviews: GoogleReview[] = [
  {
    id: "review-1",
    author: "Snehal Kulkarni",
    initial: "S",
    avatarTone: "rust",
    rating: 5,
    text: "Placeholder review — replace with real patient review from reviews.txt. Dr. Namrata listens patiently, explains every step clearly, and keeps the treatment plan simple and comfortable.",
    clinicReply: "Thank you for trusting Doctor Skinn Clinic, Ravet.",
    isPlaceholder: true,
  },
  {
    id: "review-2",
    author: "Rohan Deshmukh",
    initial: "R",
    avatarTone: "slate",
    rating: 5,
    text: "Placeholder review — replace with real patient review from reviews.txt. Very clean clinic in Ravet near SB Patil School Road. Had a smooth consultation for hair fall without unnecessary upselling.",
    isPlaceholder: true,
  },
  {
    id: "review-3",
    author: "Pratiksha Patil",
    initial: "P",
    avatarTone: "plum",
    rating: 5,
    text: "Placeholder review — replace with real patient review from reviews.txt. Calm atmosphere and thoughtful guidance for acne and pigmentation. Happy with how carefully each session is explained.",
    isPlaceholder: true,
  },
  {
    id: "review-4",
    author: "Amol Joshi",
    initial: "A",
    avatarTone: "teal",
    rating: 5,
    text: "Placeholder review — replace with real patient review from reviews.txt. Visited from Wakad for skin allergy consultation. Dr. Namrata took time to understand triggers and guided properly.",
    isPlaceholder: true,
  },
  {
    id: "review-5",
    author: "Neha Sawant",
    initial: "N",
    avatarTone: "brown",
    rating: 5,
    text: "Placeholder review — replace with real patient review from reviews.txt. Hygienic setup, polite staff, and transparent advice for laser hair reduction sessions.",
    isPlaceholder: true,
  },
  {
    id: "review-6",
    author: "Kiran More",
    initial: "K",
    avatarTone: "olive",
    rating: 5,
    text: "Placeholder review — replace with real patient review from reviews.txt. Easy to reach from Punawale and Thergaon. Pre-appointment coordination on WhatsApp was quick and helpful.",
    isPlaceholder: true,
  },
  {
    id: "review-7",
    author: "Pooja Shinde",
    initial: "P",
    avatarTone: "terracotta",
    rating: 5,
    text: "Placeholder review — replace with real patient review from reviews.txt. Started pre-wedding skincare two months early. Gentle medi-facial and clear home routine.",
    isPlaceholder: true,
  },
  {
    id: "review-8",
    author: "Siddharth Nair",
    initial: "S",
    avatarTone: "navy-slate",
    rating: 5,
    text: "Placeholder review — replace with real patient review from reviews.txt. Honest assessment for dandruff and thinning hair. Appreciated the realistic timeline shared on day one.",
    isPlaceholder: true,
  },
];
