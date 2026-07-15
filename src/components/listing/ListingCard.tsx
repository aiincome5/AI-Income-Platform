import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { soilTypeLabel } from "@/lib/validation";

export type ListingCardData = {
  id: string;
  title: string;
  municipality: string | null;
  address: string;
  lat?: number | null;
  lng?: number | null;
  quantity: number;
  soilType: string;
  status: string;
  createdAt: string | Date;
  photos: { url: string }[];
  user?: { name: string; companyName: string | null } | null;
};

const statusTone: Record<string, { label: string; tone: "green" | "accent" | "slate" }> = {
  OPEN: { label: "募集中", tone: "green" },
  IN_PROGRESS: { label: "商談中", tone: "accent" },
  CLOSED: { label: "成約済み", tone: "slate" },
};

export function ListingCard({ listing }: { listing: ListingCardData }) {
  const status = statusTone[listing.status] ?? statusTone.OPEN;
  const photo = listing.photos[0]?.url;

  return (
    <Link
      href={`/listings/${listing.id}`}
      className="group block overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
        {photo ? (
          <Image
            src={photo}
            alt={listing.title}
            fill
            className="object-cover transition-transform group-hover:scale-105"
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-4xl text-slate-300">
            土
          </div>
        )}
        <div className="absolute top-2 left-2">
          <Badge tone={status.tone}>{status.label}</Badge>
        </div>
      </div>

      <div className="p-4">
        <h3 className="line-clamp-2 text-sm font-bold text-slate-900">
          {listing.title}
        </h3>
        <div className="mt-2 flex flex-wrap items-center gap-1.5">
          <Badge tone="brand">{soilTypeLabel(listing.soilType)}</Badge>
          <span className="text-sm font-black text-brand-700">
            {listing.quantity}
            <span className="text-xs font-bold"> ㎥</span>
          </span>
        </div>
        <p className="mt-2 truncate text-xs text-slate-500">
          {listing.municipality ?? listing.address}
        </p>
      </div>
    </Link>
  );
}
