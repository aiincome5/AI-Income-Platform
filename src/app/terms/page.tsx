import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "利用規約",
};

export default function TermsPage() {
  return (
    <Container className="py-10">
      <h1 className="mb-8 text-2xl font-black text-slate-900 sm:text-3xl">利用規約</h1>
      <Card className="prose max-w-none space-y-6 text-sm leading-relaxed text-slate-600">
        <section>
          <h2 className="text-base font-black text-slate-900">第1条（適用）</h2>
          <p className="mt-2">
            本規約は、残土BANK OKINAWA（以下「本サービス」）の利用に関する条件を定めるものです。
            登録ユーザーの皆さまには、本規約に従って本サービスをご利用いただきます。
          </p>
        </section>
        <section>
          <h2 className="text-base font-black text-slate-900">第2条（禁止事項）</h2>
          <p className="mt-2">
            虚偽の情報の投稿、産業廃棄物の混入した残土の投稿、法令に違反する行為、
            その他運営が不適切と判断する行為を禁止します。
          </p>
        </section>
        <section>
          <h2 className="text-base font-black text-slate-900">第3条（免責事項）</h2>
          <p className="mt-2">
            本サービスは、投稿者・利用者間のマッチングの場を提供するものであり、
            残土の品質・搬出・受け渡しに関するトラブルについて運営は責任を負いません。
            当事者間で十分にご確認の上ご利用ください。
          </p>
        </section>
      </Card>
    </Container>
  );
}
