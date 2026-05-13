"use server";

import prisma from "@/lib/db";

export async function getCategory() {
    return await prisma.category.findMany({
        orderBy: { name: "asc" },
        include: {
            _count: {
                select: { destinations: true }
            }
        }
    });
}
