import type { MetadataRoute } from "next";
import { CALCS, SITE } from "@/lib/site";
import { PROGRAM_LIST } from "@/lib/programs";

const BASE = SITE.url;

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date("2026-12-15T00:00:00+09:00");
  const url = (path: string, priority: number, changeFrequency: "daily" | "weekly" | "monthly" | "yearly") => ({
    url: `${BASE}${path}`,
    lastModified: now,
    changeFrequency,
    priority,
  });

  return [
    url("/", 1, "weekly"),
    url("/real-estate", 0.9, "monthly"),
    url("/subsidy", 0.9, "weekly"),
    url("/finance", 0.9, "monthly"),
    ...CALCS.map((c) => url(c.path, 0.8, "monthly")),
    url("/subsidy/refund-guide", 0.8, "monthly"),
    url("/subsidy/calendar-2027", 0.8, "monthly"),
    ...PROGRAM_LIST.map((p) => url(`/subsidy/${p.slug}`, 0.6, "monthly")),
    url("/about", 0.4, "yearly"),
    url("/privacy", 0.3, "yearly"),
    url("/terms", 0.3, "yearly"),
  ];
}
