import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://timematterdigitalfinance.com";
  return [
    { url: `${baseUrl}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/apply`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/join-us`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${baseUrl}/privacy-policy`, changeFrequency: "yearly", priority: 0.4 },
    { url: `${baseUrl}/terms`, changeFrequency: "yearly", priority: 0.4 },
    { url: `${baseUrl}/grievance`, changeFrequency: "yearly", priority: 0.4 },
  ];
}
