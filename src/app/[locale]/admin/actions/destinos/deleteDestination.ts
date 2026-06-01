"use server";

import prisma from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function deleteDestination(id: number) {
    await prisma.destination.delete({
        where: { id }
    });

    revalidatePath("/admin/destinos");
    revalidatePath("/dashboard/mis-destinos");
    revalidatePath("/");
}
