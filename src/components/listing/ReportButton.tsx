"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/auth/AuthProvider";
import { Button } from "@/components/ui/Button";
import { Textarea } from "@/components/ui/Field";

export function ReportButton({ listingId }: { listingId: string }) {
  const { user } = useAuth();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  function handleOpen() {
    if (!user) {
      router.push(`/login?redirect=/listings/${listingId}`);
      return;
    }
    setOpen(true);
  }

  async function submit() {
    if (!reason.trim()) return;
    setSubmitting(true);
    try {
      const res = await fetch("/api/reports", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ listingId, reason }),
      });
      if (res.ok) setDone(true);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={handleOpen}
        className="text-xs font-bold text-slate-400 underline hover:text-slate-600"
      >
        この投稿を通報する
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-white p-6"
            onClick={(e) => e.stopPropagation()}
          >
            {done ? (
              <>
                <h3 className="text-lg font-black text-slate-900">
                  通報を受け付けました
                </h3>
                <p className="mt-2 text-sm text-slate-500">
                  ご報告ありがとうございます。運営にて確認いたします。
                </p>
                <Button className="mt-5 w-full" onClick={() => setOpen(false)}>
                  閉じる
                </Button>
              </>
            ) : (
              <>
                <h3 className="text-lg font-black text-slate-900">投稿を通報する</h3>
                <p className="mt-2 text-sm text-slate-500">通報理由を入力してください</p>
                <Textarea
                  className="mt-3"
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder="例）実際には残土がない、不適切な内容が含まれている、など"
                />
                <div className="mt-5 flex gap-2">
                  <Button variant="outline" className="flex-1" onClick={() => setOpen(false)}>
                    キャンセル
                  </Button>
                  <Button className="flex-1" onClick={submit} disabled={submitting || !reason.trim()}>
                    {submitting ? "送信中..." : "通報する"}
                  </Button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
