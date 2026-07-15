import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "ログインが必要です" }, { status: 401 });
  }

  const room = await prisma.chatRoom.findUnique({
    where: { id },
    include: {
      listing: {
        select: {
          id: true,
          title: true,
          status: true,
          quantity: true,
          soilType: true,
          municipality: true,
          photos: { orderBy: { order: "asc" }, take: 1 },
        },
      },
      poster: { select: { id: true, name: true, companyName: true } },
      requester: { select: { id: true, name: true, companyName: true } },
    },
  });

  if (!room) {
    return NextResponse.json({ error: "チャットルームが見つかりません" }, { status: 404 });
  }
  if (room.posterId !== user.id && room.requesterId !== user.id) {
    return NextResponse.json({ error: "権限がありません" }, { status: 403 });
  }

  return NextResponse.json({ room });
}
