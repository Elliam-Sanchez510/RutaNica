"use server";

import prisma from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function updateActivity(
  id: number,
  name: string,
  categoryId: number,
  description?: string
) {
  if (!name?.trim()) throw new Error("El nombre es obligatorio");
  if (!categoryId) throw new Error("La categoría es obligatoria");

  await prisma.activity.update({
    where: { id },
    data: { name: name.trim(), categoryId, description },
  });

  revalidatePath("/admin/actividades");
}
