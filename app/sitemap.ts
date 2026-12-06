import type { MetadataRoute } from "next";
import { clinicInfo } from "@/content/clinic";

const routes = [
  { path: "", priority: 1.0, changeFrequency: "weekly" as const },
  { path: "/about", priority: 0.85, changeFrequency: "monthly" as const },
  { path: "/treatments", priority: 0.95, changeFrequency: "weekly" as const },
  { path: "/results", priority: 0.85, changeFrequency: "weekly" as const },
  { path: "/why-choose-us", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/reviews", priority: 0.85, changeFrequency: "weekly" as const },
  { path: "/faq", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/contact", priority: 0.9, changeFrequency: "monthly" as const },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-05T00:00:00.000Z");
  return routes.map((route) => ({
    url: `${clinicInfo.domain}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
