import type { Metadata } from "next";
import { SITE_NAME } from "@/config/site";

/** Per-page metadata with canonical + OG + Twitter (docs/07). */
export function pageMeta({ title, description, path, og }: { title: string; description: string; path: string; og: string }): Metadata {
  const images = [{ url: `/og/${og}.png`, width: 1200, height: 630, alt: title }];
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: SITE_NAME, type: "website", locale: "en_AE", images },
    twitter: { card: "summary_large_image", title, description, images },
    robots: { index: true, follow: true },
  };
}
