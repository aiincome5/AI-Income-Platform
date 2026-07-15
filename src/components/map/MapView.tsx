"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  isGoogleMapsConfigured,
  loadGoogleMaps,
  OKINAWA_CENTER,
  OKINAWA_DEFAULT_ZOOM,
} from "@/lib/googleMaps";
import { cn } from "@/lib/cn";

export type MapMarker = {
  id: string;
  lat: number;
  lng: number;
  title: string;
  href?: string;
};

export function MapView({
  markers = [],
  center,
  zoom,
  height = 420,
  className,
  onMarkerClick,
}: {
  markers?: MapMarker[];
  center?: { lat: number; lng: number };
  zoom?: number;
  height?: number;
  className?: string;
  onMarkerClick?: (id: string) => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<google.maps.Map | null>(null);
  const markersRef = useRef<google.maps.Marker[]>([]);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(() => !isGoogleMapsConfigured());

  useEffect(() => {
    if (!isGoogleMapsConfigured()) {
      return;
    }
    let cancelled = false;
    loadGoogleMaps()
      .then(() => {
        if (cancelled || !containerRef.current) return;
        mapRef.current = new google.maps.Map(containerRef.current, {
          center: center ?? OKINAWA_CENTER,
          zoom: zoom ?? OKINAWA_DEFAULT_ZOOM,
          streetViewControl: false,
          fullscreenControl: false,
          mapTypeControl: false,
        });
        setReady(true);
      })
      .catch(() => setFailed(true));
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!ready || !mapRef.current) return;
    markersRef.current.forEach((m) => m.setMap(null));
    markersRef.current = [];

    const bounds = new google.maps.LatLngBounds();
    markers.forEach((m) => {
      const marker = new google.maps.Marker({
        map: mapRef.current!,
        position: { lat: m.lat, lng: m.lng },
        title: m.title,
        icon: {
          path: google.maps.SymbolPath.CIRCLE,
          scale: 8,
          fillColor: "#0f63e6",
          fillOpacity: 1,
          strokeColor: "#ffffff",
          strokeWeight: 2,
        },
      });
      marker.addListener("click", () => onMarkerClick?.(m.id));
      markersRef.current.push(marker);
      bounds.extend({ lat: m.lat, lng: m.lng });
    });

    if (markers.length > 1) {
      mapRef.current.fitBounds(bounds, 60);
    } else if (markers.length === 1) {
      mapRef.current.setCenter({ lat: markers[0].lat, lng: markers[0].lng });
      mapRef.current.setZoom(14);
    } else if (center) {
      mapRef.current.setCenter(center);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, markers, center]);

  if (failed) {
    return (
      <div
        className={cn(
          "flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center",
          className
        )}
        style={{ height }}
      >
        <p className="text-sm font-bold text-slate-500">
          地図を表示するには Google Maps API キーの設定が必要です
        </p>
        {markers.length > 0 && (
          <ul className="w-full max-w-sm space-y-1 text-left text-sm text-slate-600">
            {markers.slice(0, 8).map((m) => (
              <li key={m.id}>
                <Link
                  href={m.href ?? "#"}
                  className="underline hover:text-brand-700"
                >
                  {m.title}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    );
  }

  return (
    <div
      className={cn("overflow-hidden rounded-2xl border border-slate-200", className)}
      style={{ height }}
    >
      <div ref={containerRef} className="h-full w-full bg-slate-100" />
    </div>
  );
}
