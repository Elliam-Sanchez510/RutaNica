import { getAdminStats } from "../actions/dashboard/getAdminStats";
import { 
  Users, 
  MapPin, 
  CalendarCheck, 
  Layers,
  ArrowUpRight,
  Clock,
  CheckCircle2,
  AlertCircle
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { getTranslations } from "next-intl/server";

export default async function AdminDashboardPage() {
  const t = await getTranslations("Admin.home");
  const stats = await getAdminStats();

  return (
    <div className="space-y-10 animate-in fade-in duration-700">
      {/* Welcome Section */}
      <div>
        <h1 className="text-4xl font-black text-zinc-900 dark:text-white tracking-tight">{t("title")}</h1>
        <p className="text-zinc-500 dark:text-zinc-400 font-medium">{t("subtitle")}</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title={t("users")} 
          value={stats.userCount} 
          icon={<Users className="h-6 w-6" />} 
          color="blue"
          description={t("usersDesc")}
        />
        <StatCard 
          title={t("destinations")} 
          value={stats.destinationCount} 
          icon={<MapPin className="h-6 w-6" />} 
          color="emerald"
          description={t("destinationsDesc")}
        />
        <StatCard 
          title={t("reservations")} 
          value={stats.reservationCount} 
          icon={<CalendarCheck className="h-6 w-6" />} 
          color="orange"
          description={t("reservationsDesc")}
        />
        <StatCard 
          title={t("categories")} 
          value={stats.categoryCount} 
          icon={<Layers className="h-6 w-6" />} 
          color="purple"
          description={t("categoriesDesc")}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Activity */}
        <Card className="lg:col-span-2 border-none shadow-2xl bg-white dark:bg-zinc-900 rounded-[2.5rem] overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between p-8 border-b border-zinc-50 dark:border-zinc-800/50">
            <div>
              <CardTitle className="text-2xl font-bold">{t("recentActivity")}</CardTitle>
              <CardDescription>{t("recentActivityDesc")}</CardDescription>
            </div>
            <Badge variant="outline" className="rounded-full px-4 py-1 font-bold text-zinc-400 border-zinc-200">
              {t("global")}
            </Badge>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-zinc-50 dark:divide-zinc-800/50">
              {stats.recentReservations.map((res) => (
                <div key={res.id} className="flex items-center justify-between p-6 hover:bg-zinc-50/50 dark:hover:bg-zinc-800/20 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className={cn(
                      "h-12 w-12 rounded-2xl flex items-center justify-center",
                      res.status === "Pendiente" ? "bg-amber-100 text-amber-600" : 
                      res.status === "Confirmado" ? "bg-emerald-100 text-emerald-600" : "bg-red-100 text-red-600"
                    )}>
                      {res.status === "Pendiente" ? <Clock className="h-6 w-6" /> : <CheckCircle2 className="h-6 w-6" />}
                    </div>
                    <div>
                      <p className="font-bold text-zinc-900 dark:text-white leading-tight">{res.userName}</p>
                      <p className="text-xs text-zinc-500 font-medium">{t("atDestination", { name: res.destination.name })}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-zinc-900 dark:text-zinc-100 italic">
                      {format(new Date(res.createdAt), "dd MMM, HH:mm", { locale: es })}
                    </p>
                    <Badge className={cn(
                      "mt-1 font-black text-[10px] uppercase border-none",
                      res.status === "Pendiente" ? "bg-amber-100 text-amber-700" : 
                      res.status === "Confirmado" ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-700"
                    )}>
                      {res.status}
                    </Badge>
                  </div>
                </div>
              ))}
              {stats.recentReservations.length === 0 && (
                <div className="p-20 text-center text-zinc-400 italic">
                  {t("noActivity")}
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Quick Info / Platform Health */}
        <div className="space-y-6">
          <Card className="border-none shadow-xl bg-zinc-900 text-white rounded-[2.5rem] overflow-hidden relative">
            <div className="absolute top-0 right-0 p-6 opacity-10">
              <ShieldCheckIcon className="h-24 w-24" />
            </div>
            <CardHeader className="p-8">
              <CardTitle className="text-xl font-bold">{t("systemStatus")}</CardTitle>
            </CardHeader>
            <CardContent className="p-8 pt-0 space-y-6">
              <div className="flex items-center justify-between">
                <span className="text-zinc-400 font-medium">{t("database")}</span>
                <Badge className="bg-emerald-500 text-white border-none font-bold">{t("connected")}</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-zinc-400 font-medium">{t("edgeServer")}</span>
                <Badge className="bg-emerald-500 text-white border-none font-bold">{t("online")}</Badge>
              </div>
              <div className="pt-4 border-t border-zinc-800">
                <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-[0.2em]">{t("lastSync")}</p>
                <p className="text-sm font-bold mt-1">{t("lastSyncValue")}</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-xl bg-white dark:bg-zinc-900 rounded-[2.5rem] overflow-hidden border border-zinc-100 dark:border-zinc-800/50">
            <CardHeader className="p-8 pb-4">
              <CardTitle className="text-lg font-bold flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-amber-500" /> {t("systemNotes")}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8 pt-0">
              <p className="text-sm text-zinc-500 font-medium leading-relaxed">
                {t("systemNotesDesc")}
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon, color, description }: any) {
  const colorMap: any = {
    blue: "bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400",
    emerald: "bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400",
    orange: "bg-orange-50 text-orange-600 dark:bg-orange-900/20 dark:text-orange-400",
    purple: "bg-purple-50 text-purple-600 dark:bg-purple-900/20 dark:text-purple-400",
  };

  return (
    <Card className="border-none shadow-xl bg-white dark:bg-zinc-900 rounded-[2rem] overflow-hidden group hover:scale-[1.02] transition-all">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className={cn("p-3 rounded-2xl transition-colors", colorMap[color])}>
            {icon}
          </div>
          <ArrowUpRight className="h-5 w-5 text-zinc-300 group-hover:text-zinc-500 transition-colors" />
        </div>
        <div>
          <h3 className="text-sm font-bold text-zinc-400 uppercase tracking-widest">{title}</h3>
          <p className="text-3xl font-black text-zinc-900 dark:text-white mt-1">{value}</p>
          <p className="text-xs text-zinc-500 mt-2 font-medium">{description}</p>
        </div>
      </CardContent>
    </Card>
  );
}

function ShieldCheckIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}
