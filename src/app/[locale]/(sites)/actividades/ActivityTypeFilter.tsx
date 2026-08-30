"use client";

import { useRouter, useSearchParams } from "next/navigation";

type Category = {
    id: number;
    name: string;
    color: string | null;
    icon: string | null;
};

export function ActivityTypeFilter({ categories }: { categories: Category[] }) {
    const router = useRouter();
    const searchParams = useSearchParams();
    const activeCategoryId = searchParams.get("categoryId");

    const navigate = (categoryId?: number) => {
        const params = new URLSearchParams(searchParams.toString());
        if (categoryId) {
            params.set("categoryId", String(categoryId));
        } else {
            params.delete("categoryId");
        }
        router.push(`?${params.toString()}`);
    };

    return (
        <div className="mb-10">
            <h2 className="mb-5 font-sans text-2xl font-bold">Tipo de Actividad</h2>
            <div className="flex flex-wrap gap-3">
                <button
                    onClick={() => navigate()}
                    className={`rounded-full px-5 py-2 text-sm font-medium border-2 transition-all hover:scale-105 ${
                        !activeCategoryId
                            ? "border-orange-600 bg-orange-600 text-white"
                            : "border-border bg-card hover:border-orange-300"
                    }`}
                >
                    Todas
                </button>
                {categories.map((category) => (
                    <button
                        key={category.id}
                        onClick={() =>
                            activeCategoryId === String(category.id)
                                ? navigate()
                                : navigate(category.id)
                        }
                        className={`rounded-full px-5 py-2 text-sm font-medium border-2 transition-all hover:scale-105 ${
                            activeCategoryId === String(category.id)
                                ? "border-orange-600 bg-orange-600 text-white"
                                : "border-border bg-card hover:border-orange-300"
                        }`}
                    >
                        {category.name}
                    </button>
                ))}
            </div>
        </div>
    );
}
