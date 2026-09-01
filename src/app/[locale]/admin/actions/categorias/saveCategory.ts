"use server";

import prisma from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function saveCategory(name: string, description?: string, adminOnly: boolean = false) {
    if (!name) throw new Error("El nombre es obligatorio");

    await prisma.category.create({
        data: { name, description, adminOnly }
    });

    revalidatePath("/admin/categorias");
    revalidatePath("/dashboard/mis-destinos");
}
