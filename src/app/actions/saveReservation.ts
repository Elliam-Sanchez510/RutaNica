"use server";

import prisma from "@/lib/db";

export async function reserveDestination(
    destination: string,
    guests: number,
    startDate: string,
    endDate: string,
    userName?: string,
    userEmail?: string,
    phone?: string // <-- nuevo parámetro
) {
    // Validación básica
    if (!destination || !startDate || !endDate || guests < 1) {
        throw new Error("Datos incompletos o inválidos para la reserva");
    }

    const start = new Date(startDate);
    const end = new Date(endDate);

    if (start > end) {
        throw new Error("La fecha de inicio no puede ser mayor que la fecha de fin");
    }

    try {
        // Crear la reserva
        const reservation = await prisma.reservation.create({
            data: {
                destination,
                guests,
                startDate: start,
                endDate: end,
                status: "Pendiente",
                userName,
                userEmail,
                phone, // <-- guardar teléfono
            },
        });

        return reservation;
    } catch (error: any) {
        console.error("Error creando la reserva:", error.message || error);
        throw new Error(error.message || "No se pudo crear la reserva");
    }
}
