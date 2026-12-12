import type { Metadata } from "next";
import { site } from "@/data/portfolio";

export const siteUrl = "https://chiamakaprosper-v1.vercel.app";

/** Title, description and share preview for an inner page. */
export function pageMetadata(title: string, description: string, path: string, image = "/opengraph-image"): Metadata {
  const shareTitle = `${title} | ${site.name}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: shareTitle,
      description,
      url: path,
      siteName: site.name,
      type: "website",
      locale: "en_NG",
      images: [image],
    },
    twitter: { card: "summary_large_image", title: shareTitle, description, images: [image] },
  };
}
