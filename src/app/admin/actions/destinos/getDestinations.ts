"use server";

import prisma from "@/lib/db";

export async function getDestinations() {
    return await prisma.destination.findMany({
        orderBy: { createdAt: "desc" },
        include: {
            category: true,
            owner: {
                select: {
                    name: true,
                    email: true
                }
            }
        }
    });
}
