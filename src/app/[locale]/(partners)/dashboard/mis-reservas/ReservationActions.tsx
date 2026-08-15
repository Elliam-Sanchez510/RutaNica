"use client";

import { useTransition } from "react";
import { Button } from "@/components/ui/button";
import { updateReservationStatus } from "../dashboardActions";
import { toast } from "sonner";
import { Check, X, Loader2, MoreHorizontal } from "lucide-react";
import { useTranslations } from "next-intl";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function ReservationActions({ reservationId, currentStatus }: { reservationId: number, currentStatus: string }) {
    const [isPending, startTransition] = useTransition();
    const t = useTranslations("Dashboard.reservations");

    const handleUpdate = (status: string) => {
        startTransition(async () => {
            try {
                await updateReservationStatus(reservationId, status);
                toast.success(status === "Confirmada" ? t("toastAccepted") : t("toastRejected"));
            } catch {
                toast.error(t("toastError"));
            }
        });
    }

    const isNotPending = currentStatus !== "Pendiente";

    return (
        <div className="flex items-center justify-end">
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button
                        variant="ghost"
                        disabled={isPending}
                        className="h-9 w-9 p-0 text-slate-400 hover:text-slate-100 hover:bg-slate-800/80 rounded-full transition-all focus-visible:ring-slate-700"
                    >
                        {isPending ? (
                            <Loader2 className="h-5 w-5 animate-spin" />
                        ) : (
                            <MoreHorizontal className="h-5 w-5" />
                        )}
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                    align="end"
                    className="w-48 bg-slate-900 border-slate-800/80 text-slate-100 rounded-2xl shadow-xl p-1.5 animate-in fade-in-50 slide-in-from-top-1"
                >
                    <DropdownMenuItem
                        onClick={() => handleUpdate("Confirmada")}
                        disabled={isNotPending}
                        className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl cursor-pointer text-sm font-semibold text-emerald-400 hover:text-emerald-300 focus:bg-emerald-950/40 focus:text-emerald-300 transition-colors disabled:opacity-40 disabled:pointer-events-none"
                    >
                        <Check className="h-4 w-4 text-emerald-400/80" />
                        <span>{t("accept")}</span>
                    </DropdownMenuItem>

                    <DropdownMenuItem
                        onClick={() => handleUpdate("Rechazada")}
                        disabled={isNotPending}
                        className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl cursor-pointer text-sm font-semibold text-red-400 hover:text-red-300 focus:bg-red-950/40 focus:text-red-300 transition-colors disabled:opacity-40 disabled:pointer-events-none"
                    >
                        <X className="h-4 w-4 text-red-400/80" />
                        <span>Cancelar</span>
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
        </div>
    );
}
