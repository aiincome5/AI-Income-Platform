import Link from "next/link";
import { Container } from "@/components/ui/Container";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-slate-200 bg-slate-50">
      <Container className="py-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600 text-base font-black text-white">
                土
              </span>
              <span className="text-base font-black text-slate-900">
                残土BANK<span className="text-accent-500">OKINAWA</span>
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-500">
              沖縄県限定の残土マッチングサービス。
              <br />
              捨てるから、活かすへ。
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold text-slate-900">サービス</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-500">
              <li><Link href="/post/new" className="hover:text-brand-700">残土を出したい</Link></li>
              <li><Link href="/search" className="hover:text-brand-700">残土が欲しい</Link></li>
              <li><Link href="/how-to-use" className="hover:text-brand-700">使い方</Link></li>
              <li><Link href="/pricing" className="hover:text-brand-700">料金</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-slate-900">サポート</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-500">
              <li><Link href="/contact" className="hover:text-brand-700">お問い合わせ</Link></li>
              <li><Link href="/terms" className="hover:text-brand-700">利用規約</Link></li>
              <li><Link href="/privacy" className="hover:text-brand-700">プライバシーポリシー</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-slate-900">対応エリア</h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-500">
              沖縄県全域
              <br />
              （本島・離島含む）
            </p>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-200 pt-6 text-xs text-slate-400">
          © {new Date().getFullYear()} 残土BANK OKINAWA
        </div>
      </Container>
    </footer>
  );
}
