"use client";

import { useState, useEffect } from "react";

import {
  Search,
  MapPin,
  Star,
  Clock,
  Users,
  Tag,
  TrendingDown,
  Sparkles,
  Calendar,
  Filter,
  Percent,
  Gift,
  Zap,
  Timer,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import { Navbar } from "../navbar/nabvar";

const promotionTypes = [
  { name: "Todas", icon: Tag, color: "bg-orange-600" },
  { name: "Última Hora", icon: Zap, color: "bg-red-500" },
  { name: "Paquetes", icon: Gift, color: "bg-purple-500" },
  { name: "Temporada", icon: Sparkles, color: "bg-blue-500" },
];

const promotions = [
  {
    id: 1,
    name: "Escapada a San Juan del Sur",
    location: "San Juan del Sur, Rivas",
    type: "Última Hora",
    originalPrice: 299,
    discountedPrice: 199,
    discount: 33,
    duration: "3 días / 2 noches",
    groupSize: "2-4 personas",
    rating: 4.9,
    reviews: 187,
    image: "/san-juan-del-sur-nicaragua-beach-sunset-boats.jpg",
    description:
      "Disfruta de playas paradisíacas, surf y vida nocturna en el destino más popular del Pacífico",
    featured: true,
    includes: [
      "Hotel 4 estrellas",
      "Desayunos",
      "Tour de playa",
      "Clase de surf",
    ],
    endsIn: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // 2 days
    badge: "Oferta Relámpago",
    savings: 100,
  },
  {
    id: 2,
    name: "Aventura Volcánica Ometepe",
    location: "Ometepe, Rivas",
    type: "Paquetes",
    originalPrice: 450,
    discountedPrice: 299,
    discount: 34,
    duration: "4 días / 3 noches",
    groupSize: "2-6 personas",
    rating: 4.8,
    reviews: 234,
    image: "/ometepe-island-nicaragua-twin-volcanoes-lake.jpg",
    description:
      "Explora la isla de los dos volcanes con senderismo, kayak y naturaleza",
    featured: true,
    includes: [
      "Hospedaje eco-lodge",
      "Todas las comidas",
      "Guía experto",
      "Transporte ferry",
    ],
    endsIn: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), // 5 days
    badge: "Mejor Valor",
    savings: 151,
  },
  {
    id: 3,
    name: "Granada Colonial + Laguna",
    location: "Granada",
    type: "Temporada",
    originalPrice: 350,
    discountedPrice: 245,
    discount: 30,
    duration: "3 días / 2 noches",
    groupSize: "2-8 personas",
    rating: 4.7,
    reviews: 312,
    image: "/granada-cathedral-nicaragua-with-horse-carriage-co.jpg",
    description:
      "Descubre la ciudad colonial más hermosa y relájate en la Laguna de Apoyo",
    featured: true,
    includes: [
      "Hotel boutique",
      "City tour",
      "Kayak en laguna",
      "Cena romántica",
    ],
    endsIn: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
    badge: "Especial Verano",
    savings: 105,
  },
  {
    id: 4,
    name: "Corn Island Caribe",
    location: "Corn Island",
    type: "Paquetes",
    originalPrice: 599,
    discountedPrice: 399,
    discount: 33,
    duration: "5 días / 4 noches",
    groupSize: "2-4 personas",
    rating: 4.9,
    reviews: 156,
    image: "/corn-island-nicaragua-turquoise-beach-with-christ-.jpg",
    description: "Paraíso caribeño con playas de arena blanca, buceo y snorkel",
    featured: false,
    includes: [
      "Resort frente al mar",
      "Vuelos incluidos",
      "Buceo certificado",
      "Todas las comidas",
    ],
    endsIn: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
    badge: "Todo Incluido",
    savings: 200,
  },
  {
    id: 5,
    name: "Ruta del Café",
    location: "Matagalpa - Jinotega",
    type: "Temporada",
    originalPrice: 280,
    discountedPrice: 189,
    discount: 33,
    duration: "2 días / 1 noche",
    groupSize: "4-10 personas",
    rating: 4.6,
    reviews: 98,
    image: "/masaya-market-nicaragua-handicrafts-colorful.jpg",
    description:
      "Tour por las mejores fincas cafetaleras con degustación y hospedaje rural",
    featured: false,
    includes: [
      "Hospedaje finca",
      "Tours de café",
      "Degustaciones",
      "Transporte",
    ],
    endsIn: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000),
    badge: "Experiencia Única",
    savings: 91,
  },
  {
    id: 6,
    name: "Volcán Masaya Nocturno",
    location: "Masaya",
    type: "Última Hora",
    originalPrice: 89,
    discountedPrice: 59,
    discount: 34,
    duration: "1 día",
    groupSize: "10-30 personas",
    rating: 4.9,
    reviews: 421,
    image: "/masaya-volcano-nicaragua-lava-crater.jpg",
    description: "Observa el lago de lava incandescente bajo las estrellas",
    featured: false,
    includes: ["Transporte", "Guía certificado", "Entrada al parque", "Cena"],
    endsIn: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000),
    badge: "Hoy 34% OFF",
    savings: 30,
  },
  {
    id: 7,
    name: "Semana Completa Nicaragua",
    location: "Multi-destino",
    type: "Paquetes",
    originalPrice: 1299,
    discountedPrice: 899,
    discount: 31,
    duration: "7 días / 6 noches",
    groupSize: "2-6 personas",
    rating: 4.8,
    reviews: 267,
    image: "/laguna-apoyo-nicaragua-crater-lake-blue-water.jpg",
    description:
      "Recorre lo mejor de Nicaragua: Granada, Ometepe, San Juan del Sur y más",
    featured: false,
    includes: [
      "Todos los hoteles",
      "Transporte privado",
      "Guía todo el viaje",
      "Actividades incluidas",
    ],
    endsIn: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
    badge: "Paquete Completo",
    savings: 400,
  },
  {
    id: 8,
    name: "Fin de Semana Aventura",
    location: "Granada - Masaya",
    type: "Última Hora",
    originalPrice: 199,
    discountedPrice: 129,
    discount: 35,
    duration: "2 días / 1 noche",
    groupSize: "2-8 personas",
    rating: 4.7,
    reviews: 189,
    image: "/canopy-zip-line-through-cloud-forest-nicaragua.jpg",
    description:
      "Canopy, volcán y ciudad colonial en un fin de semana lleno de adrenalina",
    featured: false,
    includes: ["Hotel", "Canopy Mombacho", "Tour volcán", "City tour Granada"],
    endsIn: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000),
    badge: "Fin de Semana",
    savings: 70,
  },
];

function CountdownTimer({ endDate }: { endDate: Date }) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = endDate.getTime() - now;

      if (distance < 0) {
        clearInterval(timer);
        return;
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor(
          (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
        ),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [endDate]);

  return (
    <div className='flex items-center gap-2 text-xs font-semibold'>
      <Timer className='h-3.5 w-3.5 text-red-500' />
      <span className='text-red-600 dark:text-red-400'>
        {timeLeft.days}d {timeLeft.hours}h {timeLeft.minutes}m{" "}
        {timeLeft.seconds}s
      </span>
    </div>
  );
}

export default function PromocionesPage() {
  const [selectedType, setSelectedType] = useState<string>("Todas");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<string>("discount");

  const filteredPromotions = promotions
    .filter((promo) => {
      const matchesType =
        selectedType === "Todas" || promo.type === selectedType;
      const matchesSearch =
        !searchQuery ||
        promo.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        promo.location.toLowerCase().includes(searchQuery.toLowerCase());

      return matchesType && matchesSearch;
    })
    .sort((a, b) => {
      if (sortBy === "discount") return b.discount - a.discount;
      if (sortBy === "price") return a.discountedPrice - b.discountedPrice;
      if (sortBy === "savings") return b.savings - a.savings;
      return 0;
    });

  const featuredPromotions = promotions.filter((p) => p.featured);

  return (
    <div className='min-h-screen bg-[#00bfbf]'>
      <Navbar />

      {/* Hero Section */}
      <div className='relative h-[550px] overflow-hidden'>
        <Image
          src='/aerial-view-of-nicaraguan-colonial-city-with-color.jpg'
          alt='Promociones Nicaragua'
          fill
          className='object-cover'
          priority
        />
        <div className='absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-background' />
        <div className='relative mx-auto flex h-full max-w-7xl flex-col items-center justify-center px-4 text-center'>
          <Badge className='mb-4 animate-pulse bg-red-500 text-white hover:bg-red-600'>
            <Percent className='mr-1 h-3 w-3' />
            Hasta 35% de descuento
          </Badge>
          <h1 className='mb-4 font-sans text-5xl font-bold text-white text-balance md:text-7xl'>
            Ofertas Especiales
          </h1>
          <p className='mb-8 max-w-2xl text-xl text-white/90 text-pretty'>
            Aprovecha nuestras promociones exclusivas y ahorra en tus próximas
            aventuras por Nicaragua
          </p>

          {/* Stats */}
          <div className='mb-8 grid grid-cols-3 gap-8 text-white'>
            <div>
              <div className='text-4xl font-bold'>35%</div>
              <div className='text-sm text-white/80'>Descuento máximo</div>
            </div>
            <div>
              <div className='text-4xl font-bold'>50+</div>
              <div className='text-sm text-white/80'>Ofertas activas</div>
            </div>
            <div>
              <div className='text-4xl font-bold'>$400</div>
              <div className='text-sm text-white/80'>Ahorro promedio</div>
            </div>
          </div>

          {/* Search Bar */}
          <div className='w-full max-w-4xl'>
            <div className='relative'>
              <Search className='absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground' />
              <Input
                type='text'
                placeholder='Buscar promociones por destino o actividad...'
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className='h-16 rounded-full border-0 bg-white pl-12 pr-4 text-base shadow-2xl ring-0 focus-visible:ring-2 focus-visible:ring-orange-500'
              />
            </div>
          </div>
        </div>
      </div>

      <div className='mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8'>
        {/* Promotion Types */}
        <div className='mb-12'>
          <h2 className='mb-6 font-sans text-2xl font-bold'>
            Tipo de Promoción
          </h2>
          <div className='grid grid-cols-2 gap-4 md:grid-cols-4'>
            {promotionTypes.map((type) => {
              const Icon = type.icon;
              const isSelected = selectedType === type.name;
              return (
                <button
                  key={type.name}
                  onClick={() => setSelectedType(type.name)}
                  className={`flex flex-col items-center gap-3 rounded-xl border-2 p-4 transition-all hover:scale-105 ${
                    isSelected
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
        <div className='mb-8 flex flex-wrap items-center justify-between gap-4'>
          <div className='flex items-center gap-2'>
            <Filter className='h-5 w-5 text-muted-foreground' />
            <span className='font-semibold'>Ordenar por:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className='rounded-lg border border-border bg-card px-4 py-2 text-sm'
            >
              <option value='discount'>Mayor descuento</option>
              <option value='price'>Menor precio</option>
              <option value='savings'>Mayor ahorro</option>
            </select>
          </div>

          <div className='flex items-center gap-2 text-sm text-muted-foreground'>
            <Tag className='h-4 w-4' />
            {filteredPromotions.length} promociones disponibles
          </div>
        </div>

        {/* Featured Promotions */}
        {!searchQuery && selectedType === "Todas" && (
          <div className='mb-16'>
            <div className='mb-6 flex items-center gap-2'>
              <Sparkles className='h-6 w-6 fill-orange-400 text-orange-400' />
              <h2 className='font-sans text-3xl font-bold'>
                Ofertas Destacadas
              </h2>
            </div>
            <div className='grid gap-8 md:grid-cols-2 lg:grid-cols-3'>
              {featuredPromotions.map((promo) => (
                <div
                  key={promo.id}
                  className='group relative overflow-hidden rounded-2xl border border-border bg-card shadow-xl transition-all hover:shadow-2xl'
                >
                  {/* Discount Badge */}
                  <div className='absolute left-4 top-4 z-10 flex flex-col gap-2'>
                    <Badge className='bg-red-600 text-lg font-bold hover:bg-red-700'>
                      -{promo.discount}%
                    </Badge>
                    <Badge className='bg-orange-600 hover:bg-orange-700'>
                      {promo.badge}
                    </Badge>
                  </div>

                  <div className='relative h-72 overflow-hidden'>
                    <Image
                      src={promo.image || "/placeholder.svg"}
                      alt={promo.name}
                      fill
                      className='object-cover transition-transform duration-500 group-hover:scale-110'
                    />
                    <div className='absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent' />
                    <div className='absolute bottom-0 left-0 right-0 p-6'>
                      <h3 className='mb-2 font-sans text-2xl font-bold text-white'>
                        {promo.name}
                      </h3>
                      <div className='flex items-center gap-2 text-sm text-white/90'>
                        <MapPin className='h-4 w-4' />
                        {promo.location}
                      </div>
                    </div>
                  </div>

                  <div className='p-6'>
                    <p className='mb-4 text-sm text-muted-foreground text-pretty'>
                      {promo.description}
                    </p>

                    {/* Countdown Timer */}
                    <div className='mb-4 rounded-lg bg-red-50 p-3 dark:bg-red-950/30'>
                      <div className='mb-1 text-xs font-medium text-muted-foreground'>
                        La oferta termina en:
                      </div>
                      <CountdownTimer endDate={promo.endsIn} />
                    </div>

                    <div className='mb-4 grid grid-cols-2 gap-3 text-sm'>
                      <div className='flex items-center gap-2'>
                        <Clock className='h-4 w-4 text-muted-foreground' />
                        <span>{promo.duration}</span>
                      </div>
                      <div className='flex items-center gap-2'>
                        <Users className='h-4 w-4 text-muted-foreground' />
                        <span>{promo.groupSize}</span>
                      </div>
                    </div>

                    <div className='mb-4 flex flex-wrap gap-2'>
                      {promo.includes.slice(0, 3).map((item, idx) => (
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
                      <div>
                        <div className='flex items-center gap-2'>
                          <span className='text-sm text-muted-foreground line-through'>
                            ${promo.originalPrice}
                          </span>
                          <Badge
                            variant='secondary'
                            className='bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300'
                          >
                            Ahorras ${promo.savings}
                          </Badge>
                        </div>
                        <div className='text-3xl font-bold text-orange-600'>
                          ${promo.discountedPrice}
                        </div>
                        <div className='flex items-center gap-2 text-xs'>
                          <Star className='h-3 w-3 fill-yellow-400 text-yellow-400' />
                          <span className='font-semibold'>{promo.rating}</span>
                          <span className='text-muted-foreground'>
                            ({promo.reviews})
                          </span>
                        </div>
                      </div>
                      <Button className='bg-orange-600 hover:bg-orange-700'>
                        <Calendar className='mr-2 h-4 w-4' />
                        Reservar
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* All Promotions */}
        <div>
          <div className='mb-6 flex items-center justify-between'>
            <h2 className='font-sans text-2xl font-bold'>
              {selectedType !== "Todas"
                ? `Promociones ${selectedType}`
                : "Todas las Promociones"}
            </h2>
          </div>
          <div className='grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'>
            {filteredPromotions.map((promo) => (
              <div
                key={promo.id}
                className='group overflow-hidden rounded-xl border border-border bg-card shadow-md transition-all hover:shadow-xl'
              >
                <div className='relative h-56 overflow-hidden'>
                  <Image
                    src={promo.image || "/placeholder.svg"}
                    alt={promo.name}
                    fill
                    className='object-cover transition-transform duration-300 group-hover:scale-110'
                  />
                  <div className='absolute inset-0 bg-gradient-to-t from-black/60 to-transparent' />
                  <Badge className='absolute left-3 top-3 bg-red-600 text-base font-bold hover:bg-red-700'>
                    -{promo.discount}%
                  </Badge>
                  <Badge className='absolute right-3 top-3 bg-orange-600 text-xs hover:bg-orange-700'>
                    {promo.badge}
                  </Badge>
                  <div className='absolute bottom-3 left-3 right-3'>
                    <h3 className='font-sans text-lg font-bold text-white text-balance'>
                      {promo.name}
                    </h3>
                    <div className='flex items-center gap-1 text-xs text-white/90'>
                      <MapPin className='h-3 w-3' />
                      {promo.location}
                    </div>
                  </div>
                </div>
                <div className='p-4'>
                  <div className='mb-3 rounded-md bg-red-50 p-2 dark:bg-red-950/30'>
                    <CountdownTimer endDate={promo.endsIn} />
                  </div>
                  <div className='mb-3 flex items-center justify-between text-xs'>
                    <div className='flex items-center gap-1'>
                      <Clock className='h-3 w-3 text-muted-foreground' />
                      <span>{promo.duration}</span>
                    </div>
                    <div className='flex items-center gap-1'>
                      <Star className='h-3 w-3 fill-yellow-400 text-yellow-400' />
                      <span className='font-semibold'>{promo.rating}</span>
                    </div>
                  </div>
                  <div className='mb-3'>
                    <div className='flex items-center gap-2'>
                      <span className='text-sm text-muted-foreground line-through'>
                        ${promo.originalPrice}
                      </span>
                      <Badge
                        variant='secondary'
                        className='bg-green-100 text-xs text-green-700 dark:bg-green-950 dark:text-green-300'
                      >
                        -${promo.savings}
                      </Badge>
                    </div>
                    <div className='text-2xl font-bold text-orange-600'>
                      ${promo.discountedPrice}
                    </div>
                  </div>
                  <Button className='w-full bg-orange-600 hover:bg-orange-700'>
                    <TrendingDown className='mr-2 h-4 w-4' />
                    Aprovechar Oferta
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* No Results */}
        {filteredPromotions.length === 0 && (
          <div className='py-20 text-center'>
            <Tag className='mx-auto mb-4 h-16 w-16 text-muted-foreground' />
            <h3 className='mb-2 font-sans text-xl font-semibold'>
              No se encontraron promociones
            </h3>
            <p className='mb-4 text-muted-foreground'>
              Intenta ajustar los filtros o buscar algo diferente
            </p>
            <Button
              onClick={() => {
                setSelectedType("Todas");
                setSearchQuery("");
              }}
            >
              Ver todas las promociones
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
