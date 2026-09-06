"use server";

import prisma from "@/lib/db";
import { revalidatePath } from "next/cache";

/** Elimina una actividad del catálogo global (y en cascada sus vínculos CategoryActivity) */
export async function deleteActivity(id: number) {
  await prisma.activity.delete({ where: { id } });
  revalidatePath("/admin/actividades");
}

/** Desvincula una actividad de una categoría específica (NO la elimina del catálogo) */
export async function removeActivityFromCategory(
  activityId: number,
  categoryId: number
) {
  await prisma.categoryActivity.delete({
    where: { categoryId_activityId: { categoryId, activityId } },
  });
  revalidatePath("/admin/actividades");
}
