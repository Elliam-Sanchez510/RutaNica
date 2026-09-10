"use server";

import prisma from "@/lib/db";

/** Retorna todos los roles disponibles para el selector del formulario de edición */
export async function getAllRoles() {
  return prisma.role.findMany({
    orderBy: { id: "asc" },
    select: { id: true, roleName: true },
  });
}
