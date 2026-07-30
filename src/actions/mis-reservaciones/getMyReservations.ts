"use server";

import prisma from "@/lib/db";
import { getUserSession } from "@/lib/session";

export async function getMyReservations() {
    const user = await getUserSession();
    if (!user) return [];

    try {
        const reservations = await prisma.reservation.findMany({
            where: {
                userId: user.id
            },
            include: {
                destination: {
                    select: {
                        name: true,
                        image: true,
                        location: true
                    }
                }
            },
            orderBy: {
                createdAt: "desc"
            }
        });
        return reservations;
    } catch (error) {
        console.error("Error fetching my reservations:", error);
        return [];
    }
}
