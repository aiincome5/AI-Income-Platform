import { Suspense } from "react";
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SearchClient } from "@/components/listing/SearchClient";

export const metadata: Metadata = {
  title: "残土を探す",
  description:
    "沖縄県内の残土情報を市町村・数量・土質から検索できます。盛土・埋戻し・造成用の土をお探しの方はこちら。",
};

export default function SearchPage() {
  return (
    <Container className="py-10">
      <div className="mb-8">
        <h1 className="text-2xl font-black text-slate-900 sm:text-3xl">
          残土を探す
        </h1>
        <p className="mt-2 text-slate-500">
          エリア・数量・土質から、欲しい残土を検索できます。
        </p>
      </div>
      <Suspense fallback={<div className="text-slate-400">読み込み中...</div>}>
        <SearchClient />
      </Suspense>
    </Container>
  );
}
