import type { MetadataRoute } from "next";
import { navLinks, projects } from "@/data/portfolio";
import { siteUrl } from "@/lib/metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  return [...navLinks.map(({ href }) => href), ...projects.map(({ slug }) => `/projects/${slug}`)].map((path) => ({
    url: new URL(path, siteUrl).href,
  }));
}
