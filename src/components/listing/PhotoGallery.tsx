"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/cn";

export function PhotoGallery({
  photos,
  title,
}: {
  photos: { url: string }[];
  title: string;
}) {
  const [index, setIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);

  if (photos.length === 0) {
    return (
      <div className="flex aspect-[4/3] w-full items-center justify-center rounded-2xl bg-slate-100 text-6xl text-slate-300">
        土
      </div>
    );
  }

  return (
    <div>
      <button
        type="button"
        onClick={() => setExpanded(true)}
        className="relative block aspect-[4/3] w-full overflow-hidden rounded-2xl bg-slate-100"
      >
        <Image
          src={photos[index].url}
          alt={`${title} 写真${index + 1}`}
          fill
          className="object-cover"
          sizes="(min-width: 1024px) 50vw, 100vw"
          priority
        />
      </button>

      {photos.length > 1 && (
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
          {photos.map((p, i) => (
            <button
              key={p.url}
              type="button"
              onClick={() => setIndex(i)}
              className={cn(
                "relative h-16 w-16 shrink-0 overflow-hidden rounded-lg border-2",
                i === index ? "border-brand-600" : "border-transparent"
              )}
            >
              <Image src={p.url} alt="" fill className="object-cover" sizes="64px" />
            </button>
          ))}
        </div>
      )}

      {expanded && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          onClick={() => setExpanded(false)}
        >
          <div className="relative h-full max-h-[80vh] w-full max-w-3xl">
            <Image
              src={photos[index].url}
              alt={`${title} 写真${index + 1}`}
              fill
              className="object-contain"
              sizes="100vw"
            />
          </div>
          <button
            type="button"
            onClick={() => setExpanded(false)}
            className="absolute top-6 right-6 flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-xl text-white"
            aria-label="閉じる"
          >
            ×
          </button>
        </div>
      )}
    </div>
  );
}
