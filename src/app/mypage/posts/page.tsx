import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { Container } from "@/components/ui/Container";
import { MypageNav } from "@/components/mypage/MypageNav";
import { PostManageList } from "@/components/mypage/PostManageList";

export const metadata: Metadata = {
  title: "投稿管理",
};

export default async function MypagePostsPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login?redirect=/mypage/posts");

  return (
    <Container className="py-10">
      <h1 className="mb-6 text-2xl font-black text-slate-900">投稿管理</h1>
      <div className="mb-8">
        <MypageNav />
      </div>
      <PostManageList />
    </Container>
  );
}
