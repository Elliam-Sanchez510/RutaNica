"use server";

import prisma from "@/lib/db";

export async function getDestinationById(id: number) {
    try {
        const destination = await prisma.destination.findUnique({
            where: { id },
            include: {
                category: true,
                owner: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                        image: true
                    }
                }
            }
        });
        return destination;
    } catch (error) {
        console.error("Error fetching destination by ID:", error);
        return null;
    }
}
