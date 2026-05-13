"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Fix for default marker icons in Leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

interface Point {
  id: number;
  name: string;
  lat: number;
  lng: number;
  description: string;
  type: string;
}

interface Route {
  id: number;
  name: string;
  points: Point[];
}

interface MapComponentProps {
  route: Route;
}

export default function MapComponent({ route }: MapComponentProps) {
  const mapRef = useRef<L.Map | null>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const markersRef = useRef<L.Marker[]>([]);
  const polylineRef = useRef<L.Polyline | null>(null);

  useEffect(() => {
    if (!mapContainerRef.current) return;

    // Initialize map only once
    if (!mapRef.current) {
      mapRef.current = L.map(mapContainerRef.current, {
        center: [12.8654, -85.2072], // Nicaragua center
        zoom: 8,
        zoomControl: true,
      });

      // Add OpenStreetMap tiles
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 19,
      }).addTo(mapRef.current);
    }

    // Clear existing markers and polyline
    markersRef.current.forEach((marker) => marker.remove());
    markersRef.current = [];
    if (polylineRef.current) {
      polylineRef.current.remove();
      polylineRef.current = null;
    }

    // Add markers for each point in the route
    const latLngs: L.LatLngExpression[] = [];

    route.points.forEach((point, index) => {
      const latLng: L.LatLngExpression = [point.lat, point.lng];
      latLngs.push(latLng);

      // Create custom icon with number
      const customIcon = L.divIcon({
        className: "custom-marker",
        html: `
          <div style="
            background-color: #2563eb;
            color: white;
            width: 32px;
            height: 32px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: bold;
            font-size: 14px;
            border: 3px solid white;
            box-shadow: 0 2px 8px rgba(0,0,0,0.3);
          ">
            ${index + 1}
          </div>
        `,
        iconSize: [32, 32],
        iconAnchor: [16, 16],
      });

      const marker = L.marker(latLng, { icon: customIcon }).addTo(
        mapRef.current!
      );

      // Add popup with point information
      marker.bindPopup(`
        <div style="font-family: system-ui, -apple-system, sans-serif;">
          <h3 style="margin: 0 0 8px 0; font-size: 16px; font-weight: 600;">${point.name}</h3>
          <p style="margin: 0; font-size: 14px; color: #666;">${point.description}</p>
        </div>
      `);

      markersRef.current.push(marker);
    });

    // Draw polyline connecting all points
    if (latLngs.length > 1) {
      polylineRef.current = L.polyline(latLngs, {
        color: "#2563eb",
        weight: 3,
        opacity: 0.7,
        dashArray: "10, 10",
      }).addTo(mapRef.current!);
    }

    // Fit map bounds to show all markers
    if (latLngs.length > 0) {
      const bounds = L.latLngBounds(latLngs);
      mapRef.current!.fitBounds(bounds, { padding: [50, 50] });
    }

    return () => {
      // Cleanup on unmount
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, [route]);

  return <div ref={mapContainerRef} className='h-full w-full' />;
}
