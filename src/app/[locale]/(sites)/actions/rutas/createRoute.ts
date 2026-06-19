"use server";

import prisma from "@/lib/db";
import { getUserSession } from "@/lib/session";
import { revalidatePath } from "next/cache";

export async function createRoute(formData: FormData) {
    try {
        const user = await getUserSession();
        if (!user) {
            return { error: "Debes iniciar sesión para crear una ruta." };
        }

        const name = formData.get("name") as string;
        const description = formData.get("description") as string;
        const destinationId = formData.get("destinationId") as string; // Optional: to add immediately

        if (!name || name.trim() === "") {
            return { error: "El nombre de la ruta es obligatorio." };
        }

        const newRoute = await prisma.route.create({
            data: {
                name,
                description,
                userId: user.id,
            }
        });

        if (destinationId) {
            await prisma.routeStop.create({
                data: {
                    routeId: newRoute.id,
                    destinationId: parseInt(destinationId),
                    order: 1
                }
            });
        }

        revalidatePath("/rutas");
        return { success: true, routeId: newRoute.id };
    } catch (error) {
        console.error("Error creating route:", error);
        return { error: "Hubo un error al crear la ruta." };
    }
}
