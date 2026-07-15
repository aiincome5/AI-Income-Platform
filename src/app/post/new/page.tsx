import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { Container } from "@/components/ui/Container";
import { PostForm } from "@/components/listing/PostForm";

export const metadata: Metadata = {
  title: "残土を出す",
};

export default async function NewPostPage() {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login?redirect=/post/new");
  }

  return (
    <Container className="max-w-3xl py-10">
      <div className="mb-8">
        <h1 className="text-2xl font-black text-slate-900 sm:text-3xl">
          残土を出す
        </h1>
        <p className="mt-2 text-slate-500">
          現場の残土情報を登録して、欲しい人とマッチングしましょう。
        </p>
      </div>
      <PostForm />
    </Container>
  );
}
