import Image from "next/image";
import { MapPin, Filter } from "lucide-react";
import { Suspense } from "react";
import { Navbar } from "../navbar/nabvar";
import { CategoryFilter } from "./ExplorarClient";
import { SearchInput } from "./SearchInput";
import { getCategory } from "@/app/[locale]/admin/actions/categorias/getCategory";
import { getDestinationsFiltered } from "./actions";

interface PageProps {
    searchParams: Promise<{ categoryId?: string; q?: string }>;
}

export default async function ExplorarPage({ searchParams }: PageProps) {
    const { categoryId, q } = await searchParams;

    const [categories, destinations] = await Promise.all([
        getCategory(),
        getDestinationsFiltered({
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
                    <p className="mb-4 max-w-2xl text-xs sm:text-sm md:text-base text-white/90">
                        Descubre playas paradisíacas, volcanes activos, ciudades coloniales y la rica cultura nicaragüense
                    </p>
                </div>
            </div>

            <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">

                {/* Buscador (cliente, actualiza ?q= en la URL) */}
                <Suspense>
                    <SearchInput />
                </Suspense>

                {/* Chips de categorías (cliente mínimo, actualiza ?categoryId=) */}
                <Suspense>
                    <CategoryFilter categories={categories.map(c => ({ id: c.id, name: c.name, color: null, icon: null }))} />
                </Suspense>

                {/* Destinos - renderizados en el servidor con los filtros aplicados */}
                <div>
                    <div className="mb-6 flex items-center justify-between">
                        <h2 className="text-2xl font-bold">
                            {activeCategory?.name ?? "Todos los Destinos"}
                        </h2>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Filter className="h-4 w-4" />
                            {destinations.length} lugares
                        </div>
                    </div>

                    {destinations.length === 0 ? (
                        <div className="py-20 text-center">
                            <MapPin className="mx-auto mb-4 h-16 w-16 text-muted-foreground" />
                            <h3 className="mb-2 text-xl font-semibold">No se encontraron destinos</h3>
                            <p className="text-muted-foreground">
                                {q
                                    ? `No hay resultados para "${q}"`
                                    : "No hay destinos en esta categoría aún"}
                            </p>
                        </div>
                    ) : (
                        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                            {destinations.map((dest) => (
                                <div
                                    key={dest.id}
                                    className="group overflow-hidden rounded-xl border border-border bg-card shadow-md transition-all hover:shadow-lg"
                                >
                                    <div className="relative h-48 overflow-hidden bg-muted">
                                        {dest.image ? (
                                            <Image
                                                src={dest.image}
                                                alt={dest.name}
                                                fill
                                                className="object-cover transition-transform duration-300 group-hover:scale-110"
                                            />
                                        ) : (
                                            <div className="flex h-full items-center justify-center">
                                                <MapPin className="h-10 w-10 text-muted-foreground/40" />
                                            </div>
                                        )}
                                    </div>
                                    <div className="p-4">
                                        <h3 className="mb-1 text-lg font-semibold">{dest.name}</h3>
                                        <p className="mb-1 flex items-center gap-1 text-xs text-muted-foreground">
                                            <MapPin className="h-3 w-3" />
                                            {dest.location}
                                        </p>
                                        {dest.description && (
                                            <p className="mb-2 text-sm text-muted-foreground line-clamp-2">
                                                {dest.description}
                                            </p>
                                        )}
                                        <span className="inline-block rounded-full bg-blue-50 px-3 py-0.5 text-xs font-medium text-blue-600 dark:bg-blue-900/30 dark:text-blue-400">
                                            {dest.category.name}
                                        </span>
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
