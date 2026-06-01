"use server";

import prisma from "@/lib/db";

export async function getRouteById(id: number) {
    try {
        const route = await prisma.route.findUnique({
            where: { id },
            include: {
                user: {
                    select: {
                        id: true,
                        name: true,
                        image: true
                    }
                },
                stops: {
                    include: {
                        destination: true
                    },
                    orderBy: {
                        order: 'asc'
                    }
                }
            }
        });

        return route;
    } catch (error) {
        console.error("Error fetching route by ID:", error);
        return null;
    }
}
