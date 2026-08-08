import { getReservations } from "../../actions/reservaciones/getReservations";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { 
  Calendar, 
  User, 
  MapPin, 
  Phone
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { getTranslations } from "next-intl/server";

export default async function AdminReservacionesPage() {
  const t = await getTranslations("Admin.reservations");
  const reservations = await getReservations();

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">{t("title")}</h1>
        <p className="text-slate-500 dark:text-slate-400 font-medium">{t("subtitle")}</p>
      </div>

      <Card className="border-none shadow-xl bg-white dark:bg-slate-900 rounded-[2.5rem] overflow-hidden">
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-slate-50/50 dark:bg-slate-800/30">
              <TableRow className="hover:bg-transparent border-slate-100 dark:border-slate-800">
                <TableHead className="px-6 py-5 font-bold text-slate-400">{t("headerTourist")}</TableHead>
                <TableHead className="px-6 py-5 font-bold text-slate-400">{t("headerDestination")}</TableHead>
                <TableHead className="px-6 py-5 font-bold text-slate-400">{t("headerDate")}</TableHead>
                <TableHead className="px-6 py-5 font-bold text-slate-400 text-right">{t("headerStatus")}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {reservations.map((res) => (
                <TableRow key={res.id} className="border-slate-50 dark:border-slate-800/50 hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                  <TableCell className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                        <User className="h-3.5 w-3.5 text-slate-400" /> {res.userName}
                      </span>
                      <span className="text-[10px] text-slate-500 dark:text-slate-400 font-medium flex items-center gap-1.5">
                        <Phone className="h-3 w-3" /> {res.phone}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="font-bold text-sm flex items-center gap-1.5 text-slate-800 dark:text-slate-200">
                        <MapPin className="h-3.5 w-3.5 text-blue-600" /> {res.destination.name}
                      </span>
                      <span className="text-[10px] text-slate-500 dark:text-slate-400 font-medium italic">{t("partner", { name: res.destination.owner?.name || "Sin propietario" })}</span>
                    </div>
                  </TableCell>
                  <TableCell className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="text-sm font-bold flex items-center gap-1.5 text-slate-800 dark:text-slate-200">
                        <Calendar className="h-3.5 w-3.5 text-amber-500" /> 
                        {format(new Date(res.startDate), "dd/MM/yyyy")}
                      </span>
                      <span className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider">{t("guests", { count: res.guests })}</span>
                    </div>
                  </TableCell>
                  <TableCell className="px-6 py-4 text-right">
                    <Badge className={cn(
                      "font-black text-[10px] uppercase border-none px-3 py-1",
                      res.status === "Pendiente" ? "bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300" : 
                      res.status === "Confirmado" ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300" : "bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300"
                    )}>
                      {res.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
              {reservations.length === 0 && (
                <TableRow>
                  <TableCell colSpan={4} className="py-20 text-center text-slate-400 italic">
                    {t("empty")}
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
