"use server";

import prisma from "@/lib/db";

export async function getActivities(categoryId?: number) {
  return await prisma.activity.findMany({
    where: categoryId ? { categoryId } : undefined,
    orderBy: { name: "asc" },
    include: {
      category: { select: { id: true, name: true } },
      _count: { select: { destinations: true } },
    },
  });
}

export async function getActivitiesGroupedByCategory() {
  const categories = await prisma.category.findMany({
    orderBy: { name: "asc" },
    include: {
      activities: {
        orderBy: { name: "asc" },
        include: {
          _count: { select: { destinations: true } },
        },
      },
    },
  });
  return categories;
}
