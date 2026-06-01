"use server";

import prisma from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function deleteCategory(id: number) {
    // Verificar si tiene destinos asociados
    const count = await prisma.destination.count({ where: { categoryId: id } });
    if (count > 0) throw new Error("No se puede eliminar una categoría que tiene destinos asociados");

    await prisma.category.delete({ where: { id } });
    
    revalidatePath("/admin/categorias");
    revalidatePath("/dashboard/mis-destinos");
}
