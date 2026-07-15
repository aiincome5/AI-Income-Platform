"use client";

import { useEffect, useState } from "react";
import { ListingCard, type ListingCardData } from "@/components/listing/ListingCard";
import { Button } from "@/components/ui/Button";

export function FavoriteList() {
  const [favorites, setFavorites] = useState<{ listing: ListingCardData }[] | null>(null);

  useEffect(() => {
    fetch("/api/favorites")
      .then((res) => res.json())
      .then((data) => setFavorites(data.favorites ?? []));
  }, []);

  if (favorites === null) {
    return <p className="text-slate-400">読み込み中...</p>;
  }

  if (favorites.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-12 text-center text-slate-500">
        まだお気に入りがありません。
        <div className="mt-4">
          <Button href="/search">残土を探す</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4">
      {favorites.map((f) => (
        <ListingCard key={f.listing.id} listing={f.listing} />
      ))}
    </div>
  );
}
