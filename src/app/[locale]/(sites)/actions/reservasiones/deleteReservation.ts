// app/actions/deleteReservation.ts
"use server";

import prisma from "@/lib/db";

export async function deleteReservation(reservationId: number) {
    if (!reservationId) {
        throw new Error("ID de reservación inválido.");
    }

    try {
        // Eliminar la reservación por ID
        const deleted = await prisma.reservation.delete({
            where: { id: reservationId },
        });

        return deleted;
    } catch (error: any) {
        console.error("Error al eliminar la reservación:", error.message || error);
        throw new Error(error.message || "No se pudo eliminar la reservación.");
    }
}
