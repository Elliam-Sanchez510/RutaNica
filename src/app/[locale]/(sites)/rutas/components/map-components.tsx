"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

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
  userLocation?: { lat: number; lng: number } | null;
  onRouteCalculated?: (distance: number, duration: number) => void;
}

const googlePinIcon = (index: number) =>
  L.divIcon({
    className: "",
    html: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 36" width="28" height="42">
        <defs>
          <linearGradient id="pin-grad-${index}" x1="0%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" style="stop-color:#4285F4;stop-opacity:1" />
            <stop offset="100%" style="stop-color:#1967D2;stop-opacity:1" />
          </linearGradient>
        </defs>
        <path d="M12 0C5.4 0 0 5.4 0 12c0 9 12 24 12 24s12-15 12-24C24 5.4 18.6 0 12 0z" fill="url(#pin-grad-${index})" stroke="white" stroke-width="1.5"/>
        <circle cx="12" cy="12" r="5" fill="white" opacity="0.95"/>
        <text x="12" y="14.5" text-anchor="middle" font-size="9" font-weight="800" fill="#1967D2" font-family="system-ui">${index}</text>
      </svg>
    `,
    iconSize: [28, 42],
    iconAnchor: [14, 42],
    popupAnchor: [0, -42],
  });

export default function MapComponent({
  route,
  userLocation,
  onRouteCalculated,
}: MapComponentProps) {
  const mapRef = useRef<L.Map | null>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const markersRef = useRef<L.Marker[]>([]);
  const polylineRef = useRef<L.Polyline | null>(null);
  const arrownMarkersRef = useRef<L.Marker[]>([]);
  const userMarkerRef = useRef<L.Marker | null>(null);

  // Keep a ref of onRouteCalculated to avoid triggering useEffect when it changes
  const onRouteCalculatedRef = useRef(onRouteCalculated);
  useEffect(() => {
    onRouteCalculatedRef.current = onRouteCalculated;
  }, [onRouteCalculated]);

  // Create stable keys for route points and user location
  const routePointsKey = JSON.stringify(route.points);
  const userLocKey = userLocation ? `${userLocation.lat},${userLocation.lng}` : "";

  useEffect(() => {
    if (!mapContainerRef.current) return;

    if (!mapRef.current) {
      mapRef.current = L.map(mapContainerRef.current, {
        center: [12.8654, -85.2072],
        zoom: 8,
        zoomControl: true,
      });

      L.tileLayer("https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png", {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>, &copy; <a href="https://carto.com/">CARTO</a>',
        maxZoom: 19,
        subdomains: "abcd",
      }).addTo(mapRef.current);
    }

    markersRef.current.forEach((m) => m.remove());
    markersRef.current = [];
    arrownMarkersRef.current.forEach((m) => m.remove());
    arrownMarkersRef.current = [];
    if (polylineRef.current) {
      polylineRef.current.remove();
      polylineRef.current = null;
    }
    if (userMarkerRef.current) {
      userMarkerRef.current.remove();
      userMarkerRef.current = null;
    }

    const allLatLngs: L.LatLngExpression[] = [];

    // User location marker (Google-style blue dot)
    if (userLocation && mapRef.current) {
      const userLatLng: L.LatLngExpression = [userLocation.lat, userLocation.lng];
      allLatLngs.push(userLatLng);

      const userIcon = L.divIcon({
        className: "",
        html: `
          <div style="position:relative;width:24px;height:24px;">
            <div style="position:absolute;inset:0;background:#4285F4;border-radius:50%;border:3px solid white;box-shadow:0 2px 6px rgba(0,0,0,0.3);z-index:2;"></div>
            <div style="position:absolute;inset:-6px;background:rgba(66,133,244,0.2);border-radius:50%;animation:pulse-blue 2s ease-out infinite;"></div>
          </div>
          <style>
            @keyframes pulse-blue {
              0%{transform:scale(0.8);opacity:1}
              100%{transform:scale(2);opacity:0}
            }
          </style>
        `,
        iconSize: [24, 24],
        iconAnchor: [12, 12],
      });

      userMarkerRef.current = L.marker(userLatLng, { icon: userIcon }).addTo(mapRef.current);
      userMarkerRef.current.bindPopup(`
        <div style="font-family:system-ui,sans-serif;padding:4px;min-width:150px;">
          <p style="margin:0;font-size:13px;font-weight:700;color:#1e293b;">📍 Tu ubicación</p>
          <p style="margin:4px 0 0;font-size:11px;color:#64748b;">${userLocation.lat.toFixed(4)}, ${userLocation.lng.toFixed(4)}</p>
        </div>
      `);
    }

    // Build valid points only
    const validRoutePoints = route.points.filter(
      (p) => typeof p.lat === "number" && typeof p.lng === "number" && isFinite(p.lat) && isFinite(p.lng)
    );

    // Destination markers (Google-style pins)
    const routeLatLngs: L.LatLngExpression[] = [];

    validRoutePoints.forEach((point, index) => {
      const latLng: L.LatLngExpression = [point.lat, point.lng];
      routeLatLngs.push(latLng);
      allLatLngs.push(latLng);

      const marker = L.marker(latLng, { icon: googlePinIcon(index + 1) }).addTo(mapRef.current!);

      marker.bindPopup(`
        <div style="font-family:system-ui,sans-serif;padding:4px;min-width:180px;">
          <span style="font-size:10px;font-weight:700;text-transform:uppercase;color:#4285F4;letter-spacing:0.05em;display:block;margin-bottom:2px;">
            ${userLocation ? "Destino" : "Parada #${index + 1}"}
          </span>
          <h3 style="margin:0 0 4px 0;font-size:15px;font-weight:700;color:#1e293b;">${point.name}</h3>
          <p style="margin:0;font-size:12px;color:#64748b;line-height:1.4;">${point.description || "Destino turístico en RutaNica"}</p>
        </div>
      `);

      markersRef.current.push(marker);
    });

    // Build the full point list (user location + destinations)
    const routePoints: L.LatLngExpression[] = [];
    if (userLocation && isFinite(userLocation.lat) && isFinite(userLocation.lng)) {
      routePoints.push([userLocation.lat, userLocation.lng]);
    }
    routeLatLngs.forEach((ll) => routePoints.push(ll));

    // Draw the route:
    // 1. Immediately draw a straight solid blue line so user always sees something
    // 2. Then try OSRM for the real road route and replace it
    if (routePoints.length >= 2 && mapRef.current) {
      polylineRef.current = L.polyline(routePoints, {
        color: "#4285F4",
        weight: 5,
        opacity: 0.7,
      }).addTo(mapRef.current);
    }

    // Try to get OSRM real driving route
    const fetchOSRMRoute = async () => {
      const osrmPoints: { lat: number; lng: number }[] = [];
      if (userLocation && isFinite(userLocation.lat) && isFinite(userLocation.lng)) {
        osrmPoints.push(userLocation);
      }
      validRoutePoints.forEach((p) => osrmPoints.push({ lat: p.lat, lng: p.lng }));

      if (osrmPoints.length < 2) {
        if (onRouteCalculatedRef.current) onRouteCalculatedRef.current(0, 0);
        return;
      }

      const coordsString = osrmPoints.map((p) => `${p.lng},${p.lat}`).join(";");

      try {
        const response = await fetch(
          `https://router.project-osrm.org/route/v1/driving/${coordsString}?overview=full&geometries=geojson`
        );
        const data = await response.json();

        if (data.code === "Ok" && data.routes && data.routes.length > 0 && mapRef.current) {
          // Remove the straight line and draw the real route
          if (polylineRef.current) polylineRef.current.remove();

          const osrmRoute = data.routes[0];
          const routeCoords = osrmRoute.geometry.coordinates.map(
            (coord: [number, number]) => [coord[1], coord[0]]
          );

          polylineRef.current = L.polyline(routeCoords, {
            color: "#4285F4",
            weight: 6,
            opacity: 0.9,
          }).addTo(mapRef.current);

          // Arrow markers along route
          if (routeCoords.length > 10) {
            const interval = Math.max(1, Math.floor(routeCoords.length / 5));
            for (let i = interval; i < routeCoords.length - 1; i += interval) {
              const arrowIcon = L.divIcon({
                className: "",
                html: `<div style="font-size:16px;color:#4285F4;text-shadow:0 0 3px white,0 0 3px white;">➤</div>`,
                iconSize: [16, 16],
                iconAnchor: [8, 8],
              });
              const arrow = L.marker(routeCoords[i] as L.LatLngExpression, {
                icon: arrowIcon,
              }).addTo(mapRef.current);
              arrownMarkersRef.current.push(arrow);
            }
          }

          if (onRouteCalculatedRef.current) {
            onRouteCalculatedRef.current(osrmRoute.distance, osrmRoute.duration);
          }
        }
      } catch (err) {
        console.error("OSRM route fetch failed, keeping straight line:", err);
      }
    };

    if (routePoints.length >= 2) {
      fetchOSRMRoute();
    } else if (onRouteCalculatedRef.current) {
      onRouteCalculatedRef.current(0, 0);
    }

    // Fit map bounds
    if (allLatLngs.length > 0 && mapRef.current) {
      const bounds = L.latLngBounds(allLatLngs);
      mapRef.current.fitBounds(bounds, { padding: [80, 80], maxZoom: 15 });
    }

    return () => {
      markersRef.current.forEach((m) => m.remove());
      arrownMarkersRef.current.forEach((m) => m.remove());
      if (polylineRef.current) polylineRef.current.remove();
      if (userMarkerRef.current) userMarkerRef.current.remove();
    };
  }, [route.id, routePointsKey, userLocKey]);

  return <div ref={mapContainerRef} className="h-full w-full" />;
}
