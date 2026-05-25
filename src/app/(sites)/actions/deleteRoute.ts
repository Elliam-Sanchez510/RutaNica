"use server";

import prisma from "@/lib/db";
import { getUserSession } from "@/lib/session";
import { revalidatePath } from "next/cache";

export async function deleteRoute(routeId: number) {
    try {
        const user = await getUserSession();
        if (!user) {
            return { error: "Debes iniciar sesión." };
        }

        // Verify the route belongs to this user
        const route = await prisma.route.findFirst({
            where: { id: routeId, userId: user.id }
        });

        if (!route) {
            return { error: "Ruta no encontrada o no te pertenece." };
        }

        // Delete route (cascade deletes RouteStops too)
        await prisma.route.delete({
            where: { id: routeId }
        });

        revalidatePath("/rutas");
        return { success: true };
    } catch (error) {
        console.error("Error deleting route:", error);
        return { error: "Hubo un error al eliminar la ruta." };
    }
}
