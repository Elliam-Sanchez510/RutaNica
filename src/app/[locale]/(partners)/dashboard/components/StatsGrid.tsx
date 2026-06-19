import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, CalendarCheck, AlertCircle, ArrowUpRight } from "lucide-react";

export default function StatsGrid({ t, stats }: any) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <Card className="border-none shadow-sm bg-white rounded-3xl overflow-hidden group">
        <div className="h-1.5 bg-blue-600 w-full" />
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{t("myDestinations")}</span>
            <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
              <MapPin className="h-5 w-5" />
            </div>
          </div>
          <CardTitle className="text-3xl font-black mt-2">{stats.destinationsCount}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-xs text-slate-500 font-medium flex items-center gap-1">
            <ArrowUpRight className="h-3 w-3 text-emerald-500" /> {t("publishedPlaces")}
          </p>
        </CardContent>
      </Card>

      <Card className="border-none shadow-sm bg-white rounded-3xl overflow-hidden group">
        <div className="h-1.5 bg-amber-500 w-full" />
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{t("pending")}</span>
            <div className="p-2 bg-amber-50 text-amber-600 rounded-lg">
              <AlertCircle className="h-5 w-5" />
            </div>
          </div>
          <CardTitle className="text-3xl font-black mt-2">{stats.pendingReservations}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-xs text-slate-500 font-medium">{t("waitingConfirmation")}</p>
        </CardContent>
      </Card>

      <Card className="border-none shadow-sm bg-white rounded-3xl overflow-hidden group">
        <div className="h-1.5 bg-emerald-500 w-full" />
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{t("totalReservations")}</span>
            <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
              <CalendarCheck className="h-5 w-5" />
            </div>
          </div>
          <CardTitle className="text-3xl font-black mt-2">{stats.reservationsCount}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-xs text-slate-500 font-medium">{t("accumulatedHistory")}</p>
        </CardContent>
      </Card>
    </div>
  );
}
