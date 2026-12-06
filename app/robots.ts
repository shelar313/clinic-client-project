import type { MetadataRoute } from "next";
import { clinicInfo } from "@/content/clinic";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${clinicInfo.domain}/sitemap.xml`,
  };
}
