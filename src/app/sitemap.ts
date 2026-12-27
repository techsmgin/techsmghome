import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/siteConfig";
import { caseStudies } from "@/data/caseStudiesData";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const showcaseImages = [
    `${siteConfig.url}/images/techsmg-logo.png`,
    `${siteConfig.url}/images/hero-studio-showcase.jpg`,
    ...caseStudies.map((cs) => `${siteConfig.url}${cs.image}`),
  ];

  return [
    {
      url: `${siteConfig.url}/`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
      images: showcaseImages,
    },
  ];
}
