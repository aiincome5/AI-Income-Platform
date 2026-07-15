"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useAuth } from "@/components/auth/AuthProvider";

type Room = {
  id: string;
  listing: {
    id: string;
    title: string;
    status: string;
    photos: { url: string }[];
  };
  poster: { id: string; name: string; companyName: string | null };
  requester: { id: string; name: string; companyName: string | null };
  messages: { content: string | null; imageUrl: string | null; createdAt: string }[];
};

export function ChatRoomList() {
  const { user } = useAuth();
  const [rooms, setRooms] = useState<Room[] | null>(null);

  useEffect(() => {
    fetch("/api/chat/rooms")
      .then((res) => res.json())
      .then((data) => setRooms(data.rooms ?? []));
  }, []);

  if (rooms === null) {
    return <p className="text-slate-400">読み込み中...</p>;
  }

  if (rooms.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-12 text-center text-slate-500">
        まだチャットはありません。気になる投稿からチャットを始めましょう。
      </div>
    );
  }

  return (
    <div className="divide-y divide-slate-100 overflow-hidden rounded-2xl border border-slate-200 bg-white">
      {rooms.map((room) => {
        const other = room.poster.id === user?.id ? room.requester : room.poster;
        const lastMessage = room.messages[0];
        const photo = room.listing.photos[0]?.url;

        return (
          <Link
            key={room.id}
            href={`/chat/${room.id}`}
            className="flex items-center gap-4 p-4 hover:bg-slate-50"
          >
            <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-slate-100">
              {photo ? (
                <Image src={photo} alt="" fill className="object-cover" sizes="56px" />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-xl text-slate-300">
                  土
                </div>
              )}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-bold text-slate-900">
                {room.listing.title}
              </p>
              <p className="truncate text-xs text-slate-500">
                {other.companyName || other.name}
              </p>
              <p className="mt-1 truncate text-sm text-slate-400">
                {lastMessage
                  ? lastMessage.content || (lastMessage.imageUrl ? "📷 画像" : "")
                  : "メッセージはまだありません"}
              </p>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
