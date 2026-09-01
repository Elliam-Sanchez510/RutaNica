import Image from "next/image";
import { MapPin, Compass, TrendingUp } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Suspense } from "react";
import { Navbar } from "../navbar/nabvar";
import { ActivityTypeFilter } from "./ActivityTypeFilter";
import { ActivitySearchInput } from "./ActivitySearchInput";
import { getCategory } from "@/app/[locale]/admin/actions/categorias/getCategory";
import { getActivitiesFiltered } from "./actions";

interface PageProps {
    searchParams: Promise<{ categoryId?: string; q?: string }>;
}

export default async function ActividadesPage({ searchParams }: PageProps) {
    const { categoryId, q } = await searchParams;

    const [categories, activities] = await Promise.all([
        getCategory(),
        getActivitiesFiltered({
            categoryId: categoryId ? parseInt(categoryId) : undefined,
            search: q,
        }),
    ]);

    const activeCategory = categoryId
        ? categories.find((c) => c.id === parseInt(categoryId))
        : null;

    return (
        <div className="min-h-screen bg-background">
            <Navbar />

            {/* Hero Section */}
            <div className="relative h-[500px] overflow-hidden">
                <Image
                    src="/adventure-activities-nicaragua-surfing-hiking-volc.jpg"
                    alt="Actividades en Nicaragua"
                    fill
                    className="object-cover"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-background" />
                <div className="relative mx-auto flex h-full max-w-7xl flex-col items-center justify-center px-4 text-center">
                    <Badge className="mb-4 bg-orange-500 text-white hover:bg-orange-600">
                        <TrendingUp className="mr-1 h-3 w-3" />
                        Actividades disponibles
                    </Badge>
                    <h1 className="mb-4 font-sans text-5xl font-bold text-white text-balance md:text-7xl">
                        Vive la Aventura
                    </h1>
                    <p className="mb-8 max-w-2xl text-xl text-white/90 text-pretty">
                        Desde surf en el Pacífico hasta senderismo en volcanes activos.
                        Descubre experiencias únicas en Nicaragua
                    </p>

                    {/* Search Bar */}
                    <Suspense>
                        <ActivitySearchInput />
                    </Suspense>
                </div>
            </div>

            <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">

                {/* Filtro de tipos - cliente mínimo, actualiza ?categoryId= */}
                <Suspense>
                <ActivityTypeFilter categories={categories.map(c => ({ id: c.id, name: c.name, color: null, icon: null }))} />
                </Suspense>

                {/* Actividades - renderizadas en el servidor con filtros aplicados */}
                <div>
                    <div className="mb-6 flex items-center justify-between">
                        <h2 className="font-sans text-2xl font-bold">
                            {activeCategory
                                ? `Actividades de ${activeCategory.name}`
                                : "Todas las Actividades"}
                        </h2>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Compass className="h-4 w-4" />
                            {activities.length} actividades
                        </div>
                    </div>

                    {activities.length === 0 ? (
                        <div className="py-20 text-center">
                            <Compass className="mx-auto mb-4 h-16 w-16 text-muted-foreground" />
                            <h3 className="mb-2 font-sans text-xl font-semibold">
                                No se encontraron actividades
                            </h3>
                            <p className="text-muted-foreground">
                                {q
                                    ? `No hay resultados para "${q}"`
                                    : "No hay actividades en esta categoría aún"}
                            </p>
                        </div>
                    ) : (
                        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                            {activities.map((activity) => (
                                <div
                                    key={activity.id}
                                    className="group overflow-hidden rounded-xl border border-border bg-card shadow-md transition-all hover:shadow-xl"
                                >
                                    <div className="relative h-56 overflow-hidden bg-muted">
                                        {activity.image ? (
                                            <Image
                                                src={activity.image}
                                                alt={activity.name}
                                                fill
                                                className="object-cover transition-transform duration-300 group-hover:scale-110"
                                            />
                                        ) : (
                                            <div className="flex h-full items-center justify-center">
                                                <MapPin className="h-10 w-10 text-muted-foreground/40" />
                                            </div>
                                        )}
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                                        <Badge className="absolute left-3 top-3 bg-orange-600 text-xs hover:bg-orange-700">
                                            {activity.category.name}
                                        </Badge>
                                        <div className="absolute bottom-3 left-3 right-3">
                                            <h3 className="font-sans text-lg font-bold text-white text-balance">
                                                {activity.name}
                                            </h3>
                                            <div className="flex items-center gap-1 text-xs text-white/90">
                                                <MapPin className="h-3 w-3" />
                                                {activity.location}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="p-4">
                                        {activity.description && (
                                            <p className="mb-3 text-sm text-muted-foreground line-clamp-2">
                                                {activity.description}
                                            </p>
                                        )}
                                        {activity.price && (
                                            <div className="text-lg font-bold text-orange-600">
                                                {activity.price}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
