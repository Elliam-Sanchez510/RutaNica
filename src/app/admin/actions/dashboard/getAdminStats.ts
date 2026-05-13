"use server";

import prisma from "@/lib/db";

export async function getAdminStats() {
    const [userCount, destinationCount, reservationCount, categoryCount] = await Promise.all([
        prisma.user.count(),
        prisma.destination.count(),
        prisma.reservation.count(),
        prisma.category.count()
    ]);

    // Obtener reservaciones recientes
    const recentReservations = await prisma.reservation.findMany({
        take: 5,
        orderBy: { createdAt: "desc" },
        include: {
            destination: true,
            user: true
        }
    });

    return {
        userCount,
        destinationCount,
        reservationCount,
        categoryCount,
        recentReservations
    };
}
