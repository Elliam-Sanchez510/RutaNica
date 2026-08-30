"use server";

import prisma from "@/lib/db";

export async function getDestinationsFiltered({
    categoryId,
    search,
}: {
    categoryId?: number;
    search?: string;
}) {
    return await prisma.destination.findMany({
        where: {
            ...(categoryId && { categoryId }),
            ...(search && {
                OR: [
                    { name: { contains: search, mode: "insensitive" } },
                    { location: { contains: search, mode: "insensitive" } },
                    { description: { contains: search, mode: "insensitive" } },
                ],
            }),
        },
        orderBy: { createdAt: "desc" },
        include: {
            category: true,
        },
    });
}
