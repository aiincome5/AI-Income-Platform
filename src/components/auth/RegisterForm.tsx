"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/components/auth/AuthProvider";
import { Button } from "@/components/ui/Button";
import { Input, Label, FieldError } from "@/components/ui/Field";
import { Card } from "@/components/ui/Card";

export function RegisterForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { setUser } = useAuth();
  const [form, setForm] = useState({
    name: "",
    companyName: "",
    phone: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  function update<K extends keyof typeof form>(key: K, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "登録に失敗しました");
        return;
      }
      const meRes = await fetch("/api/auth/me");
      const meData = await meRes.json();
      setUser(meData.user);
      const redirect = searchParams.get("redirect") || "/mypage";
      router.push(redirect);
      router.refresh();
    } catch {
      setError("通信エラーが発生しました");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card className="w-full max-w-md">
      <h1 className="text-2xl font-black text-slate-900">新規登録</h1>
      <p className="mt-1 text-sm text-slate-500">
        無料でアカウントを作成できます
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-5">
        <div>
          <Label required>お名前</Label>
          <Input
            required
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            placeholder="山田 太郎"
          />
        </div>
        <div>
          <Label>会社名</Label>
          <Input
            value={form.companyName}
            onChange={(e) => update("companyName", e.target.value)}
            placeholder="株式会社〇〇工務店（個人の方は空欄でOK）"
          />
        </div>
        <div>
          <Label>電話番号</Label>
          <Input
            value={form.phone}
            onChange={(e) => update("phone", e.target.value)}
            placeholder="098-000-0000"
          />
        </div>
        <div>
          <Label required>メールアドレス</Label>
          <Input
            type="email"
            required
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
            placeholder="example@zando-bank.jp"
          />
        </div>
        <div>
          <Label required>パスワード</Label>
          <Input
            type="password"
            required
            value={form.password}
            onChange={(e) => update("password", e.target.value)}
            placeholder="8文字以上"
          />
        </div>

        <FieldError>{error}</FieldError>

        <Button type="submit" className="w-full" size="lg" disabled={loading}>
          {loading ? "登録中..." : "登録する"}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-500">
        すでにアカウントをお持ちの方は{" "}
        <Link href="/login" className="font-bold text-brand-700">
          ログイン
        </Link>
      </p>
    </Card>
  );
}
