"use server";

import prisma from "@/lib/db";
import { revalidatePath } from "next/cache";

import { DestinationType } from "@prisma/client";

export async function saveCategory(name: string, type: DestinationType, color?: string, icon?: string, adminOnly: boolean = false) {
    if (!name) throw new Error("El nombre es obligatorio");
    if (!type) throw new Error("El tipo es obligatorio");
    
    await prisma.category.create({
        data: { name, type, color, icon, adminOnly }
    });
    
    revalidatePath("/admin/categorias");
    revalidatePath("/dashboard/mis-destinos");
}
