"use client";

import { useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { MapPin, Search, Loader2 } from "lucide-react";
import { geocodeLocation } from "@/app/actions/geocodeLocation";

delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

interface LocationPickerProps {
  latitude: number | null;
  longitude: number | null;
  onLocationChange: (lat: number, lng: number) => void;
}

export default function LocationPicker({ latitude, longitude, onLocationChange }: LocationPickerProps) {
  const mapRef = useRef<L.Map | null>(null);
  const markerRef = useRef<L.Marker | null>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [searching, setSearching] = useState(false);
  const [searchResults, setSearchResults] = useState<{ lat: number; lng: number; name: string }[]>([]);
  const [showResults, setShowResults] = useState(false);

  const hasCoords = latitude !== null && longitude !== null;

  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: hasCoords ? [latitude!, longitude!] : [12.8654, -85.2072],
      zoom: hasCoords ? 14 : 7,
      zoomControl: true,
    });

    L.tileLayer("https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>, &copy; <a href="https://carto.com/">CARTO</a>',
      maxZoom: 19,
      subdomains: "abcd",
    }).addTo(map);

    map.on("click", (e: L.LeafletMouseEvent) => {
      const { lat, lng } = e.latlng;
      placeMarker(lat, lng);
      onLocationChange(lat, lng);
    });

    if (hasCoords) {
      const marker = L.marker([latitude!, longitude!], { draggable: true }).addTo(map);
      marker.on("dragend", () => {
        const pos = marker.getLatLng();
        onLocationChange(pos.lat, pos.lng);
      });
      markerRef.current = marker;
    }

    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, [latitude, longitude]);

  const placeMarker = (lat: number, lng: number) => {
    if (!mapRef.current) return;
    if (markerRef.current) markerRef.current.remove();

    const marker = L.marker([lat, lng], { draggable: true }).addTo(mapRef.current);
    marker.on("dragend", () => {
      const pos = marker.getLatLng();
      onLocationChange(pos.lat, pos.lng);
    });
    markerRef.current = marker;
  };

  const handleSearch = async (q: string) => {
    setSearchQuery(q);
    if (q.trim().length < 3) {
      setSearchResults([]);
      setShowResults(false);
      return;
    }

    setSearching(true);
    try {
      const results = await geocodeLocation(q);
      setSearchResults(results);
      setShowResults(true);
    } catch {
      setSearchResults([]);
      setShowResults(true);
    } finally {
      setSearching(false);
    }
  };

  const selectResult = (lat: number, lng: number) => {
    if (mapRef.current) {
      mapRef.current.setView([lat, lng], 14);
    }
    placeMarker(lat, lng);
    onLocationChange(lat, lng);
    setShowResults(false);
    setSearchQuery("");
  };

  const currentLocation = `${
    hasCoords ? `${latitude!.toFixed(4)}, ${longitude!.toFixed(4)}` : "No seleccionada"
  }`;

  return (
    <div className="space-y-3">
      <Label>Ubicación en el mapa</Label>

      {/* Search */}
      <div className="relative">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="Buscar lugar en Nicaragua..."
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
            onFocus={() => searchResults.length > 0 && setShowResults(true)}
            className="w-full h-10 pl-10 pr-4 rounded-xl border border-slate-200 bg-white text-sm font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500 transition-all"
          />
          {searching && (
            <Loader2 className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 animate-spin text-slate-400" />
          )}
        </div>

        {showResults && (
          <div className="absolute left-0 right-0 top-full mt-1 bg-white rounded-xl border border-slate-200 shadow-xl z-[9999] max-h-48 overflow-y-auto">
            {searchResults.length > 0 ? (
              searchResults.map((r, i) => (
                <button
                  key={i}
                  onClick={() => selectResult(r.lat, r.lng)}
                  className="w-full flex items-center gap-2 px-4 py-2.5 hover:bg-blue-50 transition-colors text-left border-b border-slate-50 last:border-0"
                >
                  <MapPin className="h-4 w-4 text-blue-500 flex-shrink-0" />
                  <span className="text-sm text-slate-700 truncate">{r.name}</span>
                </button>
              ))
            ) : !searching ? (
              <div className="px-4 py-3 text-sm text-slate-400 text-center">
                No se encontraron resultados. Escribe un lugar de Nicaragua o haz clic en el mapa.
              </div>
            ) : null}
          </div>
        )}
      </div>

      {/* Map */}
      <div className="relative overflow-hidden rounded-2xl border border-slate-200">
        <div ref={mapContainerRef} className="h-64 w-full" />
        <div className="absolute bottom-3 left-3 z-[1000]">
          <div className="flex items-center gap-1.5 bg-white/90 backdrop-blur-sm rounded-lg px-3 py-1.5 shadow-md text-xs font-medium text-slate-600 border border-slate-100">
            <MapPin className="h-3.5 w-3.5 text-blue-500" />
            {currentLocation}
          </div>
        </div>
      </div>

      <p className="text-xs text-slate-500">
        Haz clic en el mapa para marcar la ubicación exacta o busca un lugar arriba. Arrastra el marcador para ajustar.
      </p>
    </div>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return <label className="text-sm font-medium text-slate-700">{children}</label>;
}
