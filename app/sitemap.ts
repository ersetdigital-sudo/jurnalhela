import type { MetadataRoute } from "next";
import { URL_SITUS } from "@/lib/situs";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${URL_SITUS}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${URL_SITUS}/privasi`, changeFrequency: "yearly", priority: 0.3 },
  ];
}
