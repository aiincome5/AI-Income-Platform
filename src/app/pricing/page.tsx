import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "料金",
  description: "残土BANK OKINAWAの料金プランのご案内です。まずは無料でご利用いただけます。",
};

const plans = [
  {
    name: "フリープラン",
    price: "0",
    unit: "円 / 月",
    tone: "brand" as const,
    features: [
      "残土投稿（掲載数無制限）",
      "残土検索・地図表示",
      "投稿者とのチャット",
      "お気に入り登録",
      "マイページでの投稿管理",
    ],
    cta: { label: "無料で始める", href: "/register" },
    highlighted: false,
  },
  {
    name: "法人プラン",
    price: "準備中",
    unit: "",
    tone: "accent" as const,
    features: [
      "優先表示・掲載枠の拡充",
      "複数担当者でのアカウント共有",
      "ダンプ配車・運送会社連携（予定）",
      "専任担当によるサポート",
    ],
    cta: { label: "お問い合わせ", href: "/contact" },
    highlighted: true,
  },
];

export default function PricingPage() {
  return (
    <Container className="py-10">
      <h1 className="mb-2 text-2xl font-black text-slate-900 sm:text-3xl">料金プラン</h1>
      <p className="mb-10 text-slate-500">
        残土BANK OKINAWAは、まずは無料でお試しいただけます。
      </p>

      <div className="grid gap-6 sm:grid-cols-2">
        {plans.map((plan) => (
          <Card
            key={plan.name}
            className={plan.highlighted ? "border-2 border-accent-400" : ""}
          >
            <Badge tone={plan.tone}>{plan.name}</Badge>
            <p className="mt-4 flex items-baseline gap-1">
              <span className="text-4xl font-black text-slate-900">{plan.price}</span>
              <span className="text-sm font-bold text-slate-500">{plan.unit}</span>
            </p>
            <ul className="mt-6 space-y-2">
              {plan.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-slate-600">
                  <span className="mt-0.5 text-brand-600">✓</span>
                  {f}
                </li>
              ))}
            </ul>
            <Button
              href={plan.cta.href}
              variant={plan.highlighted ? "accent" : "primary"}
              className="mt-6 w-full"
            >
              {plan.cta.label}
            </Button>
          </Card>
        ))}
      </div>

      <Card className="mt-8">
        <h2 className="text-base font-black text-slate-900">今後の機能拡張予定</h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-500">
          AI土質判定、LINE連携、ダンプ配車、運送会社連携、Stripe決済、サブスクプランなどを順次追加予定です。
        </p>
      </Card>
    </Container>
  );
}
