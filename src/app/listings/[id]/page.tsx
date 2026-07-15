import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { PhotoGallery } from "@/components/listing/PhotoGallery";
import { MapView } from "@/components/map/MapView";
import { FavoriteButton } from "@/components/listing/FavoriteButton";
import { ChatButton } from "@/components/listing/ChatButton";
import { ReportButton } from "@/components/listing/ReportButton";
import { soilTypeLabel } from "@/lib/validation";

async function getListing(id: string) {
  return prisma.listing.findUnique({
    where: { id },
    include: {
      photos: { orderBy: { order: "asc" } },
      user: {
        select: { id: true, name: true, companyName: true, createdAt: true },
      },
    },
  });
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const listing = await getListing(id);
  if (!listing) return { title: "投稿が見つかりません" };
  return {
    title: listing.title,
    description: `${listing.municipality ?? listing.address} / ${listing.quantity}㎥ / ${soilTypeLabel(listing.soilType)}の残土情報。残土BANK OKINAWAで問い合わせできます。`,
  };
}

const statusTone: Record<string, { label: string; tone: "green" | "accent" | "slate" }> = {
  OPEN: { label: "募集中", tone: "green" },
  IN_PROGRESS: { label: "商談中", tone: "accent" },
  CLOSED: { label: "成約済み", tone: "slate" },
};

export default async function ListingDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [listing, currentUser] = await Promise.all([getListing(id), getCurrentUser()]);

  if (!listing) notFound();

  const isOwner = currentUser?.id === listing.userId;
  const favorited = currentUser
    ? Boolean(
        await prisma.favorite.findUnique({
          where: { userId_listingId: { userId: currentUser.id, listingId: listing.id } },
        })
      )
    : false;

  const status = statusTone[listing.status] ?? statusTone.OPEN;

  return (
    <Container className="py-10">
      <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
        <div>
          <PhotoGallery photos={listing.photos} title={listing.title} />

          <div className="mt-6">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone={status.tone}>{status.label}</Badge>
              <Badge tone="brand">{soilTypeLabel(listing.soilType)}</Badge>
            </div>
            <h1 className="mt-3 text-2xl font-black text-slate-900 sm:text-3xl">
              {listing.title}
            </h1>
            <p className="mt-2 text-3xl font-black text-brand-700">
              {listing.quantity}
              <span className="ml-1 text-base font-bold text-slate-500">㎥</span>
            </p>
          </div>

          <Card className="mt-6">
            <h2 className="text-base font-black text-slate-900">所在地</h2>
            <p className="mt-2 text-slate-600">{listing.address}</p>
            {listing.lat && listing.lng && (
              <div className="mt-4">
                <MapView
                  markers={[
                    {
                      id: listing.id,
                      lat: listing.lat,
                      lng: listing.lng,
                      title: listing.title,
                    },
                  ]}
                  center={{ lat: listing.lat, lng: listing.lng }}
                  height={320}
                />
              </div>
            )}
          </Card>

          {listing.deadline && (
            <Card className="mt-6">
              <h2 className="text-base font-black text-slate-900">搬出期限</h2>
              <p className="mt-2 text-slate-600">
                {new Date(listing.deadline).toLocaleDateString("ja-JP")}
              </p>
            </Card>
          )}

          {listing.memo && (
            <Card className="mt-6">
              <h2 className="text-base font-black text-slate-900">備考</h2>
              <p className="mt-2 whitespace-pre-wrap text-slate-600">{listing.memo}</p>
            </Card>
          )}
        </div>

        <div>
          <Card>
            <h2 className="text-sm font-bold text-slate-500">投稿者</h2>
            <p className="mt-1 text-lg font-black text-slate-900">
              {listing.user.companyName || listing.user.name}
            </p>
            {listing.user.companyName && (
              <p className="text-sm text-slate-500">{listing.user.name}</p>
            )}

            <div className="mt-5 space-y-3">
              {!isOwner && <ChatButton listingId={listing.id} />}
              {!isOwner && (
                <FavoriteButton listingId={listing.id} initialFavorited={favorited} />
              )}
            </div>

            {isOwner && (
              <p className="mt-4 rounded-xl bg-brand-50 p-3 text-sm font-bold text-brand-700">
                これはあなたの投稿です。マイページから管理できます。
              </p>
            )}

            <div className="mt-6 border-t border-slate-100 pt-4 text-center">
              <ReportButton listingId={listing.id} />
            </div>
          </Card>
        </div>
      </div>
    </Container>
  );
}
