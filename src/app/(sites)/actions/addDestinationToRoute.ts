"use server";

import prisma from "@/lib/db";
import { getUserSession } from "@/lib/session";
import { revalidatePath } from "next/cache";

export async function addDestinationToRoute(routeId: number, destinationId: number) {
    try {
        const user = await getUserSession();
        if (!user) {
            return { error: "Debes iniciar sesión para editar una ruta." };
        }

        // Verify route belongs to user
        const route = await prisma.route.findUnique({
            where: { id: routeId }
        });

        if (!route || route.userId !== user.id) {
            return { error: "No tienes permiso para editar esta ruta o no existe." };
        }

        // Check if destination is already in the route
        const existingStop = await prisma.routeStop.findFirst({
            where: { routeId, destinationId }
        });

        if (existingStop) {
            return { error: "El destino ya está en esta ruta." };
        }

        // Find the highest order currently in the route
        const lastStop = await prisma.routeStop.findFirst({
            where: { routeId },
            orderBy: { order: 'desc' }
        });

        const newOrder = lastStop ? lastStop.order + 1 : 1;

        await prisma.routeStop.create({
            data: {
                routeId,
                destinationId,
                order: newOrder
            }
        });

        revalidatePath(`/rutas/${routeId}`);
        return { success: true };
    } catch (error) {
        console.error("Error adding destination to route:", error);
        return { error: "Hubo un error al añadir el destino a la ruta." };
    }
}
