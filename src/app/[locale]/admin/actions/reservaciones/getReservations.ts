"use server";

import prisma from "@/lib/db";

export async function getReservations() {
    return await prisma.reservation.findMany({
        orderBy: { createdAt: "desc" },
        include: {
            destination: {
                include: {
                    owner: {
                        select: { name: true }
                    }
                }
            },
            user: {
                select: {
                    name: true,
                    email: true
                }
            }
        }
    });
}
