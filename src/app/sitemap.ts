import type { MetadataRoute } from "next";
import { empresa } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const agora = new Date();

  return [
    {
      url: empresa.dominio,
      lastModified: agora,
      changeFrequency: "weekly",
      priority: 1,
      alternates: { languages: { "pt-BR": empresa.dominio } },
    },
    {
      url: `${empresa.dominio}/politica-de-privacidade`,
      lastModified: agora,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
