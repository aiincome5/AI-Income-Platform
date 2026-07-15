"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/cn";

const MAX_PHOTOS = 10;

export function PhotoUploader({
  photoUrls,
  onChange,
}: {
  photoUrls: string[];
  onChange: (urls: string[]) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleFiles(fileList: FileList | null) {
    if (!fileList || fileList.length === 0) return;
    setError(null);

    const remaining = MAX_PHOTOS - photoUrls.length;
    if (remaining <= 0) {
      setError(`写真は最大${MAX_PHOTOS}枚までです`);
      return;
    }
    const files = Array.from(fileList).slice(0, remaining);

    const formData = new FormData();
    files.forEach((f) => formData.append("files", f));

    setUploading(true);
    try {
      const res = await fetch("/api/uploads", { method: "POST", body: formData });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "アップロードに失敗しました");
        return;
      }
      onChange([...photoUrls, ...data.urls]);
    } catch {
      setError("アップロード中にエラーが発生しました");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  function removePhoto(url: string) {
    onChange(photoUrls.filter((u) => u !== url));
  }

  return (
    <div>
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-5">
        {photoUrls.map((url) => (
          <div
            key={url}
            className="relative aspect-square overflow-hidden rounded-xl border border-slate-200 bg-slate-100"
          >
            <Image src={url} alt="投稿写真" fill className="object-cover" sizes="200px" />
            <button
              type="button"
              onClick={() => removePhoto(url)}
              className="absolute top-1 right-1 flex h-6 w-6 items-center justify-center rounded-full bg-black/60 text-xs font-bold text-white"
              aria-label="削除"
            >
              ×
            </button>
          </div>
        ))}

        {photoUrls.length < MAX_PHOTOS && (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            disabled={uploading}
            className={cn(
              "flex aspect-square flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed border-slate-300 text-slate-400 hover:border-brand-400 hover:text-brand-600",
              uploading && "opacity-50"
            )}
          >
            <span className="text-2xl">＋</span>
            <span className="text-xs font-bold">
              {uploading ? "アップロード中" : "写真を追加"}
            </span>
          </button>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        multiple
        className="hidden"
        onChange={(e) => handleFiles(e.target.files)}
      />

      <p className="mt-2 text-xs text-slate-500">
        {photoUrls.length}/{MAX_PHOTOS}枚（JPEG・PNG・WebP、1枚8MBまで）
      </p>
      {error && <p className="mt-1 text-sm font-medium text-red-600">{error}</p>}
    </div>
  );
}
