import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "プライバシーポリシー",
};

export default function PrivacyPage() {
  return (
    <Container className="py-10">
      <h1 className="mb-8 text-2xl font-black text-slate-900 sm:text-3xl">
        プライバシーポリシー
      </h1>
      <Card className="space-y-6 text-sm leading-relaxed text-slate-600">
        <section>
          <h2 className="text-base font-black text-slate-900">個人情報の取得</h2>
          <p className="mt-2">
            本サービスでは、会員登録時にお名前・会社名・メールアドレス・電話番号などの
            個人情報をお預かりします。
          </p>
        </section>
        <section>
          <h2 className="text-base font-black text-slate-900">個人情報の利用目的</h2>
          <p className="mt-2">
            取得した個人情報は、本サービスの提供、本人確認、お問い合わせへの対応、
            利用者間のマッチング・連絡のために利用します。
          </p>
        </section>
        <section>
          <h2 className="text-base font-black text-slate-900">第三者提供</h2>
          <p className="mt-2">
            法令に基づく場合を除き、ご本人の同意なく個人情報を第三者に提供することはありません。
          </p>
        </section>
      </Card>
    </Container>
  );
}
