"use server";

import prisma from "@/lib/db";

export async function getUser(email: string) {
    if (!email) throw new Error("No se proporcionó correo del usuario.");

    const user = await prisma.user.findUnique({
        where: { email },
        select: {
            name: true,
            email: true,
        },
    });

    if (!user) throw new Error("Usuario no encontrado.");

    return user;
}
