import type { MetadataRoute } from "next";
import { prisma } from "@/lib/prisma";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticPaths = [
    "",
    "/search",
    "/post/new",
    "/how-to-use",
    "/pricing",
    "/contact",
    "/terms",
    "/privacy",
  ];

  const listings = await prisma.listing.findMany({
    where: { status: { not: "CLOSED" } },
    select: { id: true, updatedAt: true },
    orderBy: { createdAt: "desc" },
    take: 500,
  });

  return [
    ...staticPaths.map((path) => ({
      url: `${siteUrl}${path}`,
      lastModified: new Date(),
    })),
    ...listings.map((listing) => ({
      url: `${siteUrl}/listings/${listing.id}`,
      lastModified: listing.updatedAt,
    })),
  ];
}
