"use client";

import { Star } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface Review {
    id: number;
    comment: string;
    rating: number;
    createdAt: Date;
    user: {
        name: string;
        image: string | null;
    };
}

export function ReviewList({ reviews }: { reviews: Review[] }) {
    if (!reviews || reviews.length === 0) {
        return (
            <div className="text-center py-12 bg-slate-50 rounded-3xl border border-slate-100 mt-8">
                <Star className="h-12 w-12 text-slate-300 mx-auto mb-4" />
                <h3 className="text-lg font-bold text-slate-900 mb-2">Aún no hay reseñas</h3>
                <p className="text-slate-500">Sé el primero en compartir tu experiencia en este destino.</p>
            </div>
        );
    }

    return (
        <div className="space-y-6 mt-8">
            <h3 className="text-2xl font-black text-slate-900">Opiniones de los viajeros ({reviews.length})</h3>
            
            <div className="grid gap-6">
                {reviews.map((review) => (
                    <div key={review.id} className="p-6 bg-white rounded-3xl border border-slate-100 shadow-sm">
                        <div className="flex items-start justify-between mb-4">
                            <div className="flex items-center gap-4">
                                <Avatar className="h-12 w-12 border-2 border-white shadow-sm">
                                    <AvatarImage src={review.user.image || ""} />
                                    <AvatarFallback className="bg-blue-100 text-blue-700 font-bold">
                                        {review.user.name.charAt(0)}
                                    </AvatarFallback>
                                </Avatar>
                                <div>
                                    <h4 className="font-bold text-slate-900">{review.user.name}</h4>
                                    <p className="text-xs text-slate-400 font-medium">
                                        {new Date(review.createdAt).toLocaleDateString('es-ES', {
                                            year: 'numeric',
                                            month: 'long',
                                            day: 'numeric'
                                        })}
                                    </p>
                                </div>
                            </div>
                            <div className="flex gap-1">
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <Star
                                        key={star}
                                        className={`h-5 w-5 ${
                                            star <= review.rating
                                                ? "fill-yellow-400 text-yellow-400"
                                                : "fill-slate-100 text-slate-100"
                                        }`}
                                    />
                                ))}
                            </div>
                        </div>
                        <p className="text-slate-600 leading-relaxed">
                            {review.comment}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}
