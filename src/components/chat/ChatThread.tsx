"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useAuth } from "@/components/auth/AuthProvider";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Field";
import { cn } from "@/lib/cn";

type Message = {
  id: string;
  content: string | null;
  imageUrl: string | null;
  createdAt: string;
  sender: { id: string; name: string };
};

type Room = {
  id: string;
  listing: {
    id: string;
    title: string;
    status: string;
    quantity: number;
    photos: { url: string }[];
  };
  poster: { id: string; name: string; companyName: string | null };
  requester: { id: string; name: string; companyName: string | null };
};

export function ChatThread({ roomId }: { roomId: string }) {
  const { user } = useAuth();
  const [room, setRoom] = useState<Room | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [text, setText] = useState("");
  const [sending, setSending] = useState(false);
  const [showSchedule, setShowSchedule] = useState(false);
  const [scheduleDate, setScheduleDate] = useState("");
  const [notFound, setNotFound] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const lastCreatedAtRef = useRef<string | null>(null);

  const fetchNewMessages = useCallback(async () => {
    const params = lastCreatedAtRef.current
      ? `?after=${encodeURIComponent(lastCreatedAtRef.current)}`
      : "";
    const res = await fetch(`/api/chat/rooms/${roomId}/messages${params}`);
    if (!res.ok) return;
    const data = await res.json();
    const incoming: Message[] = data.messages ?? [];
    if (incoming.length > 0) {
      setMessages((prev) => [...prev, ...incoming]);
      lastCreatedAtRef.current = incoming[incoming.length - 1].createdAt;
    }
  }, [roomId]);

  useEffect(() => {
    let cancelled = false;
    fetch(`/api/chat/rooms/${roomId}`)
      .then((res) => {
        if (!res.ok) throw new Error("not found");
        return res.json();
      })
      .then((data) => {
        if (!cancelled) setRoom(data.room);
      })
      .catch(() => {
        if (!cancelled) setNotFound(true);
      });
    return () => {
      cancelled = true;
    };
  }, [roomId]);

  useEffect(() => {
    fetchNewMessages();
    const interval = setInterval(fetchNewMessages, 3000);
    return () => clearInterval(interval);
  }, [fetchNewMessages]);

  useEffect(() => {
    const container = messagesContainerRef.current;
    if (container) container.scrollTop = container.scrollHeight;
  }, [messages]);

  async function sendMessage(content: string | null, imageUrl: string | null = null) {
    if (!content?.trim() && !imageUrl) return;
    setSending(true);
    try {
      const res = await fetch(`/api/chat/rooms/${roomId}/messages`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content, imageUrl }),
      });
      if (res.ok) {
        const data = await res.json();
        setMessages((prev) => [...prev, data.message]);
        lastCreatedAtRef.current = data.message.createdAt;
      }
    } finally {
      setSending(false);
    }
  }

  async function handleSend(e: React.FormEvent) {
    e.preventDefault();
    const content = text;
    setText("");
    await sendMessage(content, null);
  }

  async function handleImageSelect(fileList: FileList | null) {
    if (!fileList || fileList.length === 0) return;
    const formData = new FormData();
    formData.append("files", fileList[0]);
    setSending(true);
    try {
      const res = await fetch("/api/uploads", { method: "POST", body: formData });
      const data = await res.json();
      if (res.ok && data.urls?.[0]) {
        await sendMessage(null, data.urls[0]);
      }
    } finally {
      setSending(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  }

  async function proposeSchedule() {
    if (!scheduleDate) return;
    const formatted = new Date(scheduleDate).toLocaleString("ja-JP", {
      dateStyle: "medium",
      timeStyle: "short",
    });
    await sendMessage(`📅 日程を提案しました：${formatted}`);
    setShowSchedule(false);
    setScheduleDate("");
  }

  if (notFound) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-12 text-center text-slate-500">
        チャットルームが見つかりませんでした。
      </div>
    );
  }

  const other =
    room && user ? (room.poster.id === user.id ? room.requester : room.poster) : null;

  return (
    <div className="flex h-[70vh] flex-col rounded-2xl border border-slate-200 bg-white">
      <div className="flex items-center gap-3 border-b border-slate-100 p-4">
        {room && (
          <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg bg-slate-100">
            {room.listing.photos[0] ? (
              <Image
                src={room.listing.photos[0].url}
                alt=""
                fill
                className="object-cover"
                sizes="40px"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-slate-300">土</div>
            )}
          </div>
        )}
        <div className="min-w-0 flex-1">
          <Link
            href={room ? `/listings/${room.listing.id}` : "#"}
            className="truncate block text-sm font-black text-slate-900 hover:text-brand-700"
          >
            {room?.listing.title ?? "読み込み中..."}
          </Link>
          <p className="truncate text-xs text-slate-500">
            {other ? other.companyName || other.name : ""}
          </p>
        </div>
      </div>

      <div ref={messagesContainerRef} className="flex-1 space-y-3 overflow-y-auto p-4">
        {messages.map((m) => {
          const mine = m.sender.id === user?.id;
          return (
            <div key={m.id} className={cn("flex", mine ? "justify-end" : "justify-start")}>
              <div
                className={cn(
                  "max-w-[75%] rounded-2xl px-4 py-2.5 text-sm",
                  mine
                    ? "bg-brand-600 text-white"
                    : "bg-slate-100 text-slate-800"
                )}
              >
                {m.imageUrl && (
                  <a href={m.imageUrl} target="_blank" rel="noreferrer">
                    <Image
                      src={m.imageUrl}
                      alt="送信画像"
                      width={220}
                      height={220}
                      className="mb-1 rounded-lg object-cover"
                    />
                  </a>
                )}
                {m.content && <p className="whitespace-pre-wrap">{m.content}</p>}
              </div>
            </div>
          );
        })}
      </div>

      {showSchedule && (
        <div className="flex items-center gap-2 border-t border-slate-100 p-3">
          <Input
            type="datetime-local"
            value={scheduleDate}
            onChange={(e) => setScheduleDate(e.target.value)}
            className="flex-1"
          />
          <Button type="button" size="md" onClick={proposeSchedule} disabled={!scheduleDate}>
            提案する
          </Button>
          <Button type="button" variant="ghost" size="md" onClick={() => setShowSchedule(false)}>
            閉じる
          </Button>
        </div>
      )}

      <form onSubmit={handleSend} className="flex items-center gap-2 border-t border-slate-100 p-3">
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-xl text-slate-500 hover:bg-slate-100"
          aria-label="画像を送信"
        >
          📷
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="hidden"
          onChange={(e) => handleImageSelect(e.target.files)}
        />
        <button
          type="button"
          onClick={() => setShowSchedule((v) => !v)}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-xl text-slate-500 hover:bg-slate-100"
          aria-label="日程調整"
        >
          📅
        </button>
        <Input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="メッセージを入力"
          className="flex-1"
        />
        <Button type="submit" size="md" disabled={sending || !text.trim()}>
          送信
        </Button>
      </form>
    </div>
  );
}
