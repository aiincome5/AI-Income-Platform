"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/components/auth/AuthProvider";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

const navLinks = [
  { href: "/search", label: "土を探す" },
  { href: "/how-to-use", label: "使い方" },
  { href: "/pricing", label: "料金" },
  { href: "/contact", label: "お問い合わせ" },
];

export function Header() {
  const { user, logout } = useAuth();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-600 text-lg font-black text-white">
            土
          </span>
          <span className="text-lg font-black tracking-tight text-slate-900">
            残土BANK<span className="text-accent-500">OKINAWA</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-sm font-bold text-slate-600 hover:text-brand-700",
                pathname === link.href && "text-brand-700"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          {user ? (
            <>
              <Button href="/mypage" variant="outline" size="md">
                マイページ
              </Button>
              <Button
                variant="ghost"
                size="md"
                onClick={() => logout()}
                type="button"
              >
                ログアウト
              </Button>
            </>
          ) : (
            <>
              <Button href="/login" variant="ghost" size="md">
                ログイン
              </Button>
              <Button href="/register" variant="primary" size="md">
                新規登録
              </Button>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-700 lg:hidden"
          aria-label="メニュー"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? (
              <path d="M6 6l12 12M18 6l-12 12" strokeLinecap="round" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-base font-bold text-slate-700 hover:bg-brand-50"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2">
            {user ? (
              <>
                <Button href="/mypage" variant="outline" size="lg" onClick={() => setOpen(false)}>
                  マイページ
                </Button>
                <Button
                  variant="ghost"
                  size="lg"
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    logout();
                  }}
                >
                  ログアウト
                </Button>
              </>
            ) : (
              <>
                <Button href="/login" variant="outline" size="lg" onClick={() => setOpen(false)}>
                  ログイン
                </Button>
                <Button href="/register" variant="primary" size="lg" onClick={() => setOpen(false)}>
                  新規登録
                </Button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
