"use client";

import { useState } from "react";
import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { createReview } from "../../actions/reseñas/createReview";

export function ReviewForm({ destinationId }: { destinationId: number }) {
    const [rating, setRating] = useState<number>(0);
    const [hover, setHover] = useState<number>(0);
    const [comment, setComment] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);

        if (rating === 0) {
            setError("Por favor, selecciona una calificación.");
            return;
        }

        if (!comment.trim()) {
            setError("Por favor, escribe un comentario.");
            return;
        }

        setIsSubmitting(true);

        const formData = new FormData();
        formData.append("destinationId", destinationId.toString());
        formData.append("rating", rating.toString());
        formData.append("comment", comment);

        const result = await createReview(formData);

        setIsSubmitting(false);

        if (result?.error) {
            setError(result.error);
        } else {
            setRating(0);
            setHover(0);
            setComment("");
        }
    };

    return (
        <div className="bg-slate-50 p-6 sm:p-8 rounded-3xl border border-slate-100 shadow-sm mt-8">
            <h3 className="text-xl font-black text-slate-900 mb-4">Deja tu reseña</h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Calificación</label>
                    <div className="flex gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                            <button
                                key={star}
                                type="button"
                                className="focus:outline-none transition-transform hover:scale-110"
                                onMouseEnter={() => setHover(star)}
                                onMouseLeave={() => setHover(0)}
                                onClick={() => setRating(star)}
                            >
                                <Star
                                    className={`h-8 w-8 ${
                                        star <= (hover || rating)
                                            ? "fill-yellow-400 text-yellow-400"
                                            : "fill-slate-200 text-slate-200"
                                    } transition-colors duration-200`}
                                />
                            </button>
                        ))}
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Comentario</label>
                    <Textarea
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        placeholder="Comparte tu experiencia en este lugar..."
                        className="min-h-[120px] rounded-2xl resize-none focus-visible:ring-blue-500"
                        disabled={isSubmitting}
                    />
                </div>

                {error && (
                    <p className="text-red-500 text-sm font-medium">{error}</p>
                )}

                <Button 
                    type="submit" 
                    className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl px-8 h-12"
                    disabled={isSubmitting}
                >
                    {isSubmitting ? "Enviando..." : "Publicar Reseña"}
                </Button>
            </form>
        </div>
    );
}
