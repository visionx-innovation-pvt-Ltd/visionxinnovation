import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl();
  const routes = [
    "",
    "/about",
    "/services",
    "/services/ai",
    "/services/software",
    "/services/mobile",
    "/services/smart-tech",
    "/products",
    "/portfolio",
    "/process",
    "/contact",
    "/start-project",
    "/book-consultation",
    "/login",
    "/privacy-policy",
    "/terms",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
