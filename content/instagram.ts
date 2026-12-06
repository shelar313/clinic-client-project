import { clinicInfo } from "./clinic";
import { clinicImages } from "./images";

export interface InstagramHighlight {
  id: string;
  title: string;
  icon: "clinic" | "skin" | "hair" | "laser" | "bridal";
  image: string | null;
  url: string;
}

export interface InstagramPost {
  id: string;
  title: string;
  tag: string;
  isReel: boolean;
  image: string | null;
  url: string;
  embedUrl: string;
}

export const instagramProfile = {
  handle: "doctor_skinn_clinic",
  bio: "Skin · Hair · Laser · Dr. Namrata Y. Bhosale · Ravet, Pune",
  url: clinicInfo.instagramUrl,
} as const;

export const instagramHighlights: InstagramHighlight[] = [
  {
    id: "hl-1",
    title: "Clinic & Care",
    icon: "clinic",
    image: clinicImages.instagram.highlights.clinic,
    url: "https://www.instagram.com/stories/highlights/17891367516148094/",
  },
  {
    id: "hl-2",
    title: "Treatments",
    icon: "skin",
    image: clinicImages.instagram.highlights.skin,
    url: "https://www.instagram.com/stories/highlights/18075864679928233/",
  },
  {
    id: "hl-3",
    title: "Hair & PRP",
    icon: "hair",
    image: clinicImages.instagram.highlights.hair,
    url: clinicInfo.instagramUrl,
  },
  {
    id: "hl-4",
    title: "Laser Care",
    icon: "laser",
    image: clinicImages.instagram.highlights.laser,
    url: clinicInfo.instagramUrl,
  },
  {
    id: "hl-5",
    title: "Bridal Glow",
    icon: "bridal",
    image: clinicImages.instagram.highlights.bridal,
    url: clinicInfo.instagramUrl,
  },
];

/**
 * Official Instagram Reel URLs + embed URLs for Doctor Skinn Clinic.
 * Optional: drop local cover thumbnails in /public/images/instagram/ and set them in /content/images.ts
 * to override the embedded player with static cover images.
 */
export const instagramPosts: InstagramPost[] = [
  {
    id: "reel-1",
    title: "Doctor Skinn Clinic Reel 1",
    tag: "Skin & Laser",
    isReel: true,
    image: clinicImages.instagram.posts.post1,
    url: "https://www.instagram.com/reel/DLg6-gbpaAR/",
    embedUrl: "https://www.instagram.com/reel/DLg6-gbpaAR/embed/",
  },
  {
    id: "reel-2",
    title: "Doctor Skinn Clinic Reel 2",
    tag: "Hair Care",
    isReel: true,
    image: clinicImages.instagram.posts.post2,
    url: "https://www.instagram.com/reel/DMuhMvLNXn1/",
    embedUrl: "https://www.instagram.com/reel/DMuhMvLNXn1/embed/",
  },
  {
    id: "reel-3",
    title: "Doctor Skinn Clinic Reel 3",
    tag: "Skincare Tips",
    isReel: true,
    image: clinicImages.instagram.posts.post3,
    url: "https://www.instagram.com/reel/DbvWGfzpz39/",
    embedUrl: "https://www.instagram.com/reel/DbvWGfzpz39/embed/",
  },
  {
    id: "reel-4",
    title: "Doctor Skinn Clinic Reel 4",
    tag: "Aesthetics",
    isReel: true,
    image: clinicImages.instagram.posts.post4,
    url: "https://www.instagram.com/reel/Dc0_UantS-5/",
    embedUrl: "https://www.instagram.com/reel/Dc0_UantS-5/embed/",
  },
  {
    id: "reel-5",
    title: "Doctor Skinn Clinic Reel 5",
    tag: "Ravet Clinic",
    isReel: true,
    image: clinicImages.instagram.posts.post5,
    url: "https://www.instagram.com/reel/DM2HE8CN5Zc/",
    embedUrl: "https://www.instagram.com/reel/DM2HE8CN5Zc/embed/",
  },
];
