import type { MetadataRoute } from "next";
import { pages } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://msdpublicschoolsidki.in";
  const paths = ["", ...pages.map((p) => `/${p.path}/`), "/mandatory-public-disclosure/", "/contact-us/"];
  return [...new Set(paths)].map((path) => ({
    url: `${base}${path}`,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
