'use client';

import { useEffect, useRef } from 'react';

interface MapWrapperProps {
  center: [number, number];
  zoom: number;
}

export function MapWrapper({ center, zoom }: MapWrapperProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<any>(null);

  useEffect(() => {
    async function initMap() {
      if (mapInstance.current || !mapRef.current) return;

      const L = await import('leaflet');
      await import('leaflet/dist/leaflet.css');

      const map = L.map(mapRef.current, { scrollWheelZoom: false }).setView(center, zoom);

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/">OSM</a>',
      }).addTo(map);

      L.marker(center).addTo(map).bindPopup('Sparkle and Shine Cleaning Co. — Serving all of NYC');

      mapInstance.current = map;
    }

    initMap();

    return () => {
      if (mapInstance.current) {
        mapInstance.current.remove();
        mapInstance.current = null;
      }
    };
  }, [center, zoom]);

  return <div ref={mapRef} className="h-full w-full rounded-2xl" />;
}
