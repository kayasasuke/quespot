'use client';

import * as maplibregl from 'maplibre-gl';
import { useEffect, useRef } from 'react';

const DEFAULT_LOCATION: [number, number] = [139.767125, 35.681236];

type SpotLocationPickerProps = {
  latitude: number | null;
  longitude: number | null;
  onLocationChange: (location: { latitude: number; longitude: number }) => void;
};

function isValidLocation(latitude: number | null, longitude: number | null) {
  return (
    latitude !== null &&
    longitude !== null &&
    Number.isFinite(latitude) &&
    Number.isFinite(longitude)
  );
}

export default function SpotLocationPicker({
  latitude,
  longitude,
  onLocationChange,
}: SpotLocationPickerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<maplibregl.Map>(null);
  const markerRef = useRef<maplibregl.Marker>(null);
  const onLocationChangeRef = useRef(onLocationChange);
  const initialLocationRef = useRef({ latitude, longitude });

  useEffect(() => {
    onLocationChangeRef.current = onLocationChange;
  }, [onLocationChange]);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const initialLocation = initialLocationRef.current;
    const initialCenter = isValidLocation(initialLocation.latitude, initialLocation.longitude)
      ? ([initialLocation.longitude, initialLocation.latitude] as [number, number])
      : DEFAULT_LOCATION;
    const map = new maplibregl.Map({
      container: containerRef.current,
      center: initialCenter,
      zoom: isValidLocation(initialLocation.latitude, initialLocation.longitude) ? 15 : 11,
      style: {
        version: 8,
        sources: {
          openstreetmap: {
            type: 'raster',
            tiles: ['https://tile.openstreetmap.org/{z}/{x}/{y}.png'],
            tileSize: 256,
            attribution: '© OpenStreetMap contributors',
          },
        },
        layers: [{ id: 'openstreetmap', type: 'raster', source: 'openstreetmap' }],
      },
    });

    const setLocation = (nextLatitude: number, nextLongitude: number) => {
      onLocationChangeRef.current({ latitude: nextLatitude, longitude: nextLongitude });
    };
    const marker = new maplibregl.Marker({ color: '#0f7355', draggable: true })
      .setLngLat(initialCenter)
      .addTo(map);

    marker.on('dragend', () => {
      const position = marker.getLngLat();
      setLocation(position.lat, position.lng);
    });
    map.on('click', ({ lngLat }: maplibregl.MapMouseEvent) => {
      marker.setLngLat(lngLat);
      setLocation(lngLat.lat, lngLat.lng);
    });
    map.addControl(new maplibregl.NavigationControl(), 'top-right');
    mapRef.current = map;
    markerRef.current = marker;

    return () => {
      map.remove();
      mapRef.current = null;
      markerRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (
      latitude === null ||
      longitude === null ||
      !Number.isFinite(latitude) ||
      !Number.isFinite(longitude) ||
      !mapRef.current ||
      !markerRef.current
    )
      return;
    const nextCenter: [number, number] = [longitude, latitude];
    markerRef.current.setLngLat(nextCenter);
    mapRef.current.easeTo({
      center: nextCenter,
      duration: 350,
      zoom: Math.max(mapRef.current.getZoom(), 15),
    });
  }, [latitude, longitude]);

  return (
    <div className="overflow-hidden rounded-xl border bg-muted">
      <div className="h-64 w-full" ref={containerRef} />
      <p className="border-t bg-card px-3 py-2 text-xs text-muted-foreground">
        地図をクリック、またはピンをドラッグして位置を指定できます。 © OpenStreetMap contributors
      </p>
    </div>
  );
}
