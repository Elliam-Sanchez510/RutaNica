"use client";

import { useState, useTransition } from "react";
import { Check, Loader2, MoreHorizontal, Trash2, X } from "lucide-react";
import { toast } from "sonner";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import { deleteReview, updateReviewStatus } from "../dashboardActions";

type ReviewStatus = "PENDING" | "APPROVED" | "REJECTED";

export function ReviewModerationActions({
    reviewId,
    currentStatus
}: {
    reviewId: number;
    currentStatus: ReviewStatus;
}) {
    const [isPending, startTransition] = useTransition();
    const [deleteOpen, setDeleteOpen] = useState(false);

    const handleStatus = (status: ReviewStatus) => {
        startTransition(async () => {
            try {
                await updateReviewStatus(reviewId, status);
                toast.success(status === "APPROVED" ? "Testimonial aprobado." : "Testimonial rechazado.");
            } catch {
                toast.error("No se pudo actualizar el testimonial.");
            }
        });
    };

    const handleDelete = () => {
        startTransition(async () => {
            try {
                await deleteReview(reviewId);
                toast.success("Testimonial eliminado.");
            } catch {
                toast.error("No se pudo eliminar el testimonial.");
            }
        });
    };

    return (
        <>
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button
                        variant="ghost"
                        size="icon"
                        disabled={isPending}
                        className="h-9 w-9 rounded-full text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                    >
                        {isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <MoreHorizontal className="h-5 w-5" />}
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-44 rounded-xl">
                    {currentStatus !== "APPROVED" && (
                        <DropdownMenuItem onClick={() => handleStatus("APPROVED")} className="cursor-pointer font-semibold">
                            <Check className="mr-2 h-4 w-4 text-emerald-600" />
                            Aprobar
                        </DropdownMenuItem>
                    )}
                    {currentStatus !== "REJECTED" && (
                        <DropdownMenuItem onClick={() => handleStatus("REJECTED")} className="cursor-pointer font-semibold">
                            <X className="mr-2 h-4 w-4 text-amber-600" />
                            Rechazar
                        </DropdownMenuItem>
                    )}
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                        onClick={() => setDeleteOpen(true)}
                        className="cursor-pointer font-semibold text-red-600 focus:text-red-600"
                    >
                        <Trash2 className="mr-2 h-4 w-4" />
                        Eliminar
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>

            <AlertDialog open={deleteOpen} onOpenChange={setDeleteOpen}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Eliminar testimonial</AlertDialogTitle>
                        <AlertDialogDescription>
                            Esta accion elimina el comentario permanentemente y recalcula la calificacion publica del destino.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Cancelar</AlertDialogCancel>
                        <AlertDialogAction
                            onClick={handleDelete}
                            className="bg-red-600 text-white hover:bg-red-700"
                        >
                            Eliminar
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </>
    );
}
