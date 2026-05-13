"use server";

import prisma from "@/lib/db";

export async function getFeaturedDestinations() {
    try {
        const destinations = await prisma.destination.findMany({
            take: 6,
            orderBy: {
                createdAt: "desc"
            },
            include: {
                category: true
            }
        });
        return destinations;
    } catch (error) {
        console.error("Error fetching featured destinations:", error);
        return [];
    }
}
