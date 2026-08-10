"use client";

import { useState } from "react";
import { MapPin, Star, UserRound } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { createReview } from "../../actions/reseñas/createReview";

type ReviewUser = {
    name: string;
    email: string;
    image?: string | null;
};

export function ReviewForm({ destinationId, user }: { destinationId: number; user: ReviewUser }) {
    const [rating, setRating] = useState<number>(0);
    const [hover, setHover] = useState<number>(0);
    const [location, setLocation] = useState("");
    const [comment, setComment] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);

        if (rating === 0) {
            setError("Por favor, selecciona una calificacion.");
            return;
        }

        if (!location.trim()) {
            setError("Por favor, escribe tu ubicacion.");
            return;
        }

        if (!comment.trim()) {
            setError("Por favor, cuentanos tu experiencia.");
            return;
        }

        setIsSubmitting(true);

        const formData = new FormData();
        formData.append("destinationId", destinationId.toString());
        formData.append("rating", rating.toString());
        formData.append("location", location);
        formData.append("comment", comment);

        const result = await createReview(formData);

        setIsSubmitting(false);

        if (result?.error) {
            setError(result.error);
        } else {
            setRating(0);
            setHover(0);
            setLocation("");
            setComment("");
        }
    };

    return (
        <div className="mt-8 rounded-3xl border border-slate-100 bg-slate-50 p-6 shadow-sm sm:p-8">
            <div className="mb-8 flex items-center gap-4">
                <Avatar className="h-14 w-14 border border-slate-200 bg-blue-50">
                    <AvatarImage src={user.image || ""} alt={user.name} />
                    <AvatarFallback className="bg-blue-100 text-blue-700">
                        <UserRound className="h-6 w-6" />
                    </AvatarFallback>
                </Avatar>
                <div>
                    <h3 className="text-2xl font-black text-slate-900">Comparte tu experiencia</h3>
                    <p className="text-sm font-medium text-slate-500">
                        Hola, <span className="font-bold text-slate-700">{user.name}</span>
                    </p>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div>
                        <label className="mb-2 block text-sm font-bold text-slate-700">Nombre completo</label>
                        <Input
                            value={user.name}
                            readOnly
                            className="h-11 rounded-xl bg-white text-slate-700"
                        />
                    </div>

                    <div>
                        <label className="mb-2 flex items-center gap-1.5 text-sm font-bold text-slate-700">
                            <MapPin className="h-4 w-4" />
                            Ubicacion
                        </label>
                        <Input
                            value={location}
                            onChange={(e) => setLocation(e.target.value)}
                            placeholder="Ciudad, Pais"
                            className="h-11 rounded-xl bg-white"
                            disabled={isSubmitting}
                        />
                    </div>
                </div>

                <div>
                    <label className="mb-2 block text-sm font-bold text-slate-700">Calificacion general</label>
                    <div className="flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                            <button
                                key={star}
                                type="button"
                                className="transition-transform hover:scale-110 focus:outline-none"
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
                        {rating > 0 && <span className="ml-2 text-sm font-medium text-slate-500">({rating}/5)</span>}
                    </div>
                </div>

                <div>
                    <label className="mb-2 block text-sm font-bold text-slate-700">Tu experiencia</label>
                    <Textarea
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        placeholder="Cuentanos sobre tu estancia: que te gusto mas? Recomendarias este lugar?"
                        className="min-h-[120px] resize-none rounded-2xl bg-white focus-visible:ring-blue-500"
                        disabled={isSubmitting}
                    />
                    <p className="mt-2 text-xs font-medium text-slate-500">
                        Comparte detalles especificos que puedan ayudar a otros viajeros.
                    </p>
                </div>

                {error && (
                    <p className="text-sm font-medium text-red-500">{error}</p>
                )}

                <Button
                    type="submit"
                    className="h-12 w-full rounded-xl bg-blue-600 px-8 font-bold text-white hover:bg-blue-700"
                    disabled={isSubmitting}
                >
                    {isSubmitting ? "Enviando..." : "Publicar testimonial"}
                </Button>
            </form>
        </div>
    );
}
