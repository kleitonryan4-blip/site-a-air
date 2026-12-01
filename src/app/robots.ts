import type { MetadataRoute } from "next";
import { empresa } from "@/config/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/*.json$"],
      },
    ],
    sitemap: `${empresa.dominio}/sitemap.xml`,
  };
}
