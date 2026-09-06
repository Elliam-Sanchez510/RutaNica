"use server";

import prisma from "@/lib/db";

/** Catálogo global de actividades (sin filtro de categoría) */
export async function getAllActivities() {
  return await prisma.activity.findMany({
    orderBy: { name: "asc" },
    include: {
      _count: {
        select: {
          destinations: true,
          categoryActivities: true,
        },
      },
    },
  });
}

/** Actividades del catálogo global (alias para compatibilidad) */
export async function getActivities() {
  return getAllActivities();
}

/** Categorías con sus actividades vinculadas via CategoryActivity */
export async function getActivitiesGroupedByCategory() {
  const categories = await prisma.category.findMany({
    orderBy: { name: "asc" },
    include: {
      categoryActivities: {
        orderBy: { activity: { name: "asc" } },
        include: {
          activity: {
            include: {
              _count: { select: { destinations: true } },
            },
          },
        },
      },
    },
  });

  // Normalizar la forma para que los componentes reciban el mismo shape
  return categories.map((cat) => ({
    id: cat.id,
    name: cat.name,
    description: cat.description,
    activities: cat.categoryActivities.map((ca) => ({
      id: ca.activity.id,
      name: ca.activity.name,
      description: ca.activity.description,
      _count: ca.activity._count,
    })),
  }));
}
