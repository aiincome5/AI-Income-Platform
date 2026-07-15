import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ListingCard } from "@/components/listing/ListingCard";
import { MapView, type MapMarker } from "@/components/map/MapView";

async function getLatestListings() {
  return prisma.listing.findMany({
    where: { status: { not: "CLOSED" } },
    orderBy: { createdAt: "desc" },
    take: 8,
    include: {
      photos: { orderBy: { order: "asc" }, take: 1 },
      user: { select: { name: true, companyName: true } },
    },
  });
}

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "残土BANK OKINAWA",
  url: siteUrl,
  description:
    "沖縄県限定の残土マッチングサービス。建設発生土・盛土・埋戻し・造成用の残土を、出したい会社と欲しい農家・地主・企業をつなぎます。",
  areaServed: {
    "@type": "State",
    name: "沖縄県",
  },
};

export default async function Home() {
  const listings = await getLatestListings();

  const markers: MapMarker[] = listings
    .filter((l) => l.lat != null && l.lng != null)
    .map((l) => ({
      id: l.id,
      lat: l.lat as number,
      lng: l.lng as number,
      title: l.title,
      href: `/listings/${l.id}`,
    }));

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* ファーストビュー */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-50 via-white to-white">
        <Container className="py-20 sm:py-28">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center rounded-full bg-accent-50 px-4 py-1.5 text-sm font-bold text-accent-700">
              沖縄県限定 残土マッチングサービス
            </span>
            <h1 className="mt-6 text-balance text-4xl font-black leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              残土を捨てるから、
              <br />
              <span className="text-brand-600">価値ある資源</span>へ。
            </h1>
            <p className="mt-6 text-balance text-lg leading-relaxed text-slate-600">
              建設発生土・盛土・埋戻し・造成用の残土を、
              <br className="hidden sm:block" />
              出したい会社と欲しい農家・地主・企業でマッチング。
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button href="/post/new" variant="accent" size="xl" className="w-full sm:w-auto">
                残土を出したい
              </Button>
              <Button href="/search" variant="primary" size="xl" className="w-full sm:w-auto">
                残土が欲しい
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* 最新投稿一覧 */}
      <section className="py-16">
        <Container>
          <div className="mb-8 flex items-end justify-between">
            <h2 className="text-2xl font-black text-slate-900 sm:text-3xl">
              最新の残土情報
            </h2>
            <Link href="/search" className="text-sm font-bold text-brand-700 hover:underline">
              すべて見る →
            </Link>
          </div>

          {listings.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-16 text-center text-slate-500">
              まだ投稿がありません。最初の投稿者になりましょう。
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {listings.map((listing) => (
                <ListingCard key={listing.id} listing={listing} />
              ))}
            </div>
          )}
        </Container>
      </section>

      {/* GoogleMap表示 */}
      <section className="py-16 bg-slate-50">
        <Container>
          <h2 className="mb-8 text-2xl font-black text-slate-900 sm:text-3xl">
            沖縄全域の残土マップ
          </h2>
          <MapView markers={markers} height={440} />
        </Container>
      </section>

      {/* 利用方法 */}
      <section id="how-to-use" className="py-16">
        <Container>
          <h2 className="mb-10 text-center text-2xl font-black text-slate-900 sm:text-3xl">
            利用方法
          </h2>
          <div className="grid gap-6 sm:grid-cols-3">
            {[
              {
                step: "STEP 1",
                title: "投稿・検索",
                desc: "残土を出したい方は現場情報を投稿。欲しい方はエリア・数量・土質で検索。",
              },
              {
                step: "STEP 2",
                title: "チャットで相談",
                desc: "気になる投稿があればチャットで日程や搬出方法を相談できます。",
              },
              {
                step: "STEP 3",
                title: "現地でマッチング",
                desc: "条件が合えば現地で受け渡し。無駄な処分コストを削減できます。",
              },
            ].map((s) => (
              <Card key={s.step} className="text-center">
                <span className="text-sm font-black text-accent-500">{s.step}</span>
                <h3 className="mt-2 text-lg font-black text-slate-900">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">{s.desc}</p>
              </Card>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Button href="/how-to-use" variant="outline" size="md">
              使い方を詳しく見る
            </Button>
          </div>
        </Container>
      </section>

      {/* 料金 */}
      <section id="pricing" className="py-16 bg-slate-50">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-black text-slate-900 sm:text-3xl">料金プラン</h2>
            <p className="mt-4 text-slate-600">
              まずは無料でお試しいただけます。詳しい料金プランはこちら。
            </p>
            <div className="mt-8">
              <Button href="/pricing" size="lg">
                料金プランを見る
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* お問い合わせ */}
      <section className="py-16">
        <Container>
          <div className="mx-auto max-w-3xl rounded-2xl bg-brand-600 p-6 text-center text-white shadow-sm sm:p-10">
            <h2 className="text-2xl font-black sm:text-3xl">
              まずはお気軽にお問い合わせください
            </h2>
            <p className="mt-3 text-brand-50">
              沖縄県内の残土に関するご相談、サービスに関するご質問など、お気軽にどうぞ。
            </p>
            <div className="mt-8">
              <Button href="/contact" variant="white" size="lg">
                お問い合わせ
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
