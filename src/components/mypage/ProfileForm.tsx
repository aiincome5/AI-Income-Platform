"use client";

import { useState } from "react";
import { useAuth } from "@/components/auth/AuthProvider";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input, Label, FieldError } from "@/components/ui/Field";

export function ProfileForm() {
  const { user, setUser } = useAuth();
  const [name, setName] = useState(user?.name ?? "");
  const [companyName, setCompanyName] = useState(user?.companyName ?? "");
  const [phone, setPhone] = useState(user?.phone ?? "");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSuccess(false);
    setSaving(true);
    try {
      const res = await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, companyName, phone }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "更新に失敗しました");
        return;
      }
      setUser(data.user);
      setSuccess(true);
    } catch {
      setError("通信エラーが発生しました");
    } finally {
      setSaving(false);
    }
  }

  return (
    <Card className="max-w-xl">
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <Label>メールアドレス</Label>
          <Input value={user?.email ?? ""} disabled />
        </div>
        <div>
          <Label required>お名前</Label>
          <Input required value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div>
          <Label>会社名</Label>
          <Input value={companyName ?? ""} onChange={(e) => setCompanyName(e.target.value)} />
        </div>
        <div>
          <Label>電話番号</Label>
          <Input value={phone ?? ""} onChange={(e) => setPhone(e.target.value)} />
        </div>

        <FieldError>{error}</FieldError>
        {success && <p className="text-sm font-bold text-emerald-600">プロフィールを更新しました</p>}

        <Button type="submit" disabled={saving}>
          {saving ? "保存中..." : "保存する"}
        </Button>
      </form>
    </Card>
  );
}
