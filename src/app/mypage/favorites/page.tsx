import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { Container } from "@/components/ui/Container";
import { MypageNav } from "@/components/mypage/MypageNav";
import { FavoriteList } from "@/components/mypage/FavoriteList";

export const metadata: Metadata = {
  title: "お気に入り",
};

export default async function MypageFavoritesPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login?redirect=/mypage/favorites");

  return (
    <Container className="py-10">
      <h1 className="mb-6 text-2xl font-black text-slate-900">お気に入り</h1>
      <div className="mb-8">
        <MypageNav />
      </div>
      <FavoriteList />
    </Container>
  );
}
