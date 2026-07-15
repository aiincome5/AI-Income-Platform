"use client";

import { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input, Textarea, Select, Label, FieldError } from "@/components/ui/Field";

const categories = [
  "サービスについて",
  "料金について",
  "投稿・チャットのトラブル",
  "退会について",
  "その他",
];

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [category, setCategory] = useState(categories[0]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, category, message }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "送信に失敗しました");
        return;
      }
      setSent(true);
    } catch {
      setError("通信エラーが発生しました");
    } finally {
      setSending(false);
    }
  }

  if (sent) {
    return (
      <Card className="max-w-xl text-center">
        <h2 className="text-xl font-black text-slate-900">
          お問い合わせを受け付けました
        </h2>
        <p className="mt-3 text-slate-500">
          ご連絡ありがとうございます。担当者より折り返しご連絡いたします。
        </p>
      </Card>
    );
  }

  return (
    <Card className="max-w-xl">
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <Label required>お名前</Label>
          <Input required value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div>
          <Label required>メールアドレス</Label>
          <Input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div>
          <Label required>お問い合わせ種別</Label>
          <Select value={category} onChange={(e) => setCategory(e.target.value)}>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </Select>
        </div>
        <div>
          <Label required>お問い合わせ内容</Label>
          <Textarea
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="お問い合わせ内容をご記入ください"
          />
        </div>

        <FieldError>{error}</FieldError>

        <Button type="submit" size="lg" className="w-full" disabled={sending}>
          {sending ? "送信中..." : "送信する"}
        </Button>
      </form>
    </Card>
  );
}
