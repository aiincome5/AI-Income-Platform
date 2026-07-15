"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input, Textarea, Select, Label, FieldError } from "@/components/ui/Field";
import { PhotoUploader } from "@/components/listing/PhotoUploader";
import { MapPicker } from "@/components/map/MapPicker";
import { SOIL_TYPES, OKINAWA_MUNICIPALITIES } from "@/lib/validation";

export function PostForm() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [address, setAddress] = useState("");
  const [municipality, setMunicipality] = useState("");
  const [lat, setLat] = useState<number | null>(null);
  const [lng, setLng] = useState<number | null>(null);
  const [quantity, setQuantity] = useState("");
  const [soilType, setSoilType] = useState<string>(SOIL_TYPES[0].value);
  const [deadline, setDeadline] = useState("");
  const [memo, setMemo] = useState("");
  const [photoUrls, setPhotoUrls] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    const quantityNum = Number(quantity);
    if (!quantityNum || quantityNum <= 0) {
      setError("数量を正しく入力してください");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/listings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          address,
          municipality,
          lat,
          lng,
          quantity: quantityNum,
          soilType,
          deadline: deadline || undefined,
          memo,
          photoUrls,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "投稿に失敗しました");
        return;
      }
      router.push(`/listings/${data.listing.id}`);
      router.refresh();
    } catch {
      setError("通信エラーが発生しました");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Card>
        <h2 className="text-lg font-black text-slate-900">基本情報</h2>
        <div className="mt-5 space-y-5">
          <div>
            <Label required>タイトル</Label>
            <Input
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="例）那覇市内 基礎工事現場の残土（赤土）"
              maxLength={100}
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <Label required>数量（㎥）</Label>
              <Input
                type="number"
                required
                min={0}
                step="0.1"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                placeholder="例）10"
              />
            </div>
            <div>
              <Label required>土質</Label>
              <Select value={soilType} onChange={(e) => setSoilType(e.target.value)}>
                {SOIL_TYPES.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label}
                  </option>
                ))}
              </Select>
            </div>
          </div>

          <div>
            <Label>搬出期限</Label>
            <Input
              type="date"
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
            />
          </div>

          <div>
            <Label>備考</Label>
            <Textarea
              value={memo}
              onChange={(e) => setMemo(e.target.value)}
              placeholder="搬出方法、重機の有無、立会いの要否など"
            />
          </div>
        </div>
      </Card>

      <Card>
        <h2 className="text-lg font-black text-slate-900">現場の場所</h2>
        <div className="mt-5 space-y-5">
          <div>
            <Label required>現場住所</Label>
            <Input
              required
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="例）沖縄県那覇市おもろまち1-1-1"
            />
          </div>
          <div>
            <Label>市町村</Label>
            <Select value={municipality} onChange={(e) => setMunicipality(e.target.value)}>
              <option value="">選択してください</option>
              {OKINAWA_MUNICIPALITIES.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </Select>
          </div>
          <div>
            <Label>地図で位置を指定</Label>
            <MapPicker
              address={address}
              lat={lat}
              lng={lng}
              onChange={(v) => {
                setLat(v.lat);
                setLng(v.lng);
                if (v.address) setAddress(v.address);
              }}
            />
          </div>
        </div>
      </Card>

      <Card>
        <h2 className="text-lg font-black text-slate-900">写真（最大10枚）</h2>
        <div className="mt-5">
          <PhotoUploader photoUrls={photoUrls} onChange={setPhotoUrls} />
        </div>
      </Card>

      <FieldError>{error}</FieldError>

      <Button type="submit" size="xl" className="w-full" disabled={submitting}>
        {submitting ? "投稿中..." : "この内容で投稿する"}
      </Button>
    </form>
  );
}
