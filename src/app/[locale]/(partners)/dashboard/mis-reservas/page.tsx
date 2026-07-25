import { Card, CardContent } from "@/components/ui/card";
import { Search, CalendarDays, Users, MapPin, Clock, CheckCircle2, XCircle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { getTranslations } from "next-intl/server";
import { getReceivedReservations } from "../dashboardActions";
import { ReservationActions } from "./ReservationActions";
import { cn } from "@/lib/utils";

export default async function MisReservasPage() {
  const t = await getTranslations("Dashboard.reservations");
  const reservations = await getReceivedReservations();

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">{t("title")}</h1>
          <p className="text-slate-500 font-medium">{t("subtitle")}</p>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="flex items-center gap-4 bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <Input 
            placeholder={t("searchPlaceholder")}
            className="pl-10 bg-slate-50 border-none rounded-xl h-11 w-full"
          />
        </div>
      </div>

      {/* Reservations List */}
      <div className="grid grid-cols-1 gap-4">
        {reservations.map((res) => (
          <Card key={res.id} className="border-none shadow-sm bg-white rounded-2xl overflow-hidden hover:shadow-md transition-all">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row justify-between gap-6">
                
                {/* User & Destination Info */}
                <div className="flex-1 space-y-4">
                  <div className="flex items-center justify-between md:justify-start gap-4">
                    <h3 className="text-xl font-bold text-slate-900">{res.userName}</h3>
                    <Badge variant="secondary" className={cn(
                      "font-bold uppercase border-none px-3 py-1",
                      res.status === "Pendiente" ? "bg-amber-100 text-amber-700" : 
                      res.status === "Confirmada" ? "bg-emerald-100 text-emerald-700" : 
                      "bg-red-100 text-red-700"
                    )}>
                      {res.status === "Pendiente" ? <Clock className="h-3 w-3 mr-1 inline" /> : 
                       res.status === "Confirmada" ? <CheckCircle2 className="h-3 w-3 mr-1 inline" /> : 
                       <XCircle className="h-3 w-3 mr-1 inline" />}
                      {res.status}
                    </Badge>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm font-medium text-slate-600">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-slate-400" />
                      <span><span className="text-slate-400">{t("labelDestination")}</span> {res.destination.name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CalendarDays className="h-4 w-4 text-slate-400" />
                      <span>{new Date(res.startDate).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-slate-400" />
                      <span>{t("guests", { count: res.guests })}</span>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center md:items-end justify-end">
                  <ReservationActions reservationId={res.id} currentStatus={res.status} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}

        {/* Empty State */}
        {reservations.length === 0 && (
          <div className="col-span-full py-20 text-center bg-white rounded-[3rem] border-2 border-dashed border-slate-200">
            <div className="h-20 w-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <CalendarDays className="h-10 w-10 text-slate-300" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">{t("emptyTitle")}</h3>
            <p className="text-slate-500 max-w-sm mx-auto mb-8 font-medium">
              {t("emptyDesc")}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
