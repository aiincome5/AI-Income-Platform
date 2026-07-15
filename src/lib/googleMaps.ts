import { setOptions, importLibrary } from "@googlemaps/js-api-loader";

let configured = false;
let loadPromise: Promise<typeof google> | null = null;

export function isGoogleMapsConfigured() {
  return Boolean(process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY);
}

export function loadGoogleMaps(): Promise<typeof google> {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
  if (!apiKey) {
    return Promise.reject(new Error("Google Maps API key is not configured"));
  }

  if (!configured) {
    setOptions({ key: apiKey, v: "weekly" });
    configured = true;
  }

  if (!loadPromise) {
    loadPromise = Promise.all([
      importLibrary("maps"),
      importLibrary("marker"),
      importLibrary("geocoding"),
      importLibrary("places"),
    ]).then(() => google);
  }
  return loadPromise;
}

// 沖縄本島中心付近（那覇市）をデフォルトの地図中心にする
export const OKINAWA_CENTER = { lat: 26.2124, lng: 127.6809 };
export const OKINAWA_DEFAULT_ZOOM = 10;
