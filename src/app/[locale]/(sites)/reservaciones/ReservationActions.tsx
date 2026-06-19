"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { CheckCircle2, XCircle, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useTranslations } from "next-intl";
// import { updateReservationStatus } from "../../dashboard/dashboardActions";

export function ReservationActions({ id: _id, currentStatus }: { id: number; currentStatus: string }) {
  const t = useTranslations("Dashboard.reservations");
  const [loading, setLoading] = useState<string | null>(null);

  const handleStatusUpdate = async (newStatus: string) => {
    setLoading(newStatus);
    try {
      // await updateReservationStatus(_id, newStatus);
      toast.success(newStatus === "Confirmado" ? t("toastAccepted") : t("toastRejected"));
    } catch (error) {
      console.error(error);
      toast.error(t("toastError"));
    } finally {
      setLoading(null);
    }
  };

  if (currentStatus !== "Pendiente") {
    return (
      <div className="flex items-center gap-2 text-xs font-bold uppercase">
        {currentStatus === "Confirmado" ? (
          <span className="text-emerald-600 flex items-center gap-1">
            <CheckCircle2 className="h-4 w-4" /> {t("confirmed")}
          </span>
        ) : (
          <span className="text-red-600 flex items-center gap-1">
            <XCircle className="h-4 w-4" /> {t("rejected")}
          </span>
        )}
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <Button 
        size="sm" 
        variant="outline" 
        className="rounded-lg border-emerald-200 text-emerald-600 hover:bg-emerald-50 hover:text-emerald-700 font-bold"
        onClick={() => handleStatusUpdate("Confirmado")}
        disabled={loading !== null}
      >
        {loading === "Confirmado" ? <Loader2 className="h-4 w-4 animate-spin" /> : t("accept")}
      </Button>
      <Button 
        size="sm" 
        variant="outline" 
        className="rounded-lg border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700 font-bold"
        onClick={() => handleStatusUpdate("Rechazado")}
        disabled={loading !== null}
      >
        {loading === "Rechazado" ? <Loader2 className="h-4 w-4 animate-spin" /> : t("reject")}
      </Button>
    </div>
  );
}
