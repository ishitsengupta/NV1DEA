import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://nv1dea.vercel.app";

  return [
    {
      url: base,
      lastModified: new Date(),
    },
    {
      url: `${base}/login`,
      lastModified: new Date(),
    },
  ];
}