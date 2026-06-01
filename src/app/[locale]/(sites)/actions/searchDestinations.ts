"use server";

import prisma from "@/lib/db";

export async function searchDestinations(query: string) {
    try {
        if (!query || query.trim().length < 2) return [];

        const destinations = await prisma.destination.findMany({
            where: {
                OR: [
                    { name: { contains: query, mode: 'insensitive' } },
                    { location: { contains: query, mode: 'insensitive' } },
                    { description: { contains: query, mode: 'insensitive' } },
                ]
            },
            select: {
                id: true,
                name: true,
                location: true,
                latitude: true,
                longitude: true,
                image: true,
                category: {
                    select: { name: true }
                }
            },
            take: 8
        });

        return destinations;
    } catch (error) {
        console.error("Error searching destinations:", error);
        return [];
    }
}
