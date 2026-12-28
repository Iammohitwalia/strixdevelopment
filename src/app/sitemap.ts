import type { MetadataRoute } from "next";
import { siteUrl } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/about", "/services", "/work", "/team", "/careers", "/contact", "/faq", "/privacy-policy", "/terms-and-condition"];
  return paths.map((path) => ({ url: `${siteUrl}${path}` }));
}
