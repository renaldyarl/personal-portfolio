import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

// Situs one-page: hanya root yang merupakan halaman asli (nav lain anchor).
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: site.url,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
