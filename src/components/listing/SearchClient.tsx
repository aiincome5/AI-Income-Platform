"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Select, Input, Label } from "@/components/ui/Field";
import { Button } from "@/components/ui/Button";
import { ListingCard, type ListingCardData } from "@/components/listing/ListingCard";
import { MapView, type MapMarker } from "@/components/map/MapView";
import { SOIL_TYPES, OKINAWA_MUNICIPALITIES } from "@/lib/validation";

export function SearchClient() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [municipality, setMunicipality] = useState(searchParams.get("municipality") ?? "");
  const [soilType, setSoilType] = useState(searchParams.get("soilType") ?? "");
  const [minQuantity, setMinQuantity] = useState(searchParams.get("minQuantity") ?? "");
  const [maxQuantity, setMaxQuantity] = useState(searchParams.get("maxQuantity") ?? "");
  const [sort, setSort] = useState(searchParams.get("sort") ?? "newest");

  const [items, setItems] = useState<ListingCardData[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const fetchResults = useCallback(async () => {
    setLoading(true);
    const params = new URLSearchParams();
    if (municipality) params.set("municipality", municipality);
    if (soilType) params.set("soilType", soilType);
    if (minQuantity) params.set("minQuantity", minQuantity);
    if (maxQuantity) params.set("maxQuantity", maxQuantity);
    if (sort) params.set("sort", sort);

    try {
      const res = await fetch(`/api/listings?${params.toString()}`);
      const data = await res.json();
      setItems(data.items ?? []);
    } finally {
      setLoading(false);
    }
  }, [municipality, soilType, minQuantity, maxQuantity, sort]);

  useEffect(() => {
    fetchResults();
  }, [fetchResults]);

  function applyFilters(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (municipality) params.set("municipality", municipality);
    if (soilType) params.set("soilType", soilType);
    if (minQuantity) params.set("minQuantity", minQuantity);
    if (maxQuantity) params.set("maxQuantity", maxQuantity);
    if (sort) params.set("sort", sort);
    router.replace(`/search?${params.toString()}`);
    fetchResults();
  }

  function resetFilters() {
    setMunicipality("");
    setSoilType("");
    setMinQuantity("");
    setMaxQuantity("");
    setSort("newest");
    router.replace("/search");
  }

  const markers: MapMarker[] = items
    .filter((i) => i.lat != null && i.lng != null)
    .map((i) => ({
      id: i.id,
      lat: i.lat as number,
      lng: i.lng as number,
      title: i.title,
      href: `/listings/${i.id}`,
    }));

  return (
    <div className="grid gap-8 lg:grid-cols-[320px_1fr]">
      <aside>
        <form
          onSubmit={applyFilters}
          className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5"
        >
          <h2 className="text-base font-black text-slate-900">絞り込み検索</h2>

          <div>
            <Label>市町村</Label>
            <Select value={municipality} onChange={(e) => setMunicipality(e.target.value)}>
              <option value="">すべて</option>
              {OKINAWA_MUNICIPALITIES.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </Select>
          </div>

          <div>
            <Label>土質</Label>
            <Select value={soilType} onChange={(e) => setSoilType(e.target.value)}>
              <option value="">すべて</option>
              {SOIL_TYPES.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </Select>
          </div>

          <div>
            <Label>数量（㎥）</Label>
            <div className="flex items-center gap-2">
              <Input
                type="number"
                min={0}
                placeholder="下限"
                value={minQuantity}
                onChange={(e) => setMinQuantity(e.target.value)}
              />
              <span className="text-slate-400">〜</span>
              <Input
                type="number"
                min={0}
                placeholder="上限"
                value={maxQuantity}
                onChange={(e) => setMaxQuantity(e.target.value)}
              />
            </div>
          </div>

          <div>
            <Label>並び替え</Label>
            <Select value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="newest">投稿日が新しい順</option>
              <option value="quantity_desc">数量が多い順</option>
              <option value="quantity_asc">数量が少ない順</option>
            </Select>
          </div>

          <div className="flex gap-2">
            <Button type="submit" size="md" className="flex-1">
              検索する
            </Button>
            <Button type="button" variant="outline" size="md" onClick={resetFilters}>
              リセット
            </Button>
          </div>
        </form>
      </aside>

      <div>
        <MapView
          markers={markers}
          onMarkerClick={setSelectedId}
          height={360}
          className="mb-6"
        />

        <div className="mb-4 flex items-center justify-between">
          <p className="text-sm font-bold text-slate-600">
            {loading ? "検索中..." : `${items.length}件の残土情報`}
          </p>
        </div>

        {!loading && items.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-12 text-center text-slate-500">
            条件に一致する残土情報が見つかりませんでした。
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4">
            {items.map((item) => (
              <div
                key={item.id}
                className={
                  selectedId === item.id ? "rounded-2xl ring-2 ring-accent-400" : ""
                }
              >
                <ListingCard listing={item} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
