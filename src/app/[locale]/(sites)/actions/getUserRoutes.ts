"use server";

import prisma from "@/lib/db";
import { getUserSession } from "@/lib/session";

export async function getUserRoutes() {
    try {
        const user = await getUserSession();
        if (!user) return [];

        const routes = await prisma.route.findMany({
            where: { userId: user.id },
            include: {
                stops: {
                    include: {
                        destination: {
                            select: {
                                id: true,
                                name: true,
                                image: true,
                                latitude: true,
                                longitude: true,
                                description: true
                            }
                        }
                    },
                    orderBy: {
                        order: 'asc'
                    }
                }
            },
            orderBy: {
                createdAt: 'desc'
            }
        });

        return routes;
    } catch (error) {
        console.error("Error fetching user routes:", error);
        return [];
    }
}
