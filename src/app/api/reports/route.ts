import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { reportSchema } from "@/lib/validation";

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "ログインが必要です" }, { status: 401 });
  }

  const body = await req.json().catch(() => null);
  const parsed = reportSchema.safeParse(body);
  const listingId = body?.listingId;

  if (!parsed.success || typeof listingId !== "string") {
    return NextResponse.json(
      { error: parsed.success ? "不正なリクエストです" : parsed.error.issues[0]?.message },
      { status: 400 }
    );
  }

  const listing = await prisma.listing.findUnique({ where: { id: listingId } });
  if (!listing) {
    return NextResponse.json({ error: "投稿が見つかりません" }, { status: 404 });
  }

  await prisma.report.create({
    data: { listingId, reporterId: user.id, reason: parsed.data.reason },
  });

  return NextResponse.json({ ok: true });
}
