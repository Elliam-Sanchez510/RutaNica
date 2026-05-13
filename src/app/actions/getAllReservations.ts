"use server";

import prisma from "@/lib/db";

export async function getAllReservations() {
    try {
        const reservations = await prisma.reservation.findMany({
            include: {
                User: true,
                Destination: true,
            },
            orderBy: {
                createdAt: "desc",
            },
        });

        return reservations;
    } catch (error: any) {
        console.error("Error obteniendo reservas:", error.message || error);
        throw new Error(error.message || "No se pudieron obtener las reservas");
    }
}
