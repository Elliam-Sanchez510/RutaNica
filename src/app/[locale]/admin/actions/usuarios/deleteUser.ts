"use server";

import prisma from "@/lib/db";
import { revalidatePath } from "next/cache";

/** Elimina un usuario de la base de datos */
export async function deleteUser(id: number) {
  const existing = await prisma.user.findUnique({ where: { id } });
  if (!existing) throw new Error("Usuario no encontrado.");

  await prisma.user.delete({ where: { id } });

  revalidatePath("/admin/usuarios");
}
