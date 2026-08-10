"use server";

import prisma from "@/lib/db";
import { getUserSession } from "@/lib/session";
import { revalidatePath } from "next/cache";

export async function createReview(formData: FormData) {
    try {
        const user = await getUserSession();

        if (!user) {
            return { error: "Debes iniciar sesión para dejar una reseña." };
        }

        const destinationId = parseInt(formData.get("destinationId") as string);
        const rating = parseInt(formData.get("rating") as string);
        const location = formData.get("location") as string;
        const comment = formData.get("comment") as string;

        if (!destinationId || !rating || !location?.trim() || !comment?.trim()) {
            return { error: "Todos los campos son obligatorios." };
        }

        if (rating < 1 || rating > 5) {
            return { error: "La calificación debe estar entre 1 y 5." };
        }

        // Crear la reseña
        await prisma.review.create({
            data: {
                comment,
                rating,
                location: location.trim(),
                status: "PENDING",
                userId: user.id,
                destinationId
            }
        });

        // Recalcular el rating promedio publico del destino
        const allReviews = await prisma.review.findMany({
            where: {
                destinationId,
                status: "APPROVED"
            }
        });

        const totalRating = allReviews.reduce((acc, review) => acc + review.rating, 0);
        const averageRating = allReviews.length > 0 ? totalRating / allReviews.length : 0;

        // Actualizar el destino con el nuevo rating
        await prisma.destination.update({
            where: { id: destinationId },
            data: { rating: averageRating }
        });

        // Revalidar la página del destino
        revalidatePath(`/destinos/${destinationId}`);

        return { success: true };
    } catch (error) {
        console.error("Error creating review:", error);
        return { error: "Hubo un error al guardar la reseña. Inténtalo de nuevo." };
    }
}
