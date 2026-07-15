import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { Container } from "@/components/ui/Container";
import { MypageNav } from "@/components/mypage/MypageNav";
import { ProfileForm } from "@/components/mypage/ProfileForm";

export const metadata: Metadata = {
  title: "プロフィール変更",
};

export default async function MypageProfilePage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login?redirect=/mypage/profile");

  return (
    <Container className="py-10">
      <h1 className="mb-6 text-2xl font-black text-slate-900">プロフィール変更</h1>
      <div className="mb-8">
        <MypageNav />
      </div>
      <ProfileForm />
    </Container>
  );
}
