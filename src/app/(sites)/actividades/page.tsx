"use client";

import { useState } from "react";
import {
  Search,
  MapPin,
  Star,
  Clock,
  Users,
  TrendingUp,
  Waves,
  Mountain,
  Bike,
  Camera,
  Wind,
  Compass,
  Calendar,
  Filter,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import { Navbar } from "../navbar/nabvar";
import { ReservationModal } from "../explorar/ReservationModal";

const activityTypes = [
  { name: "Todas", icon: Compass, color: "bg-blue-600" },
  { name: "Acuáticas", icon: Waves, color: "bg-cyan-500" },
  { name: "Aventura", icon: Mountain, color: "bg-orange-500" },
  { name: "Ciclismo", icon: Bike, color: "bg-green-500" },
  { name: "Fotografía", icon: Camera, color: "bg-purple-500" },
  { name: "Extremas", icon: Wind, color: "bg-red-500" },
];

const difficulties = ["Fácil", "Moderado", "Difícil", "Extremo"];

const activities = [
  {
    id: 1,
    name: "Surf en San Juan del Sur",
    location: "San Juan del Sur, Rivas",
    type: "Acuáticas",
    difficulty: "Moderado",
    duration: "3 horas",
    groupSize: "2-8 personas",
    price: 45,
    rating: 4.9,
    reviews: 234,
    image: "https://images.unsplash.com/photo-1576515382035-a29a18c88b2d?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=774",
    description:
      "Aprende a surfear en las mejores olas del Pacífico nicaragüense con instructores certificados",
    featured: true,
    includes: ["Tabla de surf", "Instructor", "Equipo de seguridad"],
  },
  {
    id: 2,
    name: "Senderismo Volcán Concepción",
    location: "Ometepe, Rivas",
    type: "Aventura",
    difficulty: "Difícil",
    duration: "8-10 horas",
    groupSize: "4-12 personas",
    price: 65,
    rating: 4.8,
    reviews: 189,
    image: "https://images.unsplash.com/photo-1644285847952-927287137349?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=926",
    description:
      "Conquista uno de los volcanes más impresionantes de Nicaragua con vistas espectaculares",
    featured: true,
    includes: ["Guía experto", "Almuerzo", "Transporte"],
  },
  {
    id: 3,
    name: "Kayak en Laguna de Apoyo",
    location: "Masaya",
    type: "Acuáticas",
    difficulty: "Fácil",
    duration: "2 horas",
    groupSize: "2-6 personas",
    price: 30,
    rating: 4.7,
    reviews: 156,
    image: "https://media.istockphoto.com/id/1226406318/photo/laguna-de-apoyo-crater-lake-in-nicaragua.jpg?s=1024x1024&w=is&k=20&c=UYPI1MLDXzRKpLswhk9dZEFSGbSZUfs7yx0QpVCb2-4=",
    description:
      "Explora las aguas cristalinas de esta laguna de cráter en kayak",
    featured: false,
    includes: ["Kayak", "Chaleco salvavidas", "Instructor"],
  },
  {
    id: 4,
    name: "Tour Nocturno Volcán Masaya",
    location: "Masaya",
    type: "Aventura",
    difficulty: "Fácil",
    duration: "4 horas",
    groupSize: "10-30 personas",
    price: 35,
    rating: 4.9,
    reviews: 421,
    image: "https://media.istockphoto.com/id/543983048/photo/nicaragua-masaya-volcano-la-cruz-de-bobadilla.jpg?s=1024x1024&w=is&k=20&c=t_etzV0LOrBVyWyHlCOVxa8UmBRr1HoRArBZoq5ZSlo=",
    description:
      "Observa el lago de lava incandescente bajo las estrellas en este tour nocturno único",
    featured: true,
    includes: ["Transporte", "Guía", "Entrada al parque"],
  },
  {
    id: 5,
    name: "Canopy en Mombacho",
    location: "Granada",
    type: "Extremas",
    difficulty: "Moderado",
    duration: "3 horas",
    groupSize: "2-10 personas",
    price: 55,
    rating: 4.8,
    reviews: 298,
    image: "https://images.unsplash.com/photo-1742909619044-bcdaa8bc37c0?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=870",
    description:
      "Vuela entre las copas de los árboles del bosque nuboso con vistas al Lago de Nicaragua",
    featured: false,
    includes: ["Equipo completo", "Instructor", "Seguro"],
  },
  {
    id: 6,
    name: "Buceo en Corn Island",
    location: "Corn Island",
    type: "Acuáticas",
    difficulty: "Moderado",
    duration: "4 horas",
    groupSize: "2-6 personas",
    price: 85,
    rating: 4.9,
    reviews: 167,
    image: "https://media.istockphoto.com/id/1154755560/photo/scuba-diver-underwater.jpg?s=1024x1024&w=is&k=20&c=LNHMUGbxjpCMY5Qm8kUJ_P7aRwa-o_9oo7JH8Rz_3m8=",
    description:
      "Descubre los arrecifes de coral y la vida marina del Caribe nicaragüense",
    featured: false,
    includes: ["Equipo de buceo", "Instructor certificado", "Barco"],
  },
  {
    id: 7,
    name: "Ciclismo de Montaña",
    location: "Granada - Laguna de Apoyo",
    type: "Ciclismo",
    difficulty: "Moderado",
    duration: "5 horas",
    groupSize: "4-10 personas",
    price: 50,
    rating: 4.6,
    reviews: 134,
    image: "https://images.unsplash.com/photo-1575548393466-0df1618ba410?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=387",
    description:
      "Recorre senderos escénicos desde Granada hasta la Laguna de Apoyo en bicicleta",
    featured: false,
    includes: ["Bicicleta", "Casco", "Guía", "Snacks"],
  },
  {
    id: 8,
    name: "Tour Fotográfico Granada",
    location: "Granada",
    type: "Fotografía",
    difficulty: "Fácil",
    duration: "3 horas",
    groupSize: "2-8 personas",
    price: 40,
    rating: 4.7,
    reviews: 203,
    image: "https://images.unsplash.com/photo-1655346934940-b39b2924091f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=435",
    description:
      "Captura la belleza colonial de Granada con un fotógrafo profesional",
    featured: false,
    includes: [
      "Guía fotógrafo",
      "Consejos de fotografía",
      "Ubicaciones secretas",
    ],
  },
];

export default function ActividadesPage() {
  const [selectedType, setSelectedType] = useState<string>("Todas");
  const [selectedDifficulty, setSelectedDifficulty] = useState<string | null>(
    null
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [priceRange, setPriceRange] = useState<string>("all");

  const filteredActivities = activities.filter((activity) => {
    const matchesType =
      selectedType === "Todas" || activity.type === selectedType;
    const matchesDifficulty =
      !selectedDifficulty || activity.difficulty === selectedDifficulty;
    const matchesSearch =
      !searchQuery ||
      activity.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      activity.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPrice =
      priceRange === "all" ||
      (priceRange === "low" && activity.price < 40) ||
      (priceRange === "medium" &&
        activity.price >= 40 &&
        activity.price < 60) ||
      (priceRange === "high" && activity.price >= 60);

    return matchesType && matchesDifficulty && matchesSearch && matchesPrice;
  });

  const featuredActivities = activities.filter((a) => a.featured);

  return (
    <div className='min-h-screen bg-[#00bfbf]'>
      <Navbar />

      {/* Hero Section */}
      <div className='relative h-[500px] overflow-hidden'>
        <Image
          src='/adventure-activities-nicaragua-surfing-hiking-volc.jpg'
          alt='Actividades en Nicaragua'
          fill
          className='object-cover'
          priority
        />
        <div className='absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-background' />
        <div className='relative mx-auto flex h-full max-w-7xl flex-col items-center justify-center px-4 text-center'>
          <Badge className='mb-4 bg-orange-500 text-white hover:bg-orange-600'>
            <TrendingUp className='mr-1 h-3 w-3' />
            Más de 50 actividades disponibles
          </Badge>
          <h1 className='mb-4 font-sans text-5xl font-bold text-white text-balance md:text-7xl'>
            Vive la Aventura
          </h1>
          <p className='mb-8 max-w-2xl text-xl text-white/90 text-pretty'>
            Desde surf en el Pacífico hasta senderismo en volcanes activos.
            Descubre experiencias únicas en Nicaragua
          </p>

          {/* Search Bar */}
          <div className='w-full max-w-4xl'>
            <div className='relative'>
              <Search className='absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground' />
              <Input
                type='text'
                placeholder='Buscar actividades, deportes, aventuras...'
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className='h-16 rounded-full border-0 bg-white pl-12 pr-4 text-base shadow-2xl ring-0 focus-visible:ring-2 focus-visible:ring-orange-500'
              />
            </div>
          </div>
        </div>
      </div>

      <div className='mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8'>
        {/* Activity Types */}
        <div className='mb-12'>
          <h2 className='mb-6 font-sans text-2xl font-bold'>
            Tipo de Actividad
          </h2>
          <div className='grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6'>
            {activityTypes.map((type) => {
              const Icon = type.icon;
              const isSelected = selectedType === type.name;
              return (
                <button
                  key={type.name}
                  onClick={() => setSelectedType(type.name)}
                  className={`flex flex-col items-center gap-3 rounded-xl border-2 p-4 transition-all hover:scale-105 ${isSelected
                    ? "border-orange-600 bg-orange-50 dark:bg-orange-950"
                    : "border-border bg-card hover:border-orange-300"
                    }`}
                >
                  <div className={`rounded-full p-3 ${type.color}`}>
                    <Icon className='h-6 w-6 text-white' />
                  </div>
                  <span className='text-center text-sm font-medium'>
                    {type.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Filters */}
        <div className='mb-8 flex flex-wrap items-center gap-4'>
          <div className='flex items-center gap-2'>
            <Filter className='h-5 w-5 text-muted-foreground' />
            <span className='font-semibold'>Filtros:</span>
          </div>

          {/* Difficulty Filter */}
          <div className='flex flex-wrap gap-2'>
            {difficulties.map((diff) => (
              <Button
                key={diff}
                variant={selectedDifficulty === diff ? "default" : "outline"}
                size='sm'
                onClick={() =>
                  setSelectedDifficulty(
                    selectedDifficulty === diff ? null : diff
                  )
                }
                className={
                  selectedDifficulty === diff
                    ? "bg-orange-600 hover:bg-orange-700"
                    : ""
                }
              >
                <TrendingUp className='mr-1 h-3 w-3' />
                {diff}
              </Button>
            ))}
          </div>

          {/* Price Filter */}
          <select
            value={priceRange}
            onChange={(e) => setPriceRange(e.target.value)}
            className='rounded-lg border border-border bg-card px-4 py-2 text-sm'
          >
            <option value='all'>Todos los precios</option>
            <option value='low'>Menos de $40</option>
            <option value='medium'>$40 - $60</option>
            <option value='high'>Más de $60</option>
          </select>

          {/* Clear Filters */}
          {(selectedDifficulty ||
            priceRange !== "all" ||
            selectedType !== "Todas") && (
              <Button
                variant='ghost'
                size='sm'
                onClick={() => {
                  setSelectedDifficulty(null);
                  setPriceRange("all");
                  setSelectedType("Todas");
                }}
              >
                Limpiar filtros
              </Button>
            )}
        </div>

        {/* Featured Activities */}
        {!searchQuery &&
          selectedType === "Todas" &&
          !selectedDifficulty &&
          priceRange === "all" && (
            <div className='mb-16'>
              <div className='mb-6 flex items-center gap-2'>
                <Star className='h-6 w-6 fill-orange-400 text-orange-400' />
                <h2 className='font-sans text-3xl font-bold'>
                  Actividades Destacadas
                </h2>
              </div>
              <div className='grid gap-8 md:grid-cols-2 lg:grid-cols-3'>
                {featuredActivities.map((activity) => (
                  <div
                    key={activity.id}
                    className='group relative overflow-hidden rounded-2xl border border-border bg-card shadow-xl transition-all hover:shadow-2xl'
                  >
                    <div className='relative h-72 overflow-hidden'>
                      <Image
                        src={activity.image || "/placeholder.svg"}
                        alt={activity.name}
                        fill
                        className='object-cover transition-transform duration-500 group-hover:scale-110'
                      />
                      <div className='absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent' />
                      <Badge className='absolute left-4 top-4 bg-orange-600 hover:bg-orange-700'>
                        {activity.type}
                      </Badge>
                      <Badge
                        className={`absolute right-4 top-4 ${activity.difficulty === "Fácil"
                          ? "bg-green-600"
                          : activity.difficulty === "Moderado"
                            ? "bg-yellow-600"
                            : activity.difficulty === "Difícil"
                              ? "bg-orange-600"
                              : "bg-red-600"
                          }`}
                      >
                        {activity.difficulty}
                      </Badge>
                      <div className='absolute bottom-0 left-0 right-0 p-6'>
                        <h3 className='mb-2 font-sans text-2xl font-bold text-white'>
                          {activity.name}
                        </h3>
                        <div className='flex items-center gap-2 text-sm text-white/90'>
                          <MapPin className='h-4 w-4' />
                          {activity.location}
                        </div>
                      </div>
                    </div>
                    <div className='p-6'>
                      <p className='mb-4 text-sm text-muted-foreground text-pretty'>
                        {activity.description}
                      </p>
                      <div className='mb-4 grid grid-cols-2 gap-3 text-sm'>
                        <div className='flex items-center gap-2'>
                          <Clock className='h-4 w-4 text-muted-foreground' />
                          <span>{activity.duration}</span>
                        </div>
                        <div className='flex items-center gap-2'>
                          <Users className='h-4 w-4 text-muted-foreground' />
                          <span>{activity.groupSize}</span>
                        </div>
                      </div>
                      <div className='mb-4 flex flex-wrap gap-2'>
                        {activity.includes.map((item, idx) => (
                          <Badge
                            key={idx}
                            variant='secondary'
                            className='text-xs'
                          >
                            {item}
                          </Badge>
                        ))}
                      </div>
                      <div className='flex items-center justify-between border-t border-border pt-4'>
                        <div className='flex items-center gap-2'>
                          <div className='flex items-center gap-1'>
                            <Star className='h-4 w-4 fill-yellow-400 text-yellow-400' />
                            <span className='font-semibold'>
                              {activity.rating}
                            </span>
                          </div>
                          <span className='text-sm text-muted-foreground'>
                            ({activity.reviews})
                          </span>
                        </div>
                        <div className='flex items-center gap-3'>
                          <div className='text-right'>
                            <div className='text-2xl font-bold text-orange-600'>
                              ${activity.price}
                            </div>
                            <div className='text-xs text-muted-foreground'>
                              por persona
                            </div>
                          </div>
                          <Button className='bg-orange-600 hover:bg-orange-700'>
                            <Calendar className='mr-2 h-4 w-4' />
                            Reservar
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        {/* All Activities */}
        <div>
          <div className='mb-6 flex items-center justify-between'>
            <h2 className='font-sans text-2xl font-bold'>
              {selectedType !== "Todas"
                ? `Actividades de ${selectedType}`
                : "Todas las Actividades"}
            </h2>
            <div className='flex items-center gap-2 text-sm text-muted-foreground'>
              <Compass className='h-4 w-4' />
              {filteredActivities.length} actividades
            </div>
          </div>
          <div className='grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'>
            {filteredActivities.map((activity) => (
              <div
                key={activity.id}
                className='group overflow-hidden rounded-xl border border-border bg-card shadow-md transition-all hover:shadow-xl'
              >
                <div className='relative h-56 overflow-hidden'>
                  <Image
                    src={activity.image || "/placeholder.svg"}
                    alt={activity.name}
                    fill
                    className='object-cover transition-transform duration-300 group-hover:scale-110'
                  />
                  <div className='absolute inset-0 bg-gradient-to-t from-black/60 to-transparent' />
                  <Badge className='absolute left-3 top-3 bg-orange-600 text-xs hover:bg-orange-700'>
                    {activity.type}
                  </Badge>
                  <div className='absolute bottom-3 left-3 right-3'>
                    <h3 className='font-sans text-lg font-bold text-white text-balance'>
                      {activity.name}
                    </h3>
                    <div className='flex items-center gap-1 text-xs text-white/90'>
                      <MapPin className='h-3 w-3' />
                      {activity.location}
                    </div>
                  </div>
                </div>
                <div className='p-4'>
                  <div className='mb-3 flex items-center justify-between text-xs'>
                    <div className='flex items-center gap-1'>
                      <Clock className='h-3 w-3 text-muted-foreground' />
                      <span>{activity.duration}</span>
                    </div>
                    <Badge
                      variant='secondary'
                      className={`text-xs ${activity.difficulty === "Fácil"
                        ? "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300"
                        : activity.difficulty === "Moderado"
                          ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-950 dark:text-yellow-300"
                          : "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300"
                        }`}
                    >
                      {activity.difficulty}
                    </Badge>
                  </div>
                  <div className='flex items-center justify-between'>
                    <div className='flex items-center gap-1'>
                      <Star className='h-3.5 w-3.5 fill-yellow-400 text-yellow-400' />
                      <span className='text-sm font-semibold'>
                        {activity.rating}
                      </span>
                      <span className='text-xs text-muted-foreground'>
                        ({activity.reviews})
                      </span>
                    </div>
                    <div className='text-right'>
                      <div className='text-lg font-bold text-orange-600'>
                        ${activity.price}
                      </div>
                    </div>
                  </div>
                  <ReservationModal destinationName={activity.name} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* No Results */}
        {filteredActivities.length === 0 && (
          <div className='py-20 text-center'>
            <Compass className='mx-auto mb-4 h-16 w-16 text-muted-foreground' />
            <h3 className='mb-2 font-sans text-xl font-semibold'>
              No se encontraron actividades
            </h3>
            <p className='mb-4 text-muted-foreground'>
              Intenta ajustar los filtros o buscar algo diferente
            </p>
            <Button
              onClick={() => {
                setSelectedType("Todas");
                setSelectedDifficulty(null);
                setPriceRange("all");
                setSearchQuery("");
              }}
            >
              Ver todas las actividades
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
