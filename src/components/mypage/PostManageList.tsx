"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Select } from "@/components/ui/Field";
import { Badge } from "@/components/ui/Badge";
import { soilTypeLabel } from "@/lib/validation";

type Listing = {
  id: string;
  title: string;
  quantity: number;
  soilType: string;
  status: string;
  createdAt: string;
  photos: { url: string }[];
};

const statusLabels: Record<string, string> = {
  OPEN: "募集中",
  IN_PROGRESS: "商談中",
  CLOSED: "成約済み",
};

export function PostManageList() {
  const [listings, setListings] = useState<Listing[] | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  async function load() {
    const res = await fetch("/api/mypage/listings");
    const data = await res.json();
    setListings(data.listings ?? []);
  }

  useEffect(() => {
    load();
  }, []);

  async function updateStatus(id: string, status: string) {
    setBusyId(id);
    try {
      await fetch(`/api/listings/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      await load();
    } finally {
      setBusyId(null);
    }
  }

  async function remove(id: string) {
    if (!confirm("この投稿を削除しますか？")) return;
    setBusyId(id);
    try {
      await fetch(`/api/listings/${id}`, { method: "DELETE" });
      await load();
    } finally {
      setBusyId(null);
    }
  }

  if (listings === null) {
    return <p className="text-slate-400">読み込み中...</p>;
  }

  if (listings.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-12 text-center text-slate-500">
        まだ投稿がありません。
        <div className="mt-4">
          <Button href="/post/new">残土を出す</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {listings.map((listing) => (
        <div
          key={listing.id}
          className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center"
        >
          <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-slate-100">
            {listing.photos[0] ? (
              <Image
                src={listing.photos[0].url}
                alt=""
                fill
                className="object-cover"
                sizes="64px"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-slate-300">土</div>
            )}
          </div>

          <div className="min-w-0 flex-1">
            <Link
              href={`/listings/${listing.id}`}
              className="truncate block text-sm font-bold text-slate-900 hover:text-brand-700"
            >
              {listing.title}
            </Link>
            <div className="mt-1 flex flex-wrap items-center gap-1.5">
              <Badge tone="brand">{soilTypeLabel(listing.soilType)}</Badge>
              <span className="text-xs font-bold text-slate-500">{listing.quantity}㎥</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Select
              value={listing.status}
              disabled={busyId === listing.id}
              onChange={(e) => updateStatus(listing.id, e.target.value)}
              className="w-32 py-2 text-sm"
            >
              {Object.entries(statusLabels).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </Select>
            <Button
              type="button"
              variant="ghost"
              size="md"
              className="shrink-0 whitespace-nowrap"
              disabled={busyId === listing.id}
              onClick={() => remove(listing.id)}
            >
              削除
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
}
