"use client";

import { useEffect, useRef, useState } from "react";
import {
  isGoogleMapsConfigured,
  loadGoogleMaps,
  OKINAWA_CENTER,
  OKINAWA_DEFAULT_ZOOM,
} from "@/lib/googleMaps";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Field";

export function MapPicker({
  address,
  lat,
  lng,
  onChange,
}: {
  address: string;
  lat: number | null;
  lng: number | null;
  onChange: (value: { lat: number; lng: number; address?: string }) => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<google.maps.Map | null>(null);
  const markerRef = useRef<google.maps.Marker | null>(null);
  const geocoderRef = useRef<google.maps.Geocoder | null>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(() => !isGoogleMapsConfigured());
  const [searchText, setSearchText] = useState(address);
  const [searching, setSearching] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);

  useEffect(() => {
    if (!isGoogleMapsConfigured()) {
      return;
    }
    let cancelled = false;
    loadGoogleMaps()
      .then(() => {
        if (cancelled || !containerRef.current) return;
        const center = lat && lng ? { lat, lng } : OKINAWA_CENTER;
        mapRef.current = new google.maps.Map(containerRef.current, {
          center,
          zoom: lat && lng ? 15 : OKINAWA_DEFAULT_ZOOM,
          streetViewControl: false,
          fullscreenControl: false,
          mapTypeControl: false,
        });
        geocoderRef.current = new google.maps.Geocoder();

        markerRef.current = new google.maps.Marker({
          map: mapRef.current,
          position: center,
          draggable: true,
        });

        markerRef.current.addListener("dragend", () => {
          const pos = markerRef.current?.getPosition();
          if (pos) onChange({ lat: pos.lat(), lng: pos.lng() });
        });

        mapRef.current.addListener("click", (e: google.maps.MapMouseEvent) => {
          if (!e.latLng) return;
          markerRef.current?.setPosition(e.latLng);
          onChange({ lat: e.latLng.lat(), lng: e.latLng.lng() });
        });

        setReady(true);
      })
      .catch(() => setFailed(true));
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handleSearch() {
    if (!geocoderRef.current || !searchText.trim()) return;
    setSearching(true);
    setSearchError(null);
    try {
      const result = await geocoderRef.current.geocode({
        address: `沖縄県 ${searchText}`,
      });
      const first = result.results[0];
      if (!first) {
        setSearchError("住所が見つかりませんでした");
        return;
      }
      const loc = first.geometry.location;
      const position = { lat: loc.lat(), lng: loc.lng() };
      mapRef.current?.setCenter(position);
      mapRef.current?.setZoom(16);
      markerRef.current?.setPosition(position);
      onChange({ ...position, address: first.formatted_address });
    } catch {
      setSearchError("検索中にエラーが発生しました");
    } finally {
      setSearching(false);
    }
  }

  if (failed) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-6">
        <p className="text-sm font-bold text-slate-500">
          地図を利用するには Google Maps API キーの設定が必要です。緯度経度を直接入力できます。
        </p>
        <div className="mt-4 grid grid-cols-2 gap-3">
          <Input
            type="number"
            step="any"
            placeholder="緯度（例: 26.2124）"
            value={lat ?? ""}
            onChange={(e) =>
              onChange({ lat: Number(e.target.value), lng: lng ?? 0 })
            }
          />
          <Input
            type="number"
            step="any"
            placeholder="経度（例: 127.6809）"
            value={lng ?? ""}
            onChange={(e) =>
              onChange({ lat: lat ?? 0, lng: Number(e.target.value) })
            }
          />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-col gap-2 sm:flex-row">
        <Input
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              handleSearch();
            }
          }}
          placeholder="住所やランドマークで検索（例: 那覇市おもろまち）"
        />
        <Button
          type="button"
          variant="outline"
          size="md"
          onClick={handleSearch}
          disabled={!ready || searching}
        >
          {searching ? "検索中..." : "地図で検索"}
        </Button>
      </div>
      {searchError && <p className="text-sm text-red-600">{searchError}</p>}
      <div className="overflow-hidden rounded-2xl border border-slate-200">
        <div ref={containerRef} className="h-80 w-full bg-slate-100" />
      </div>
      <p className="text-xs text-slate-500">
        地図をクリック、またはピンをドラッグして正確な位置を指定してください。
        {lat && lng && (
          <span className="ml-1 font-mono">
            ({lat.toFixed(5)}, {lng.toFixed(5)})
          </span>
        )}
      </p>
    </div>
  );
}
