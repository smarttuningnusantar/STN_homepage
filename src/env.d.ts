/// <reference types="astro/client" />

interface LeafletLike {
  map: (el: string, opts: Record<string, unknown>) => any;
  tileLayer: (url: string, opts: Record<string, unknown>) => any;
  divIcon: (opts: Record<string, unknown>) => any;
  layerGroup: (layers?: any[]) => any;
  marker: (coords: [number, number], opts?: Record<string, unknown>) => any;
  circleMarker: (coords: [number, number], opts?: Record<string, unknown>) => any;
}

interface Window {
  L?: LeafletLike;
}

