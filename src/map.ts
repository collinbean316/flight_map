import L, { LatLngExpression, Map as LeafletMap } from "leaflet";
import type { Flight } from "./data";

export type FlightLayer = {
  polyline: L.Polyline;
  markers: L.Marker[];
  layerGroup: L.LayerGroup;
};

export function initMap(containerId = "map"): LeafletMap {
  const map = L.map(containerId, { worldCopyJump: true }).setView([20, 0], 2);

  // OpenStreetMap tile layer (courtesy and attribution)
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
  }).addTo(map);

  return map;
}

function generateColor(seed: string): string {
  // deterministic-ish color per flight id/name
  let hash = 0;
  for (let i = 0; i < seed.length; i++) hash = seed.charCodeAt(i) + ((hash << 5) - hash);
  const c = (hash & 0x00ffffff).toString(16).toUpperCase();
  return "#" + "00000".substring(0, 6 - c.length) + c;
}

/**
 * Plot flights on the given map. Returns a map of flightId -> FlightLayer.
 */
export function plotFlights(map: LeafletMap, flights: Flight[]): Record<string, FlightLayer> {
  const result: Record<string, FlightLayer> = {};
  flights.forEach((f) => {
    if (!f.route || f.route.length < 2) return;
    const color = generateColor(f.id + (f.name ?? ""));
    const latlngs: LatLngExpression[] = f.route.map((p) => [p[0], p[1]] as LatLngExpression);

    // polyline (curved effect is possible with plugins; keep simple)
    const polyline = L.polyline(latlngs, {
      color,
      weight: 3,
      opacity: 0.85
    });

    // markers for start and end
    const start = L.marker(latlngs[0]).bindPopup(`<b>${f.name ?? f.id}</b><br/>Start`);
    const end = L.marker(latlngs[latlngs.length - 1]).bindPopup(`<b>${f.name ?? f.id}</b><br/>End`);

    const layerGroup = L.layerGroup([polyline, start, end]).addTo(map);

    // add mouseover popup on polyline
    polyline.bindPopup(`<b>${f.name ?? f.id}</b><br/>${f.date ?? ""}`);

    result[f.id] = {
      polyline,
      markers: [start, end],
      layerGroup
    };
  });

  return result;
}

/** Fit map to show all flights */
export function fitToFlights(map: LeafletMap, flights: Flight[]) {
  const allLatLngs: LatLngExpression[] = [];
  flights.forEach((f) => {
    if (f.route) f.route.forEach((p) => allLatLngs.push([p[0], p[1]]));
  });
  if (allLatLngs.length === 0) return;
  const bounds = L.latLngBounds(allLatLngs);
  map.fitBounds(bounds.pad(0.2));
}

/**
 * Simple animate a marker along a route.
 * Returns a function to stop the animation.
 */
export function animateRoute(
  map: LeafletMap,
  route: [number, number][],
  options?: { speedMsPerLeg?: number; markerOptions?: L.MarkerOptions }
) {
  const coords = route.map((p) => [p[0], p[1]]);
  if (coords.length === 0) return () => {};
  const marker = L.marker(coords[0], options?.markerOptions).addTo(map);
  let i = 0;
  let stopped = false;
  function step() {
    if (stopped) return;
    i++;
    if (i >= coords.length) {
      i = coords.length - 1;
      return;
    }
    marker.setLatLng(coords[i] as LatLngExpression);
    timer = window.setTimeout(step, options?.speedMsPerLeg ?? 800);
  }
  let timer = window.setTimeout(step, options?.speedMsPerLeg ?? 800);

  return () => {
    stopped = true;
    window.clearTimeout(timer);
    map.removeLayer(marker);
  };
}
