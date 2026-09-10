"use server";

import prisma from "@/lib/db";
import { revalidatePath } from "next/cache";

/** Actualiza nombre, email y rol de un usuario */
export async function updateUser(
  id: number,
  data: { name: string; email: string; roleId: number }
) {
  const existing = await prisma.user.findUnique({ where: { id } });
  if (!existing) throw new Error("Usuario no encontrado.");

  const emailTaken = await prisma.user.findFirst({
    where: { email: data.email, NOT: { id } },
  });
  if (emailTaken) throw new Error("El correo ya está en uso por otro usuario.");

  await prisma.user.update({
    where: { id },
    data: {
      name: data.name.trim(),
      email: data.email.trim().toLowerCase(),
      roleId: data.roleId,
    },
  });

  revalidatePath("/admin/usuarios");
}
