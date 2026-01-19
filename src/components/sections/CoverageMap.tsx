"use client";

import { useState } from "react";
import { MapContainer, TileLayer, Marker, Circle, Popup } from "react-leaflet";
import type { LatLngExpression } from "leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Fix para los iconos de Leaflet en Next.js
const icon = L.icon({
  iconUrl: "/icons/marker-icon.png",
  iconRetinaUrl: "/icons/marker-icon-2x.png",
  shadowUrl: "/icons/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

interface CoverageMapProps {
  center: LatLngExpression;
  radius: number;
}

export default function CoverageMap({ center, radius }: CoverageMapProps) {
  const [isMounted, setIsMounted] = useState(false);

  // Renderizado inicial sin mapa (evita problemas con SSR)
  if (typeof window === "undefined" || !isMounted) {
    // Montamos el componente en el siguiente render
    if (typeof window !== "undefined" && !isMounted) {
      setTimeout(() => setIsMounted(true), 0);
    }

    return (
      <div className="relative w-full h-full bg-zinc-900/50 rounded-lg flex items-center justify-center">
        <p className="text-zinc-500 text-sm">Cargando mapa...</p>
      </div>
    );
  }

  return (
    <MapContainer
      center={center}
      zoom={13}
      scrollWheelZoom={false}
      zoomControl={true}
      className="w-full h-full rounded-lg z-0"
      style={{ minHeight: "100%" }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        className="map-tiles"
      />
      <Circle
        center={center}
        radius={radius}
        pathOptions={{
          fillColor: "#10b981",
          fillOpacity: 0.15,
          color: "#10b981",
          weight: 2,
          opacity: 0.6,
        }}
      />
      <Marker position={center} icon={icon}>
        <Popup>
          <div className="text-sm">
            <strong>Talca Centro</strong>
            <p className="text-xs text-zinc-600 mt-1">
              Zona de cobertura activa
            </p>
          </div>
        </Popup>
      </Marker>
    </MapContainer>
  );
}
