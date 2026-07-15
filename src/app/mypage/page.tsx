import type { Metadata } from "next";
import { redirect } from "next/navigation";
import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { MypageNav } from "@/components/mypage/MypageNav";

export const metadata: Metadata = {
  title: "マイページ",
};

export default async function MypagePage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login?redirect=/mypage");

  const [postCount, favoriteCount, chatCount] = await Promise.all([
    prisma.listing.count({ where: { userId: user.id } }),
    prisma.favorite.count({ where: { userId: user.id } }),
    prisma.chatRoom.count({ where: { OR: [{ posterId: user.id }, { requesterId: user.id }] } }),
  ]);

  return (
    <Container className="py-10">
      <h1 className="mb-2 text-2xl font-black text-slate-900">マイページ</h1>
      <p className="mb-6 text-slate-500">
        こんにちは、{user.companyName || user.name} さん
      </p>

      <div className="mb-8">
        <MypageNav />
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <p className="text-sm font-bold text-slate-500">投稿数</p>
          <p className="mt-2 text-3xl font-black text-brand-700">{postCount}</p>
          <Link href="/mypage/posts" className="mt-3 inline-block text-sm font-bold text-brand-700 underline">
            投稿を管理する
          </Link>
        </Card>
        <Card>
          <p className="text-sm font-bold text-slate-500">お気に入り</p>
          <p className="mt-2 text-3xl font-black text-brand-700">{favoriteCount}</p>
          <Link href="/mypage/favorites" className="mt-3 inline-block text-sm font-bold text-brand-700 underline">
            お気に入りを見る
          </Link>
        </Card>
        <Card>
          <p className="text-sm font-bold text-slate-500">チャット</p>
          <p className="mt-2 text-3xl font-black text-brand-700">{chatCount}</p>
          <Link href="/chat" className="mt-3 inline-block text-sm font-bold text-brand-700 underline">
            チャットを見る
          </Link>
        </Card>
      </div>

      <Card className="mt-6 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-black text-slate-900">新しく残土を出す</h2>
          <p className="mt-1 text-sm text-slate-500">現場の残土情報を登録しましょう</p>
        </div>
        <Button href="/post/new" size="lg">
          残土を出す
        </Button>
      </Card>
    </Container>
  );
}
