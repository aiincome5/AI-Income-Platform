"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/auth/AuthProvider";
import { Button } from "@/components/ui/Button";

export function ChatButton({ listingId }: { listingId: string }) {
  const { user } = useAuth();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleClick() {
    if (!user) {
      router.push(`/login?redirect=/listings/${listingId}`);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/chat/rooms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ listingId }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "エラーが発生しました");
        return;
      }
      router.push(`/chat/${data.room.id}`);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <Button type="button" size="lg" className="w-full" onClick={handleClick} disabled={loading}>
        💬 投稿者にチャットする
      </Button>
      {error && <p className="mt-2 text-sm font-medium text-red-600">{error}</p>}
    </div>
  );
}
