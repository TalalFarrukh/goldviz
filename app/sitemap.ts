import type { MetadataRoute } from "next";
import { TOURS } from "@/data/tours";
import { livePackages } from "@/data/packages";
import { SITE } from "@/lib/site";

type Entry = MetadataRoute.Sitemap[number];

const route = (
  path: string,
  priority: number,
  changeFrequency: Entry["changeFrequency"] = "monthly"
): Entry => ({
  url: `${SITE.url}${path}`,
  lastModified: new Date(),
  changeFrequency,
  priority,
});

export const revalidate = 3600;

export default function sitemap(): MetadataRoute.Sitemap {
  const packages = livePackages();
  return [
    route("", 1, "weekly"),
    route("/services/umrah", 0.9),
    route("/services/honeymoon", 0.9),
    route("/services/holiday-tours", 0.9),
    route("/services/visa-consultancy", 0.9),
    route("/services/air-tickets", 0.8),
    route("/services/hotels", 0.8),
    route("/services/travel-insurance", 0.8),
    ...TOURS.map((tour) => route(`/services/holiday-tours/${tour.slug}`, 0.8)),
    ...(packages.length > 0
      ? [route("/packages", 0.9, "weekly"), ...packages.map((p) => route(`/packages/${p.slug}`, 0.8, "weekly"))]
      : []),
  ];
}
