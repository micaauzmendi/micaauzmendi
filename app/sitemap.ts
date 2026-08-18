import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    // /proyectos + /en/proyectos están ocultos por ahora (redirigen al home).
    { url: SITE_URL, lastModified, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/en`, lastModified, changeFrequency: "monthly", priority: 0.9 },
  ];
}
