import type { MetadataRoute } from "next";
import { siteContent } from "@/data/content";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = siteContent.brand.siteUrl.replace(/\/$/, "");

  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
