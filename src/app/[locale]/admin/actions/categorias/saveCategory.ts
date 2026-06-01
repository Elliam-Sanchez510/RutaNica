"use server";

import prisma from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function saveCategory(name: string, color?: string, icon?: string) {
    if (!name) throw new Error("El nombre es obligatorio");
    
    await prisma.category.create({
        data: { name, color, icon }
    });
    
    revalidatePath("/admin/categorias");
    revalidatePath("/dashboard/mis-destinos");
}
