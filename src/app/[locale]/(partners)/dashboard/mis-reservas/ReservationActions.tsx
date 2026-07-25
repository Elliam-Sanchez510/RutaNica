"use client";

import { useTransition } from "react";
import { Button } from "@/components/ui/button";
import { updateReservationStatus } from "../dashboardActions";
import { toast } from "sonner";
import { Check, X, Loader2 } from "lucide-react";
import { useTranslations } from "next-intl";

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

    if (currentStatus !== "Pendiente") return null;

    return (
        <div className="flex gap-2">
            <Button 
                variant="outline" 
                size="sm"
                onClick={() => handleUpdate("Rechazada")}
                disabled={isPending}
                className="text-red-600 hover:text-red-700 hover:bg-red-50 border-red-200"
            >
                {isPending ? <Loader2 className="h-4 w-4 animate-spin mr-1" /> : <X className="h-4 w-4 mr-1" />}
                {t("reject")}
            </Button>
            <Button 
                size="sm"
                onClick={() => handleUpdate("Confirmada")}
                disabled={isPending}
                className="bg-emerald-600 hover:bg-emerald-700 text-white"
            >
                {isPending ? <Loader2 className="h-4 w-4 animate-spin mr-1" /> : <Check className="h-4 w-4 mr-1" />}
                {t("accept")}
            </Button>
        </div>
    );
}
