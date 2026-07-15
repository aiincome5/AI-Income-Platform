"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";

const items = [
  { href: "/mypage", label: "ダッシュボード", exact: true },
  { href: "/mypage/posts", label: "投稿管理" },
  { href: "/mypage/favorites", label: "お気に入り" },
  { href: "/chat", label: "チャット一覧" },
  { href: "/mypage/profile", label: "プロフィール変更" },
];

export function MypageNav() {
  const pathname = usePathname();

  return (
    <nav className="flex gap-1 overflow-x-auto rounded-2xl border border-slate-200 bg-white p-1.5">
      {items.map((item) => {
        const active = item.exact ? pathname === item.href : pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "shrink-0 rounded-xl px-4 py-2.5 text-sm font-bold whitespace-nowrap",
              active ? "bg-brand-600 text-white" : "text-slate-600 hover:bg-slate-50"
            )}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
