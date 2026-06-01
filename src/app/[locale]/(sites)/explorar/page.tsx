"use client";

import { useState } from "react";
import { Search, MapPin, Star, Heart, Filter } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Navbar } from "../navbar/nabvar";
import { ReservationModal } from "./ReservationModal";
import { categories, destinations } from "./data";

export default function ExplorarPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [favorites, setFavorites] = useState<string[]>([]);

  const filteredDestinations = destinations.filter((dest) => {
    const matchesCategory = !selectedCategory || dest.category === selectedCategory;
    const matchesSearch =
      !searchQuery ||
      dest.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dest.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const toggleFavorite = (name: string) => {
    setFavorites((prev) =>
      prev.includes(name) ? prev.filter((fav) => fav !== name) : [...prev, name]
    );
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <div className="relative h-[220px] sm:h-[280px] md:h-[340px] overflow-hidden">
        <Image
          src="/beautiful-nicaraguan-beach-sunset-with-palm-trees-.jpg"
          alt="Nicaragua"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-background" />
        <div className="relative mx-auto flex h-full max-w-7xl flex-col items-center justify-center px-4 text-center">
          <h1 className="mb-2 font-sans text-3xl font-bold text-white sm:text-4xl md:text-5xl">
            Explora Nicaragua
          </h1>
          <p className="mb-6 max-w-2xl text-xs sm:text-sm md:text-base text-white/90">
            Descubre playas paradisíacas, volcanes activos, ciudades coloniales y la rica cultura nicaragüense
          </p>

          {/* Search Bar */}
          <div className="w-full max-w-3xl">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Buscar destinos, ciudades, actividades..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-14 rounded-full border-0 bg-white pl-12 pr-4 text-base shadow-lg focus-visible:ring-2 focus-visible:ring-blue-500"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Categories */}
        <div className="mb-12">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-2xl font-bold">Categorías</h2>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSelectedCategory(null)}
              className={!selectedCategory ? "text-blue-600" : ""}
            >
              Ver todas
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
            {categories.map((category) => {
              const Icon = category.icon;
              const isSelected = selectedCategory === category.name;
              return (
                <button
                  key={category.name}
                  onClick={() => setSelectedCategory(isSelected ? null : category.name)}
                  className={`flex flex-col items-center gap-3 rounded-xl border-2 p-4 transition-all hover:scale-105 ${isSelected
                      ? "border-blue-600 bg-blue-50"
                      : "border-border bg-card hover:border-blue-300"
                    }`}
                >
                  <div className={`rounded-full p-3 ${category.color}`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <span className="text-center text-sm font-medium">{category.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Destinations */}
        <div>
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-2xl font-bold">
              {selectedCategory || "Todos los Destinos"}
            </h2>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Filter className="h-4 w-4" />
              {filteredDestinations.length} lugares
            </div>
          </div>

          <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 max-w-sm sm:max-w-none mx-auto">
            {filteredDestinations.map((destination) => (
              <div
                key={destination.name}
                className="group overflow-hidden rounded-xl border border-border bg-card shadow-md transition-all hover:shadow-lg"
              >
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={destination.image || "/placeholder.svg"}
                    alt={destination.name}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <button
                    onClick={() => toggleFavorite(destination.name)}
                    className="absolute right-2 top-2 rounded-full bg-white/90 p-1.5 backdrop-blur-sm hover:bg-white"
                  >
                    <Heart
                      className={`h-4 w-4 ${favorites.includes(destination.name)
                          ? "fill-red-500 text-red-500"
                          : "text-gray-600"
                        }`}
                    />
                  </button>
                </div>

                <div className="p-4">
                  <h3 className="mb-1 text-lg font-semibold">{destination.name}</h3>
                  <div className="mb-2 flex items-center gap-1 text-xs text-muted-foreground">
                    <MapPin className="h-3 w-3" />
                    {destination.location}
                  </div>
                  <p className="mb-2 text-sm text-muted-foreground">{destination.description}</p>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-1">
                      <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-semibold">{destination.rating}</span>
                    </div>
                    <span className="text-sm font-semibold text-blue-600">{destination.price}</span>
                  </div>

                  {/* Modal de Reserva */}
                  <ReservationModal destinationName={destination.name} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* No Results */}
        {filteredDestinations.length === 0 && (
          <div className="py-20 text-center">
            <MapPin className="mx-auto mb-4 h-16 w-16 text-muted-foreground" />
            <h3 className="mb-2 text-xl font-semibold">No se encontraron destinos</h3>
            <p className="text-muted-foreground">Intenta con otra búsqueda o categoría</p>
          </div>
        )}
      </div>
    </div>
  );
}
