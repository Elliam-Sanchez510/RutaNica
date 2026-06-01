"use server";

import prisma from "@/lib/db";
import { getUserSession } from "@/lib/session";
import { revalidatePath } from "next/cache";

export async function generateAutomaticRoute(categoryName: string) {
    try {
        const user = await getUserSession();
        if (!user) {
            return { error: "Debes iniciar sesión para generar una ruta automática." };
        }

        if (!categoryName || categoryName.trim() === "") {
            return { error: "La categoría es obligatoria." };
        }

        // Find destinations in that category
        const destinations = await prisma.destination.findMany({
            where: {
                category: {
                    name: {
                        contains: categoryName,
                        mode: 'insensitive'
                    }
                }
            },
            take: 4 // Up to 4 stops
        });

        if (destinations.length === 0) {
            return { 
                error: `No se encontraron destinos disponibles en la categoría "${categoryName}". Intenta con otra categoría.` 
            };
        }

        // Create the new automatic route
        const routeName = `Aventura de ${categoryName} en Nicaragua 🏝️`;
        const description = `Ruta generada automáticamente por RutaNica para explorar maravillosos destinos de tipo: ${categoryName}.`;

        const newRoute = await prisma.route.create({
            data: {
                name: routeName,
                description,
                userId: user.id,
            }
        });

        // Add the stops in order
        for (let i = 0; i < destinations.length; i++) {
            await prisma.routeStop.create({
                data: {
                    routeId: newRoute.id,
                    destinationId: destinations[i].id,
                    order: i + 1
                }
            });
        }

        revalidatePath("/rutas");
        return { success: true, routeId: newRoute.id };
    } catch (error) {
        console.error("Error generating automatic route:", error);
        return { error: "Hubo un error al generar la ruta automática." };
    }
}
