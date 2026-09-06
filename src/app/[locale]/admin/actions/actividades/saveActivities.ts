"use server";

import prisma from "@/lib/db";
import { revalidatePath } from "next/cache";

/** Crea una actividad nueva en el catálogo global */
export async function saveActivity(name: string, description?: string) {
  if (!name?.trim()) throw new Error("El nombre es obligatorio");

  const existing = await prisma.activity.findUnique({
    where: { name: name.trim() },
  });
  if (existing) throw new Error(`Ya existe una actividad llamada "${name.trim()}"`);

  await prisma.activity.create({
    data: { name: name.trim(), description },
  });

  revalidatePath("/admin/actividades");
}

/** Asigna una actividad existente del catálogo a una categoría */
export async function assignActivityToCategory(
  activityId: number,
  categoryId: number
) {
  if (!activityId) throw new Error("La actividad es obligatoria");
  if (!categoryId) throw new Error("La categoría es obligatoria");

  await prisma.categoryActivity.upsert({
    where: { categoryId_activityId: { categoryId, activityId } },
    update: {},
    create: { categoryId, activityId },
  });

  revalidatePath("/admin/actividades");
}
