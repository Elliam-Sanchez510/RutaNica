"use server";

import prisma from "@/lib/db";
import { revalidatePath } from "next/cache";

/** Actualiza nombre y/o descripción de una actividad en el catálogo global */
export async function updateActivity(
  id: number,
  name: string,
  description?: string
) {
  if (!name?.trim()) throw new Error("El nombre es obligatorio");

  // Verificar que no exista otra actividad con el mismo nombre
  const duplicate = await prisma.activity.findFirst({
    where: { name: name.trim(), NOT: { id } },
  });
  if (duplicate) throw new Error(`Ya existe una actividad llamada "${name.trim()}"`);

  await prisma.activity.update({
    where: { id },
    data: { name: name.trim(), description },
  });

  revalidatePath("/admin/actividades");
}
