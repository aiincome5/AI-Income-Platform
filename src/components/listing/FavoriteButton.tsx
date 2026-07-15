"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/auth/AuthProvider";
import { Button } from "@/components/ui/Button";

export function FavoriteButton({
  listingId,
  initialFavorited,
}: {
  listingId: string;
  initialFavorited: boolean;
}) {
  const { user } = useAuth();
  const router = useRouter();
  const [favorited, setFavorited] = useState(initialFavorited);
  const [loading, setLoading] = useState(false);

  async function toggle() {
    if (!user) {
      router.push(`/login?redirect=/listings/${listingId}`);
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/favorites", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ listingId }),
      });
      const data = await res.json();
      if (res.ok) setFavorited(data.favorited);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Button
      type="button"
      variant={favorited ? "accent" : "outline"}
      size="lg"
      onClick={toggle}
      disabled={loading}
      className="w-full"
    >
      {favorited ? "★ お気に入り済み" : "☆ お気に入りに追加"}
    </Button>
  );
}
