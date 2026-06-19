"use server";

import prisma from "@/lib/db";
import { getUserSession } from "@/lib/session";
import { revalidatePath } from "next/cache";

/**
 * Obtiene estadísticas rápidas para el dashboard del socio
 */
export async function getPartnerStats() {
    const user = await getUserSession();
    if (!user) throw new Error("No autenticado");

    const [destinationsCount, reservationsCount] = await Promise.all([
        prisma.destination.count({ where: { ownerId: user.id } }),
        prisma.reservation.count({ where: { destination: { ownerId: user.id } } })
    ]);

    const pendingReservations = await prisma.reservation.count({
        where: { 
            destination: { ownerId: user.id },
            status: "Pendiente"
        }
    });

    return {
        destinationsCount,
        reservationsCount,
        pendingReservations
    };
}

/**
 * Obtiene los destinos del usuario actual
 */
export async function getMyDestinations() {
    const user = await getUserSession();
    if (!user) throw new Error("No autenticado");

    return await prisma.destination.findMany({
        where: { ownerId: user.id },
        include: { category: true },
        orderBy: { createdAt: "desc" }
    });
}

/**
 * Obtiene las reservaciones recibidas por el socio
 */
export async function getReceivedReservations() {
    const user = await getUserSession();
    if (!user) throw new Error("No autenticado");

    return await prisma.reservation.findMany({
        where: { 
            destination: { ownerId: user.id } 
        },
        include: { 
            destination: true,
            user: true
        },
        orderBy: { createdAt: "desc" }
    });
}

/**
 * Actualiza el estado de una reservación
 */
export async function updateReservationStatus(id: number, status: string) {
    const user = await getUserSession();
    if (!user) throw new Error("No autenticado");

    // Verificar que la reservación pertenezca a un destino del usuario
    const reservation = await prisma.reservation.findFirst({
        where: { 
            id,
            destination: { ownerId: user.id }
        }
    });

    if (!reservation) throw new Error("Reservación no encontrada o no autorizada");

    await prisma.reservation.update({
        where: { id },
        data: { status }
    });

    revalidatePath("/dashboard/mis-reservas");
}

/**
 * Obtiene todas las categorías disponibles
 */
export async function getCategories() {
    const user = await getUserSession();
    const isAdmin = user?.role.toLowerCase() === "admin";
    
    return await prisma.category.findMany({
        where: isAdmin ? undefined : { adminOnly: false },
        orderBy: { name: "asc" }
    });
}

/**
 * Crea un nuevo destino vinculado al usuario actual
 */
export async function createDestination(data: {
    name: string;
    location: string;
    description: string;
    price: string;
    categoryId: number;
    image?: string;
    latitude?: number;
    longitude?: number;
}) {
    const user = await getUserSession();
    if (!user) throw new Error("No autenticado");

    const category = await prisma.category.findUnique({ where: { id: data.categoryId } });
    if (!category) throw new Error("Categoría no encontrada");

    const isAdmin = user.role.toLowerCase() === "admin";
    
    if (category.adminOnly && !isAdmin) {
        throw new Error("Autorización denegada: Sólo los administradores pueden utilizar esta categoría.");
    }

    const newDestination = await prisma.destination.create({
        data: {
            name: data.name,
            location: data.location,
            description: data.description,
            price: data.price,
            categoryId: data.categoryId,
            image: data.image,
            latitude: data.latitude ?? null,
            longitude: data.longitude ?? null,
            ownerId: isAdmin ? null : user.id
        }
    });

    revalidatePath("/dashboard/mis-destinos");
    revalidatePath("/dashboard");
    return newDestination;
}

/**
 * Actualiza un destino si pertenece al usuario actual
 */
export async function updateDestination(
    id: number,
    data: {
        name: string;
        location: string;
        description: string;
        price: string;
        categoryId: number;
        image?: string;
        latitude?: number;
        longitude?: number;
    }
) {
    const user = await getUserSession();
    if (!user) throw new Error("No autenticado");

    const isAdmin = user.role.toLowerCase() === "admin";

    const destination = await prisma.destination.findFirst({
        where: isAdmin ? { id } : { id, ownerId: user.id }
    });

    if (!destination) throw new Error("Destino no encontrado o no autorizado");

    if (data.categoryId !== destination.categoryId) {
        const category = await prisma.category.findUnique({ where: { id: data.categoryId } });
        if (!category) throw new Error("Categoría no encontrada");

        if (category.adminOnly && !isAdmin) {
            throw new Error("Autorización denegada: Sólo los administradores pueden utilizar esta categoría.");
        }
    }

    const updatedDestination = await prisma.destination.update({
        where: { id },
        data: {
            name: data.name,
            location: data.location,
            description: data.description,
            price: data.price,
            categoryId: data.categoryId,
            image: data.image,
            latitude: data.latitude ?? null,
            longitude: data.longitude ?? null,
        }
    });

    revalidatePath("/dashboard/mis-destinos");
    revalidatePath("/dashboard");
    revalidatePath("/");
    revalidatePath(`/destinos/${id}`);

    return updatedDestination;
}

/**
 * Elimina un destino si pertenece al usuario actual
 */
export async function deleteDestination(id: number) {
    const user = await getUserSession();
    if (!user) throw new Error("No autenticado");

    const destination = await prisma.destination.findFirst({
        where: { id, ownerId: user.id }
    });

    if (!destination) throw new Error("Destino no encontrado o no autorizado");

    try {
        await prisma.$transaction([
            prisma.review.deleteMany({ where: { destinationId: id } }),
            prisma.reservation.deleteMany({ where: { destinationId: id } }),
            prisma.destination.delete({ where: { id } })
        ]);
    } catch (error: any) {
        if (error?.code === "P2003") {
            throw new Error("No puedes eliminar este destino porque tiene registros asociados que no se pudieron eliminar automáticamente.");
        }

        throw error;
    }

    revalidatePath("/dashboard/mis-destinos");
    revalidatePath("/dashboard");
    revalidatePath("/");
    revalidatePath(`/destinos/${id}`);
}
