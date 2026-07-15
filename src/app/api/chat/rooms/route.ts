import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "ログインが必要です" }, { status: 401 });
  }

  const rooms = await prisma.chatRoom.findMany({
    where: { OR: [{ posterId: user.id }, { requesterId: user.id }] },
    orderBy: { createdAt: "desc" },
    include: {
      listing: {
        select: {
          id: true,
          title: true,
          status: true,
          photos: { orderBy: { order: "asc" }, take: 1 },
        },
      },
      poster: { select: { id: true, name: true, companyName: true } },
      requester: { select: { id: true, name: true, companyName: true } },
      messages: { orderBy: { createdAt: "desc" }, take: 1 },
    },
  });

  return NextResponse.json({ rooms });
}

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "ログインが必要です" }, { status: 401 });
  }

  const body = await req.json().catch(() => null);
  const listingId = body?.listingId;
  if (typeof listingId !== "string") {
    return NextResponse.json({ error: "不正なリクエストです" }, { status: 400 });
  }

  const listing = await prisma.listing.findUnique({ where: { id: listingId } });
  if (!listing) {
    return NextResponse.json({ error: "投稿が見つかりません" }, { status: 404 });
  }
  if (listing.userId === user.id) {
    return NextResponse.json(
      { error: "自分の投稿にはチャットできません" },
      { status: 400 }
    );
  }

  const room = await prisma.chatRoom.upsert({
    where: { listingId_requesterId: { listingId, requesterId: user.id } },
    update: {},
    create: { listingId, posterId: listing.userId, requesterId: user.id },
  });

  return NextResponse.json({ room });
}
