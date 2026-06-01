"use server";

import prisma from "@/lib/db";
import { getUserSession } from "@/lib/session";
import { revalidatePath } from "next/cache";

export async function createReservation(data: {
    destinationId: number;
    startDate: Date;
    guests: number;
    phone: string;
}) {
    const user = await getUserSession();
    if (!user) throw new Error("Debes iniciar sesión para reservar");

    // Verificar que no sea el dueño (seguridad extra en el servidor)
    const destination = await prisma.destination.findUnique({
        where: { id: data.destinationId }
    });
    
    if (destination?.ownerId === user.id) {
        throw new Error("No puedes reservar tu propio destino");
    }

    const reservation = await prisma.reservation.create({
        data: {
            destinationId: data.destinationId,
            userId: user.id,
            userName: user.name,
            userEmail: user.email,
            startDate: data.startDate,
            guests: data.guests,
            phone: data.phone,
            status: "Pendiente"
        }
    });

    revalidatePath("/mis-reservas");
    revalidatePath("/dashboard/mis-reservas");
    revalidatePath("/reservations");
    revalidatePath(`/destinos/${data.destinationId}`);
    
    return reservation;
}
