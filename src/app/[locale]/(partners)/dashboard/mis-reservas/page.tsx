import { Card, CardContent } from "@/components/ui/card";
import { Search, CalendarDays, Users, MapPin, Clock, CheckCircle2, XCircle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { getTranslations } from "next-intl/server";
import { getReceivedReservations } from "../dashboardActions";
import { ReservationActions } from "./ReservationActions";
import { cn } from "@/lib/utils";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@/components/ui/table";

export default async function MisReservasPage() {
  const t = await getTranslations("Dashboard.reservations");
  const reservations = await getReceivedReservations();

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">{t("title")}</h1>
          <p className="text-slate-500 dark:text-slate-400 font-medium">{t("subtitle")}</p>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="flex items-center gap-4 bg-white dark:bg-slate-900 p-4 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <Input
            placeholder={t("searchPlaceholder")}
            className="pl-10 bg-slate-50 dark:bg-slate-800 border-none rounded-xl h-11 w-full text-slate-900 dark:text-slate-100"
          />
        </div>
      </div>

      {/* Reservations Table */}
      <Card className="border border-slate-200/80 bg-white text-slate-900 shadow-lg dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100 rounded-3xl overflow-hidden">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader className="bg-slate-100/90 border-b border-slate-200/80 dark:bg-slate-900/80 dark:border-slate-800/80">
                <TableRow className="hover:bg-transparent border-slate-200/80 dark:border-slate-800/80">
                  <TableHead className="w-16 px-6 py-5 font-black text-slate-500 dark:text-slate-400 text-center">N°</TableHead>
                  <TableHead className="px-6 py-5 font-black text-slate-500 dark:text-slate-400">Cliente / Turista</TableHead>
                  <TableHead className="px-6 py-5 font-black text-slate-500 dark:text-slate-400">Destino</TableHead>
                  <TableHead className="px-6 py-5 font-black text-slate-500 dark:text-slate-400">Fecha de Inicio</TableHead>
                  <TableHead className="px-6 py-5 font-black text-slate-500 dark:text-slate-400">Huéspedes</TableHead>
                  <TableHead className="px-6 py-5 font-black text-slate-500 dark:text-slate-400">Estado</TableHead>
                  <TableHead className="w-24 px-6 py-5 font-black text-slate-500 dark:text-slate-400 text-right">Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {reservations.map((res, index) => (
                  <TableRow
                    key={res.id}
                    className="border-b border-slate-200/80 hover:bg-slate-50/80 transition-colors dark:border-slate-900 dark:hover:bg-slate-900/30"
                  >
                    <TableCell className="px-6 py-5 font-black text-slate-500 dark:text-slate-400 text-center">
                      {index + 1}
                    </TableCell>
                    <TableCell className="px-6 py-5">
                      <span className="font-bold text-base text-slate-900 dark:text-slate-100">{res.userName}</span>
                    </TableCell>
                    <TableCell className="px-6 py-5">
                      <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                        <MapPin className="h-4 w-4 text-blue-500 shrink-0" />
                        <span className="font-semibold">{res.destination.name}</span>
                      </div>
                    </TableCell>
                    <TableCell className="px-6 py-5">
                      <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                        <CalendarDays className="h-4 w-4 text-slate-500 shrink-0" />
                        <span className="font-medium">{new Date(res.startDate).toLocaleDateString()}</span>
                      </div>
                    </TableCell>
                    <TableCell className="px-6 py-5">
                      <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                        <Users className="h-4 w-4 text-slate-500 shrink-0" />
                        <span className="font-medium">{t("guests", { count: res.guests })}</span>
                      </div>
                    </TableCell>
                    <TableCell className="px-6 py-5">
                      <Badge variant="secondary" className={cn(
                        "font-bold uppercase border px-3 py-1 rounded-full text-xs font-black shadow-sm",
                        res.status === "Pendiente"
                          ? "bg-amber-100 text-amber-700 border-amber-200 dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-500/20"
                          : res.status === "Confirmada"
                            ? "bg-emerald-100 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20"
                            : "bg-rose-100 text-rose-700 border-rose-200 dark:bg-rose-500/10 dark:text-rose-400 dark:border-rose-500/20"
                      )}>
                        {res.status === "Pendiente" ? <Clock className="h-3.5 w-3.5 mr-1 inline" /> :
                          res.status === "Confirmada" ? <CheckCircle2 className="h-3.5 w-3.5 mr-1 inline" /> :
                            <XCircle className="h-3.5 w-3.5 mr-1 inline" />}
                        {res.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="px-6 py-5 text-right">
                      <ReservationActions reservationId={res.id} currentStatus={res.status} />
                    </TableCell>
                  </TableRow>
                ))}

                {/* Empty State */}
                {reservations.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={7} className="py-20 text-center hover:bg-transparent">
                      <div className="max-w-sm mx-auto">
                        <div className="h-20 w-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6 border border-slate-200 dark:bg-slate-900/60 dark:border-slate-800">
                          <CalendarDays className="h-10 w-10 text-slate-400 dark:text-slate-500" />
                        </div>
                        <h3 className="text-xl font-bold text-slate-800 mb-2 dark:text-slate-200">{t("emptyTitle")}</h3>
                        <p className="text-slate-500 mb-8 font-medium dark:text-slate-400">
                          {t("emptyDesc")}
                        </p>
                      </div>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
