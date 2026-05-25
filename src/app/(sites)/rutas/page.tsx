"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  MapPin,
  Navigation,
  Clock,
  Star,
  Heart,
  Route,
  Compass,
  ArrowRight,
  Search,
  LocateFixed,
  Trash2,
  RefreshCw,
  X,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import dynamic from "next/dynamic";
import { Navbar } from "../navbar/nabvar";
import { getUserRoutes } from "../actions/getUserRoutes";

import { searchDestinations } from "../actions/searchDestinations";
import { deleteRoute } from "../actions/deleteRoute";

// Import map component dynamically to avoid SSR issues
const MapComponent = dynamic(
  () => import("@/app/(sites)/rutas/components/map-components"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full items-center justify-center bg-slate-100">
        <div className="text-center">
          <div className="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-4 border-[#00bfbf] border-t-transparent" />
          <p className="text-sm text-slate-500">Cargando mapa interactivo...</p>
        </div>
      </div>
    ),
  }
);

// ───────────────── Component ─────────────────

export default function RutasPage() {
  const [routes, setRoutes] = useState<any[]>([]);
  const [selectedRoute, setSelectedRoute] = useState<any>(null);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [loading, setLoading] = useState(true);


  // User location
  const [userLocation, setUserLocation] = useState<{
    lat: number;
    lng: number;
  } | null>(null);
  const [locatingUser, setLocatingUser] = useState(false);
  const [locationError, setLocationError] = useState<string | null>(null);

  // Search
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showSearchResults, setShowSearchResults] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const searchDebounceRef = useRef<NodeJS.Timeout | null>(null);

  // Deleting
  const [deletingRouteId, setDeletingRouteId] = useState<number | null>(null);

  // OSRM metrics
  const [routeMetrics, setRouteMetrics] = useState<{
    [routeId: number]: { distance: string; duration: string };
  }>({});

  // Keep refs of selectedRoute to prevent loadRoutes from re-triggering and overwriting state
  const selectedRouteRef = useRef<any>(null);
  useEffect(() => {
    selectedRouteRef.current = selectedRoute;
  }, [selectedRoute]);

  // ─── Load routes ───
  const loadRoutes = useCallback(
    async (autoSelectId?: number) => {
      setLoading(true);
      try {
        const dbRoutes = await getUserRoutes();
        const mappedRoutes = dbRoutes.map((dbRoute: any) => ({
          id: dbRoute.id,
          name: dbRoute.name,
          description: dbRoute.description || "Ruta personalizada",
          duration: "Calculando...",
          distance: "Calculando...",
          difficulty: "Tu ritmo",
          rating: (4.8 + (dbRoute.id % 3) * 0.1).toFixed(1),
          reviews: Math.floor(10 + (dbRoute.id % 5) * 4),
          category: "Mis Rutas",
          icon: Route,
          color: "bg-[#00bfbf]",
          points: dbRoute.stops.map((stop: any) => ({
            id: stop.destination.id,
            name: stop.destination.name,
            lat: stop.destination.latitude || 12.115,
            lng: stop.destination.longitude || -86.236,
            description: stop.destination.description || "",
            type: "custom",
          })),
        }));

        setRoutes(mappedRoutes);

        if (mappedRoutes.length > 0) {
          if (autoSelectId) {
            const target = mappedRoutes.find(
              (r: any) => r.id === autoSelectId
            );
            setSelectedRoute(target || mappedRoutes[0]);
          } else if (selectedRouteRef.current?.id === -1) {
            // Keep the current searched temporary route
          } else if (
            !selectedRouteRef.current ||
            !mappedRoutes.some((r: any) => r.id === selectedRouteRef.current.id)
          ) {
            setSelectedRoute(mappedRoutes[0]);
          } else {
            const current = mappedRoutes.find(
              (r: any) => r.id === selectedRouteRef.current.id
            );
            setSelectedRoute(current || mappedRoutes[0]);
          }
        } else if (selectedRouteRef.current?.id !== -1) {
          // Only clear if the selected route is not a searched destination (id === -1)
          setSelectedRoute(null);
        }
      } catch (err) {
        console.error("Error loading routes:", err);
      } finally {
        setLoading(false);
      }
    },
    []
  );

  useEffect(() => {
    loadRoutes();
  }, [loadRoutes]);

  // ─── Close search results on outside click ───
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setShowSearchResults(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // ─── Search debounce ───
  useEffect(() => {
    if (searchDebounceRef.current) clearTimeout(searchDebounceRef.current);

    if (searchQuery.trim().length < 2) {
      setSearchResults([]);
      setShowSearchResults(false);
      return;
    }

    searchDebounceRef.current = setTimeout(async () => {
      setIsSearching(true);
      const results = await searchDestinations(searchQuery);
      setSearchResults(results);
      setShowSearchResults(true);
      setIsSearching(false);
    }, 350);
  }, [searchQuery]);

  // ─── Handlers ───
  const toggleFavorite = (id: number) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((fav) => fav !== id) : [...prev, id]
    );
  };

  const handleRouteCalculated = (
    routeId: number,
    distance: number,
    duration: number
  ) => {
    if (distance === 0 && duration === 0) {
      setRouteMetrics((prev) => ({
        ...prev,
        [routeId]: { distance: "N/A", duration: "—" },
      }));
      return;
    }

    const distanceStr = (distance / 1000).toFixed(1) + " km";
    let durationStr = "";
    const minutes = Math.round(duration / 60);
    if (minutes < 60) {
      durationStr = `${minutes} min`;
    } else {
      const hours = Math.floor(minutes / 60);
      const remainingMins = minutes % 60;
      durationStr = `${hours}h ${remainingMins > 0 ? `${remainingMins}m` : ""}`;
    }

    setRouteMetrics((prev) => ({
      ...prev,
      [routeId]: { distance: distanceStr, duration: durationStr },
    }));

    if (selectedRoute && selectedRoute.id === routeId) {
      setSelectedRoute((prev: any) => ({
        ...prev,
        distance: distanceStr,
        duration: durationStr,
      }));
    }
  };

  const handleLocateUser = () => {
    if (!navigator.geolocation) {
      setLocationError("Tu navegador no soporta geolocalización.");
      return;
    }
    setLocatingUser(true);
    setLocationError(null);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setLocatingUser(false);
      },
      (err) => {
        setLocationError(
          err.code === 1
            ? "Permiso de ubicación denegado."
            : "No se pudo obtener tu ubicación."
        );
        setLocatingUser(false);
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const handleClearLocation = () => {
    setUserLocation(null);
    setLocationError(null);
  };

  const handleDeleteRoute = async (routeId: number) => {
    if (!confirm("¿Estás seguro de que deseas eliminar esta ruta?")) return;
    setDeletingRouteId(routeId);
    const res = await deleteRoute(routeId);
    setDeletingRouteId(null);
    if (res.success) {
      await loadRoutes();
    } else {
      alert(res.error || "Error al eliminar.");
    }
  };

  const handleSearchResultClick = (destination: any) => {
    if (destination.latitude && destination.longitude) {
      const tempRoute = {
        id: -1,
        name: destination.name,
        description: destination.location,
        duration: "—",
        distance: "—",
        difficulty: "—",
        rating: "—",
        reviews: 0,
        category: destination.category?.name || "",
        icon: Route,
        color: "bg-[#00bfbf]",
        points: [
          {
            id: destination.id,
            name: destination.name,
            lat: destination.latitude,
            lng: destination.longitude,
            description: destination.location,
            type: "search",
          },
        ],
      };
      setSelectedRoute(tempRoute);
    } else {
      toast.error("Este destino no tiene coordenadas de ubicación. El administrador debe asignarle una ubicación en el mapa.");
    }
    setShowSearchResults(false);
    setSearchQuery(destination.name);
  };

  // ─── Loading screen ───
  if (loading && routes.length === 0) {
    return (
      <div className="flex h-screen items-center justify-center bg-[#00bfbf]">
        <div className="text-center bg-white p-8 rounded-3xl shadow-xl max-w-sm animate-in fade-in">
          <div className="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-4 border-[#00bfbf] border-t-transparent" />
          <p className="text-lg font-bold text-slate-700">
            Cargando tus rutas...
          </p>
        </div>
      </div>
    );
  }

  // ─── Main render ───
  return (
    <div className="flex h-screen flex-col bg-[#00bfbf] overflow-hidden">
      <Navbar />

      <div className="mt-16 flex flex-1 overflow-hidden">
        {/* ═══════════════ SIDEBAR ═══════════════ */}
        <div className="w-full overflow-y-auto border-r border-slate-200 bg-white lg:w-[420px] flex flex-col">
          <div className="p-5 flex-shrink-0 space-y-3">
            {/* Title */}
            <div>
              <h1 className="font-sans text-xl font-black text-slate-900">
                🗺️ Rutas Turísticas
              </h1>
              <p className="text-[11px] text-slate-400 mt-0.5">
                Busca destinos, genera rutas y navega por carretera
              </p>
            </div>

            {/* ─── Search bar ─── */}
            <div ref={searchRef} className="relative">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Buscar destino en Nicaragua..."
                  className="w-full h-11 pl-10 pr-9 rounded-xl border border-slate-200 bg-slate-50 text-sm font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#00bfbf]/40 focus:border-[#00bfbf] transition-all"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => {
                    if (searchResults.length > 0) setShowSearchResults(true);
                  }}
                />
                {searchQuery && (
                  <button
                    onClick={() => {
                      setSearchQuery("");
                      setSearchResults([]);
                      setShowSearchResults(false);
                    }}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              {/* Search results dropdown */}
              {showSearchResults && (
                <div className="absolute left-0 right-0 top-full mt-1 bg-white rounded-xl border border-slate-200 shadow-xl z-50 max-h-72 overflow-y-auto">
                  {isSearching ? (
                    <div className="flex items-center justify-center py-6">
                      <Loader2 className="h-5 w-5 animate-spin text-[#00bfbf]" />
                      <span className="ml-2 text-sm text-slate-500">
                        Buscando...
                      </span>
                    </div>
                  ) : searchResults.length === 0 ? (
                    <div className="py-6 text-center text-sm text-slate-400">
                      No se encontraron resultados
                    </div>
                  ) : (
                    searchResults.map((dest) => (
                      <button
                        key={dest.id}
                        onClick={() => handleSearchResultClick(dest)}
                        className="w-full flex items-center gap-3 px-4 py-3 hover:bg-slate-50 transition-colors text-left border-b border-slate-50 last:border-0"
                      >
                        {dest.image ? (
                          <img
                            src={dest.image}
                            alt={dest.name}
                            className="h-10 w-10 rounded-lg object-cover flex-shrink-0"
                          />
                        ) : (
                          <div className="h-10 w-10 rounded-lg bg-[#e6fbfb] flex items-center justify-center flex-shrink-0">
                            <MapPin className="h-4 w-4 text-[#00bfbf]" />
                          </div>
                        )}
                        <div className="min-w-0 flex-1">
                          <p className="font-bold text-sm text-slate-800 truncate">
                            {dest.name}
                          </p>
                          <p className="text-[11px] text-slate-400 truncate">
                            {dest.location}
                            {dest.category?.name
                              ? ` · ${dest.category.name}`
                              : ""}
                          </p>
                        </div>
                        <ArrowRight className="h-3.5 w-3.5 text-slate-300 flex-shrink-0" />
                      </button>
                    ))
                  )}
                </div>
              )}
            </div>

            {/* ─── User location ─── */}
            <div className="flex gap-2">
              <Button
                variant="outline"
                className={`flex-1 h-10 rounded-xl text-xs font-bold gap-2 transition-all ${
                  userLocation
                    ? "border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-100"
                    : "border-slate-200 text-slate-600 hover:border-[#00bfbf] hover:text-[#00bfbf]"
                }`}
                onClick={userLocation ? handleClearLocation : handleLocateUser}
                disabled={locatingUser}
              >
                {locatingUser ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <LocateFixed className="h-3.5 w-3.5" />
                )}
                {userLocation
                  ? "📍 Ubicación activa"
                  : locatingUser
                  ? "Localizando..."
                  : "Mi ubicación"}
              </Button>

              {userLocation && (
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-10 w-10 rounded-xl text-slate-400 hover:text-red-500"
                  onClick={handleClearLocation}
                  title="Quitar ubicación"
                >
                  <X className="h-4 w-4" />
                </Button>
              )}
            </div>

            {locationError && (
              <p className="text-xs text-red-500 font-medium -mt-1">
                {locationError}
              </p>
            )}

          </div>

          {/* ─── Routes list ─── */}
          <div className="flex-1 overflow-y-auto px-5 pb-5 space-y-3">
            {routes.length === 0 ? (
              <div className="text-center py-14">
                <Compass className="h-14 w-14 text-slate-200 mx-auto mb-4" />
                <p className="text-sm text-slate-500 font-bold">
                  No tienes rutas guardadas
                </p>
                <p className="text-xs text-slate-400 mt-1 max-w-[240px] mx-auto">
                  Genera una ruta inteligente o busca un destino para comenzar tu
                  aventura.
                </p>
              </div>
            ) : (
              routes.map((route) => {
                const Icon = route.icon;
                const isSelected = selectedRoute?.id === route.id;
                const dVal =
                  routeMetrics[route.id]?.distance || route.distance;
                const tVal =
                  routeMetrics[route.id]?.duration || route.duration;

                return (
                  <div
                    key={route.id}
                    onClick={() => setSelectedRoute(route)}
                    className={`cursor-pointer rounded-2xl border-2 p-4 transition-all hover:shadow-md group ${
                      isSelected
                        ? "border-[#00bfbf] bg-[#f0fefe] shadow-sm"
                        : "border-slate-100 bg-white hover:border-slate-200"
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-start gap-3 min-w-0 flex-1">
                        <div className="rounded-xl p-2 bg-[#00bfbf] text-white flex-shrink-0">
                          <Icon className="h-4 w-4" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <h3 className="font-bold text-slate-800 text-sm leading-tight truncate">
                            {route.name}
                          </h3>
                          <p className="text-[11px] text-slate-400 mt-0.5 truncate">
                            {route.description}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 flex-shrink-0 ml-2">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleFavorite(route.id);
                          }}
                          className="rounded-full p-1.5 hover:bg-slate-100 transition-colors"
                        >
                          <Heart
                            className={`h-4 w-4 ${
                              favorites.includes(route.id)
                                ? "fill-red-500 text-red-500"
                                : "text-slate-300"
                            }`}
                          />
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteRoute(route.id);
                          }}
                          disabled={deletingRouteId === route.id}
                          className="rounded-full p-1.5 hover:bg-red-50 text-slate-300 hover:text-red-500 transition-colors"
                          title="Eliminar ruta"
                        >
                          {deletingRouteId === route.id ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                          ) : (
                            <Trash2 className="h-4 w-4" />
                          )}
                        </button>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1.5 mb-2">
                      <Badge
                        variant="secondary"
                        className="flex items-center gap-1 bg-slate-50 border border-slate-100 font-bold text-[10px] text-slate-600 h-6"
                      >
                        <Clock className="h-3 w-3 text-[#00bfbf]" />
                        {tVal}
                      </Badge>
                      <Badge
                        variant="secondary"
                        className="flex items-center gap-1 bg-slate-50 border border-slate-100 font-bold text-[10px] text-slate-600 h-6"
                      >
                        <Navigation className="h-3 w-3 text-[#00bfbf]" />
                        {dVal}
                      </Badge>
                    </div>

                    <div className="flex items-center justify-between text-[11px]">
                      <div className="flex items-center gap-1 text-slate-500 font-semibold">
                        <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                        {route.rating}
                        <span className="text-slate-300 font-normal">
                          ({route.reviews})
                        </span>
                      </div>
                      <div className="flex items-center gap-1 text-slate-500 font-semibold">
                        <MapPin className="h-3 w-3 text-[#00bfbf]" />
                        {route.points.length} paradas
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* ═══════════════ MAP PANEL ═══════════════ */}
        <div className="relative flex-1 h-full">
          {selectedRoute ? (
            <>
              <MapComponent
                route={selectedRoute}
                userLocation={userLocation}
                onRouteCalculated={(dist, dur) =>
                  handleRouteCalculated(selectedRoute.id, dist, dur)
                }
              />

              {/* ─── Route info overlay ─── */}
              <div className="absolute left-4 top-4 z-[1000] w-[calc(100%-2rem)] lg:w-80">
                <div className="rounded-2xl bg-white/95 backdrop-blur-md shadow-2xl border border-slate-100 p-4 max-h-[70vh] overflow-y-auto">
                  {/* Header */}
                  <div className="flex items-start gap-3 mb-3">
                    <div className="rounded-xl p-2 bg-[#00bfbf] text-white flex-shrink-0">
                      <Route className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h2 className="font-black text-base text-slate-900 leading-snug truncate">
                        {selectedRoute.name}
                      </h2>
                      <p className="text-[11px] text-slate-400 mt-0.5 truncate">
                        {selectedRoute.description}
                      </p>
                    </div>
                  </div>

                  {/* Metric pills */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    <Badge className="flex items-center gap-1 bg-[#00bfbf] text-white font-bold text-[11px] py-1 px-2.5 rounded-full">
                      <Clock className="h-3 w-3" />
                      {routeMetrics[selectedRoute.id]?.duration ||
                        selectedRoute.duration}
                    </Badge>
                    <Badge className="flex items-center gap-1 bg-[#00bfbf] text-white font-bold text-[11px] py-1 px-2.5 rounded-full">
                      <Navigation className="h-3 w-3" />
                      {routeMetrics[selectedRoute.id]?.distance ||
                        selectedRoute.distance}
                    </Badge>
                  </div>

                  {/* Origin: user location */}
                  {userLocation && (
                    <div className="flex items-center gap-2 mb-3 px-2 py-1.5 rounded-lg bg-blue-50 border border-blue-100">
                      <div className="h-3 w-3 rounded-full bg-blue-500 ring-2 ring-blue-200 flex-shrink-0" />
                      <span className="text-xs font-bold text-blue-700">
                        Tu ubicación actual
                      </span>
                    </div>
                  )}

                  {/* Stops timeline */}
                  <div className="space-y-2">
                    <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                      <MapPin className="h-3 w-3 text-[#00bfbf]" />
                      Itinerario
                    </h3>
                    <div className="border-l-2 border-slate-100 ml-2 pl-4 space-y-2.5">
                      {selectedRoute.points.map(
                        (point: any, index: number) => (
                          <div key={point.id} className="relative">
                            <div className="absolute -left-[23px] top-1 h-4 w-4 rounded-full bg-[#00bfbf] text-[9px] font-black text-white flex items-center justify-center ring-[3px] ring-white">
                              {index + 1}
                            </div>
                            <p className="font-bold text-slate-800 text-xs leading-tight">
                              {point.name}
                            </p>
                            {point.description && (
                              <p className="text-[10px] text-slate-400 mt-0.5 line-clamp-1">
                                {point.description}
                              </p>
                            )}
                          </div>
                        )
                      )}
                    </div>
                  </div>

                  {/* Action buttons */}
                  <div className="mt-4 flex gap-2">
                    <Button
                      className="flex-1 bg-[#00bfbf] hover:bg-[#00a8a8] text-white font-bold h-10 rounded-xl text-xs shadow-md"
                      onClick={() =>
                        alert(
                          "¡Buen viaje! Tu navegador GPS iniciaría la navegación."
                        )
                      }
                    >
                      🚗 Comenzar
                    </Button>
                    {selectedRoute.id !== -1 && (
                      <Button
                        variant="outline"
                        className="h-10 rounded-xl border-slate-200 text-slate-500 hover:text-red-500 hover:border-red-200 hover:bg-red-50 text-xs font-bold gap-1.5"
                        onClick={() => handleDeleteRoute(selectedRoute.id)}
                        disabled={deletingRouteId === selectedRoute.id}
                      >
                        {deletingRouteId === selectedRoute.id ? (
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        ) : (
                          <RefreshCw className="h-3.5 w-3.5" />
                        )}
                        Regenerar
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="flex h-full items-center justify-center bg-slate-50">
              <div className="text-center p-8 max-w-xs">
                <Compass className="h-16 w-16 text-slate-200 mx-auto mb-4" />
                <h3 className="text-base font-black text-slate-800 mb-2">
                  Explora Nicaragua
                </h3>
                <p className="text-xs text-slate-400 mb-6 leading-relaxed">
                  Busca un destino, activa tu ubicación y genera rutas
                  inteligentes para planificar tu viaje.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
