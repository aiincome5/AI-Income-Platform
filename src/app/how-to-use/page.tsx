import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "使い方",
  description: "残土BANK OKINAWAの使い方をご紹介します。残土を出したい方・欲しい方それぞれの流れを解説。",
};

const outSteps = [
  { title: "無料会員登録", desc: "お名前・会社名・メールアドレスを登録するだけ、1分で完了します。" },
  { title: "残土情報を投稿", desc: "現場住所、数量、土質、写真などを入力して投稿します。地図で正確な場所を指定できます。" },
  { title: "チャットで相談", desc: "興味を持った方からチャットが届きます。搬出日程や条件をすり合わせましょう。" },
  { title: "現地で受け渡し", desc: "条件が合意できたら現地で残土を受け渡し。投稿のステータスを「成約済み」に更新しましょう。" },
];

const inSteps = [
  { title: "無料会員登録", desc: "お名前・会社名・メールアドレスを登録するだけ、1分で完了します。" },
  { title: "残土を検索", desc: "地図やエリア、数量、土質から欲しい残土を探せます。" },
  { title: "投稿者にチャット", desc: "気になる投稿があれば、投稿者に直接チャットで問い合わせできます。" },
  { title: "受け取り", desc: "日程を調整して現地で受け取りましょう。処分費用をかけずに土が手に入ります。" },
];

function StepList({ steps }: { steps: { title: string; desc: string }[] }) {
  return (
    <ol className="space-y-4">
      {steps.map((s, i) => (
        <li key={s.title} className="flex gap-4">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-600 text-sm font-black text-white">
            {i + 1}
          </span>
          <div>
            <p className="font-black text-slate-900">{s.title}</p>
            <p className="mt-1 text-sm leading-relaxed text-slate-500">{s.desc}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export default function HowToUsePage() {
  return (
    <Container className="py-10">
      <h1 className="mb-2 text-2xl font-black text-slate-900 sm:text-3xl">使い方</h1>
      <p className="mb-10 text-slate-500">
        残土BANK OKINAWAは、残土を出したい方と欲しい方をつなぐシンプルなサービスです。
      </p>

      <div className="grid gap-8 lg:grid-cols-2">
        <Card>
          <h2 className="text-lg font-black text-brand-700">残土を出したい方</h2>
          <div className="mt-6">
            <StepList steps={outSteps} />
          </div>
          <Button href="/post/new" className="mt-6 w-full">
            残土を出す
          </Button>
        </Card>

        <Card>
          <h2 className="text-lg font-black text-accent-600">残土が欲しい方</h2>
          <div className="mt-6">
            <StepList steps={inSteps} />
          </div>
          <Button href="/search" variant="accent" className="mt-6 w-full">
            残土を探す
          </Button>
        </Card>
      </div>

      <Card className="mt-8">
        <h2 className="text-lg font-black text-slate-900">対応している土質</h2>
        <p className="mt-2 text-sm text-slate-500">
          赤土・真砂土・粘土・石混じり・その他、沖縄県内で発生する様々な残土に対応しています。
        </p>
      </Card>
    </Container>
  );
}
