"use client";

import { useState } from "react";

import {
  MapPin,
  Navigation,
  Clock,
  Star,
  Heart,
  Filter,
  ChevronDown,
  Route,
  Mountain,
  Waves,
  Building2,
  TreePine,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import dynamic from "next/dynamic";
import { Navbar } from "../navbar/nabvar";

// Import map component dynamically to avoid SSR issues
const MapComponent = dynamic(
  () => import("@/app/(sites)/rutas/components/map-components"),
  {
    ssr: false,
    loading: () => (
      <div className='flex h-full items-center justify-center bg-muted'>
        <div className='text-center'>
          <div className='mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-4 border-blue-600 border-t-transparent' />
          <p className='text-sm text-muted-foreground'>Cargando mapa...</p>
        </div>
      </div>
    ),
  }
);

const routes = [
  {
    id: 1,
    name: "Ruta Colonial del Pacífico",
    description: "Explora las ciudades coloniales de Granada y León",
    duration: "3 días",
    distance: "180 km",
    difficulty: "Fácil",
    rating: 4.9,
    reviews: 234,
    category: "Ciudades Coloniales",
    icon: Building2,
    color: "bg-amber-500",
    points: [
      {
        id: 1,
        name: "Catedral de Granada",
        lat: 11.9344,
        lng: -85.956,
        description: "Arquitectura colonial española del siglo XVI",
        type: "cultural",
      },
      {
        id: 2,
        name: "Volcán Masaya",
        lat: 11.9842,
        lng: -86.1681,
        description: "Volcán activo con lago de lava visible",
        type: "nature",
      },
      {
        id: 3,
        name: "León Viejo",
        lat: 12.3781,
        lng: -86.615,
        description: "Ruinas de la antigua ciudad de León",
        type: "cultural",
      },
    ],
  },
  {
    id: 2,
    name: "Aventura en Volcanes",
    description: "Recorre los volcanes más impresionantes de Nicaragua",
    duration: "4 días",
    distance: "250 km",
    difficulty: "Moderada",
    rating: 4.8,
    reviews: 189,
    category: "Volcanes",
    icon: Mountain,
    color: "bg-orange-500",
    points: [
      {
        id: 4,
        name: "Volcán Masaya",
        lat: 11.9842,
        lng: -86.1681,
        description: "Volcán activo con lago de lava",
        type: "nature",
      },
      {
        id: 5,
        name: "Volcán Mombacho",
        lat: 11.8261,
        lng: -85.9825,
        description: "Reserva natural con bosque nuboso",
        type: "nature",
      },
      {
        id: 6,
        name: "Isla de Ometepe",
        lat: 11.4442,
        lng: -85.5714,
        description: "Isla con dos volcanes gemelos",
        type: "nature",
      },
    ],
  },
  {
    id: 3,
    name: "Paraíso de Playas",
    description: "Las mejores playas del Pacífico y el Caribe",
    duration: "5 días",
    distance: "320 km",
    difficulty: "Fácil",
    rating: 4.9,
    reviews: 456,
    category: "Playas",
    icon: Waves,
    color: "bg-blue-500",
    points: [
      {
        id: 7,
        name: "San Juan del Sur",
        lat: 11.2531,
        lng: -85.8703,
        description: "Paraíso del surf en el Pacífico",
        type: "beach",
      },
      {
        id: 8,
        name: "Corn Island",
        lat: 12.1833,
        lng: -83.0667,
        description: "Playas caribeñas de arena blanca",
        type: "beach",
      },
      {
        id: 9,
        name: "Playa Maderas",
        lat: 11.2833,
        lng: -85.9167,
        description: "Playa perfecta para surfear",
        type: "beach",
      },
    ],
  },
  {
    id: 4,
    name: "Naturaleza Salvaje",
    description: "Reservas naturales y biodiversidad única",
    duration: "4 días",
    distance: "200 km",
    difficulty: "Moderada",
    rating: 4.7,
    reviews: 167,
    category: "Naturaleza",
    icon: TreePine,
    color: "bg-green-500",
    points: [
      {
        id: 10,
        name: "Laguna de Apoyo",
        lat: 11.9217,
        lng: -86.0369,
        description: "Laguna de cráter cristalina",
        type: "nature",
      },
      {
        id: 11,
        name: "Reserva Bosawás",
        lat: 13.95,
        lng: -84.75,
        description: "Segunda selva tropical más grande de América",
        type: "nature",
      },
      {
        id: 12,
        name: "Río San Juan",
        lat: 11.0667,
        lng: -84.7833,
        description: "Río histórico con fortaleza española",
        type: "nature",
      },
    ],
  },
];

export default function RutasPage() {
  const [selectedRoute, setSelectedRoute] = useState(routes[0]);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [showFilters, setShowFilters] = useState(false);

  const toggleFavorite = (id: number) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((fav) => fav !== id) : [...prev, id]
    );
  };

  return (
    <div className='flex h-screen flex-col bg-[#00bfbf]'>
      <Navbar />

      <div className='mt-16 flex flex-1 overflow-hidden'>
        {/* Sidebar with routes */}
        <div className='w-full overflow-y-auto border-r border-border bg-background lg:w-96'>
          <div className='p-6'>
            <div className='mb-6'>
              <h1 className='mb-2 font-sans text-3xl font-bold'>
                Rutas Turísticas
              </h1>
              <p className='text-sm text-muted-foreground'>
                Descubre las mejores rutas para explorar Nicaragua
              </p>
            </div>

            {/* Filters */}
            <Button
              variant='outline'
              className='mb-4 w-full justify-between bg-transparent'
              onClick={() => setShowFilters(!showFilters)}
            >
              <span className='flex items-center gap-2'>
                <Filter className='h-4 w-4' />
                Filtros
              </span>
              <ChevronDown
                className={`h-4 w-4 transition-transform ${
                  showFilters ? "rotate-180" : ""
                }`}
              />
            </Button>

            {showFilters && (
              <div className='mb-4 rounded-lg border border-border bg-card p-4'>
                <div className='space-y-3'>
                  <div>
                    <label className='mb-2 block text-sm font-medium'>
                      Dificultad
                    </label>
                    <div className='flex flex-wrap gap-2'>
                      <Badge
                        variant='outline'
                        className='cursor-pointer hover:bg-accent'
                      >
                        Fácil
                      </Badge>
                      <Badge
                        variant='outline'
                        className='cursor-pointer hover:bg-accent'
                      >
                        Moderada
                      </Badge>
                      <Badge
                        variant='outline'
                        className='cursor-pointer hover:bg-accent'
                      >
                        Difícil
                      </Badge>
                    </div>
                  </div>
                  <div>
                    <label className='mb-2 block text-sm font-medium'>
                      Duración
                    </label>
                    <div className='flex flex-wrap gap-2'>
                      <Badge
                        variant='outline'
                        className='cursor-pointer hover:bg-accent'
                      >
                        1-2 días
                      </Badge>
                      <Badge
                        variant='outline'
                        className='cursor-pointer hover:bg-accent'
                      >
                        3-4 días
                      </Badge>
                      <Badge
                        variant='outline'
                        className='cursor-pointer hover:bg-accent'
                      >
                        5+ días
                      </Badge>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Routes List */}
            <div className='space-y-4 '>
              {routes.map((route) => {
                const Icon = route.icon;
                const isSelected = selectedRoute.id === route.id;
                return (
                  <div
                    key={route.id}
                    onClick={() => setSelectedRoute(route)}
                    className={`cursor-pointer rounded-xl border-2 p-4 transition-all hover:shadow-md ${
                      isSelected
                        ? "border-blue-600 bg-blue-50 dark:bg-blue-950"
                        : "border-border bg-card hover:border-blue-300"
                    }`}
                  >
                    <div className='mb-3 flex items-start justify-between'>
                      <div className='flex items-start gap-3'>
                        <div className={`rounded-lg p-2 ${route.color}`}>
                          <Icon className='h-5 w-5 text-white' />
                        </div>
                        <div className='flex-1'>
                          <h3 className='mb-1 font-sans text-lg font-semibold'>
                            {route.name}
                          </h3>
                          <p className='text-sm text-muted-foreground text-pretty'>
                            {route.description}
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleFavorite(route.id);
                        }}
                        className='rounded-full p-1 transition-colors hover:bg-accent'
                      >
                        <Heart
                          className={`h-5 w-5 ${
                            favorites.includes(route.id)
                              ? "fill-red-500 text-red-500"
                              : "text-muted-foreground"
                          }`}
                        />
                      </button>
                    </div>

                    <div className='mb-3 flex flex-wrap gap-2'>
                      <Badge
                        variant='secondary'
                        className='flex items-center gap-1'
                      >
                        <Clock className='h-3 w-3' />
                        {route.duration}
                      </Badge>
                      <Badge
                        variant='secondary'
                        className='flex items-center gap-1'
                      >
                        <Navigation className='h-3 w-3' />
                        {route.distance}
                      </Badge>
                      <Badge variant='secondary'>{route.difficulty}</Badge>
                    </div>

                    <div className='flex items-center justify-between'>
                      <div className='flex items-center gap-2'>
                        <div className='flex items-center gap-1'>
                          <Star className='h-4 w-4 fill-yellow-400 text-yellow-400' />
                          <span className='font-semibold'>{route.rating}</span>
                        </div>
                        <span className='text-sm text-muted-foreground'>
                          ({route.reviews} reseñas)
                        </span>
                      </div>
                      <div className='flex items-center gap-1 text-sm text-muted-foreground'>
                        <MapPin className='h-4 w-4' />
                        {route.points.length} paradas
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Map */}
        <div className='relative flex-1'>
          <MapComponent route={selectedRoute} />

          {/* Route Info Overlay */}
          <div className='absolute left-4 top-4 right-4 z-[1000] lg:right-auto lg:w-96'>
            <div className='rounded-xl border border-border bg-background/95 p-4 shadow-lg backdrop-blur-sm'>
              <div className='mb-3 flex items-start justify-between'>
                <div className='flex items-start gap-3'>
                  <div className={`rounded-lg p-2 ${selectedRoute.color}`}>
                    {(() => {
                      const Icon = selectedRoute.icon;
                      return <Icon className='h-5 w-5 text-white' />;
                    })()}
                  </div>
                  <div>
                    <h2 className='mb-1 font-sans text-xl font-bold'>
                      {selectedRoute.name}
                    </h2>
                    <p className='text-sm text-muted-foreground'>
                      {selectedRoute.description}
                    </p>
                  </div>
                </div>
              </div>

              <div className='mb-3 flex flex-wrap gap-2'>
                <Badge className='flex items-center gap-1 bg-blue-600'>
                  <Clock className='h-3 w-3' />
                  {selectedRoute.duration}
                </Badge>
                <Badge className='flex items-center gap-1 bg-blue-600'>
                  <Navigation className='h-3 w-3' />
                  {selectedRoute.distance}
                </Badge>
                <Badge className='bg-blue-600'>
                  {selectedRoute.difficulty}
                </Badge>
              </div>

              <div className='space-y-2'>
                <h3 className='flex items-center gap-2 text-sm font-semibold'>
                  <Route className='h-4 w-4' />
                  Paradas en esta ruta:
                </h3>
                <div className='space-y-1'>
                  {selectedRoute.points.map((point, index) => (
                    <div
                      key={point.id}
                      className='flex items-start gap-2 text-sm'
                    >
                      <div className='mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white'>
                        {index + 1}
                      </div>
                      <div>
                        <p className='font-medium'>{point.name}</p>
                        <p className='text-xs text-muted-foreground'>
                          {point.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <Button className='mt-4 w-full bg-blue-600 hover:bg-blue-700'>
                Comenzar Ruta
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
