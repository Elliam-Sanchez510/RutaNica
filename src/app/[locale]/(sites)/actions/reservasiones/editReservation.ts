"use server";

import prisma from "@/lib/db";

interface EditReservationParams {
    id: number;
    destination?: string;
    startDate?: string;
    endDate?: string;
    guests?: number;
    userName?: string;
    userEmail?: string;
    status?: string;
}

export async function editReservation({
    id,
    destination,
    startDate,
    endDate,
    guests,
    userName,
    userEmail,
    status,
}: EditReservationParams) {
    // Validación básica
    if (!id) throw new Error("ID de la reservación es requerido");

    const dataToUpdate: any = {};

    if (destination) dataToUpdate.destination = destination;
    if (startDate) dataToUpdate.startDate = new Date(startDate);
    if (endDate) dataToUpdate.endDate = new Date(endDate);
    if (guests !== undefined) dataToUpdate.guests = guests;
    if (userName) dataToUpdate.userName = userName;
    if (userEmail) dataToUpdate.userEmail = userEmail;
    if (status) dataToUpdate.status = status;

    try {
        const updatedReservation = await prisma.reservation.update({
            where: { id },
            data: dataToUpdate,
        });

        return updatedReservation;
    } catch (error: any) {
        console.error("Error actualizando la reservación:", error.message || error);
        throw new Error(error.message || "No se pudo actualizar la reservación");
    }
}
