import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

export default function RecentReservationsCard({ t, recentReservations }: any) {
  return (
    <Card className="border-none shadow-sm bg-white rounded-3xl overflow-hidden">
      <CardHeader className="flex flex-row items-center justify-between pb-6">
        <div>
          <CardTitle className="text-xl font-bold">{t("recentReservations")}</CardTitle>
          <CardDescription>{t("recentReservationsDesc")}</CardDescription>
        </div>
        <div />
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {recentReservations.slice(0, 5).map((res: any) => (
            <div key={res.id} className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 hover:bg-slate-100 transition-colors">
              <div className="flex items-center gap-4">
                <div className={cn(
                  "h-10 w-10 rounded-full flex items-center justify-center",
                  res.status === "Pendiente" ? "bg-amber-100 text-amber-600" : "bg-emerald-100 text-emerald-600"
                )}>
                  {res.status === "Pendiente" ? <Clock className="h-5 w-5" /> : <CheckCircle2 className="h-5 w-5" />}
                </div>
                <div>
                  <p className="font-bold text-slate-900 text-sm">{res.userName}</p>
                  <p className="text-xs text-slate-500">{res.destination.name}</p>
                </div>
              </div>
              <Badge variant="secondary" className={cn(
                "font-bold text-[10px] uppercase border-none",
                res.status === "Pendiente" ? "bg-amber-100 text-amber-700" : "bg-emerald-100 text-emerald-700"
              )}>
                {res.status}
              </Badge>
            </div>
          ))}
          {recentReservations.length === 0 && (
            <div className="py-8 text-center">
              <p className="text-slate-400 text-sm italic">{t("noRecentReservations")}</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
