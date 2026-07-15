import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { listingSchema } from "@/lib/validation";
import type { Prisma, SoilType } from "@/generated/prisma";

const VALID_SOIL_TYPES: SoilType[] = [
  "AKATSUCHI",
  "MASATSUCHI",
  "NENDO",
  "ISHIMAJIRI",
  "OTHER",
];

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const municipality = searchParams.get("municipality");
  const soilType = searchParams.get("soilType");
  const minQuantity = searchParams.get("minQuantity");
  const maxQuantity = searchParams.get("maxQuantity");
  const sort = searchParams.get("sort") ?? "newest";
  const limit = Math.min(Number(searchParams.get("limit") ?? 24) || 24, 60);
  const cursor = searchParams.get("cursor");

  const where: Prisma.ListingWhereInput = {
    status: { not: "CLOSED" },
  };
  if (municipality) where.municipality = municipality;
  if (soilType && VALID_SOIL_TYPES.includes(soilType as SoilType)) {
    where.soilType = soilType as SoilType;
  }
  if (minQuantity || maxQuantity) {
    where.quantity = {
      ...(minQuantity ? { gte: Number(minQuantity) } : {}),
      ...(maxQuantity ? { lte: Number(maxQuantity) } : {}),
    };
  }

  const listings = await prisma.listing.findMany({
    where,
    orderBy:
      sort === "quantity_desc"
        ? { quantity: "desc" }
        : sort === "quantity_asc"
          ? { quantity: "asc" }
          : { createdAt: "desc" },
    take: limit + 1,
    ...(cursor ? { cursor: { id: cursor }, skip: 1 } : {}),
    include: {
      photos: { orderBy: { order: "asc" }, take: 1 },
      user: { select: { id: true, name: true, companyName: true } },
    },
  });

  const hasMore = listings.length > limit;
  const items = hasMore ? listings.slice(0, limit) : listings;

  return NextResponse.json({
    items,
    nextCursor: hasMore ? items[items.length - 1].id : null,
  });
}

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "ログインが必要です" }, { status: 401 });
  }

  const body = await req.json().catch(() => null);
  const parsed = listingSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "入力内容を確認してください" },
      { status: 400 }
    );
  }

  const { title, address, lat, lng, municipality, quantity, soilType, memo, deadline, photoUrls } =
    parsed.data;

  const listing = await prisma.listing.create({
    data: {
      userId: user.id,
      title,
      address,
      lat: lat ?? null,
      lng: lng ?? null,
      municipality: municipality || null,
      quantity,
      soilType,
      memo: memo || null,
      deadline: deadline ? new Date(deadline) : null,
      photos: {
        create: (photoUrls ?? []).map((url, index) => ({ url, order: index })),
      },
    },
    include: { photos: true },
  });

  return NextResponse.json({ listing }, { status: 201 });
}
