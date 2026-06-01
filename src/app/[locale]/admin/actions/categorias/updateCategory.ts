"use server";

import prisma from "@/lib/db";
import { revalidatePath } from "next/cache";

import { DestinationType } from "@prisma/client";

export async function updateCategory(id: number, name: string, type: DestinationType, adminOnly: boolean = false) {
    if (!name) throw new Error("El nombre es obligatorio");
    if (!type) throw new Error("El tipo es obligatorio");

    await prisma.category.update({
        where: { id },
        data: { name, type, adminOnly }
    });

    revalidatePath("/admin/categorias");
    revalidatePath("/dashboard/mis-destinos");
}
