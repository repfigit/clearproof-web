import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://www.clearproof.world/" },
    { url: "https://www.clearproof.world/privacy" },
    { url: "https://www.clearproof.world/terms" },
  ];
}
