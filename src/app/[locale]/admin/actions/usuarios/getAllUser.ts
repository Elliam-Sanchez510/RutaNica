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
            include: {
                role: true,
            }
        });
        return users.map(user => ({
            id: user.id,
            name: user.name,
            email: user.email,
            image: user.image,
            role: user.role.roleName,
            roleId: user.roleId,
        }));
    } catch (error) {
        console.error("Error al obtener usuarios:", error);
        throw new Error("No se pudieron cargar los usuarios.");
    }
}
