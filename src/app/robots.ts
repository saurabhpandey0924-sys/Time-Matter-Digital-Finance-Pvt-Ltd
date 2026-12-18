import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/apply", "/join-us", "/privacy-policy", "/terms", "/grievance"],
        disallow: ["/admin", "/agent", "/customer", "/login"],
      },
    ],
    sitemap: "https://timematterdigitalfinance.com/sitemap.xml",
  };
}
