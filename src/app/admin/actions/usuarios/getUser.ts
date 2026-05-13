"use server";

import prisma from "@/lib/db";

/**
 * Obtiene todos los usuarios de la base de datos.
 * Esta acción está diseñada para ser utilizada en el panel de administración.
 */
export async function getAllUsers() {
    try {
        const users = await prisma.user.findMany({
            orderBy: {
                id: "desc"
            },
            select: {
                id: true,
                name: true,
                email: true,
                image: true,
                role: true,
                // Puedes añadir más campos aquí si es necesario
            }
        });
        return users;
    } catch (error) {
        console.error("Error al obtener usuarios:", error);
        throw new Error("No se pudieron cargar los usuarios.");
    }
}
