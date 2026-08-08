import { getAdminStats } from "../actions/dashboard/getAdminStats";
import Link from "next/link";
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
        <h1 className="text-4xl font-black text-slate-900 dark:text-white tracking-tight">{t("title")}</h1>
        <p className="text-slate-500 dark:text-slate-400 font-medium">{t("subtitle")}</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title={t("users")} 
          value={stats.userCount} 
          icon={<Users className="h-6 w-6" />} 
          color="blue"
          description={t("usersDesc")}
          href="/admin/usuarios"
        />
        <StatCard 
          title={t("destinations")} 
          value={stats.destinationCount} 
          icon={<MapPin className="h-6 w-6" />} 
          color="emerald"
          description={t("destinationsDesc")}
          href="/admin/destinos"
        />
        <StatCard 
          title={t("reservations")} 
          value={stats.reservationCount} 
          icon={<CalendarCheck className="h-6 w-6" />} 
          color="orange"
          description={t("reservationsDesc")}
          href="/admin/reservaciones"
        />
        <StatCard 
          title={t("categories")} 
          value={stats.categoryCount} 
          icon={<Layers className="h-6 w-6" />} 
          color="purple"
          description={t("categoriesDesc")}
          href="/admin/categorias"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Activity */}
        <Card className="lg:col-span-2 border-none shadow-2xl bg-white dark:bg-slate-900 rounded-[2.5rem] overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between p-8 border-b border-slate-100 dark:border-slate-800/50">
            <div>
              <CardTitle className="text-2xl font-bold text-slate-900 dark:text-white">{t("recentActivity")}</CardTitle>
              <CardDescription className="text-slate-500 dark:text-slate-400">{t("recentActivityDesc")}</CardDescription>
            </div>
            <Link href="/admin/reservaciones">
              <Badge variant="outline" className="rounded-full px-4 py-1.5 font-bold text-slate-400 border-slate-200 dark:border-slate-800 hover:text-blue-600 hover:border-blue-500 transition-all cursor-pointer">
                {t("global")} →
              </Badge>
            </Link>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-slate-100 dark:divide-slate-800/50">
              {stats.recentReservations.map((res) => (
                <Link key={res.id} href="/admin/reservaciones" className="flex items-center justify-between p-6 hover:bg-slate-50/50 dark:hover:bg-slate-800/20 transition-colors group">
                  <div className="flex items-center gap-4">
                    <div className={cn(
                      "h-12 w-12 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-105",
                      res.status === "Pendiente" ? "bg-amber-100 text-amber-600 dark:bg-amber-950/40 dark:text-amber-400" : 
                      res.status === "Confirmado" ? "bg-emerald-100 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400" : "bg-rose-100 text-rose-600 dark:bg-rose-950/40 dark:text-rose-400"
                    )}>
                      {res.status === "Pendiente" ? <Clock className="h-6 w-6" /> : <CheckCircle2 className="h-6 w-6" />}
                    </div>
                    <div>
                      <p className="font-bold text-slate-900 dark:text-white leading-tight group-hover:text-blue-600 transition-colors">{res.userName}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">{t("atDestination", { name: res.destination.name })}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-slate-900 dark:text-slate-100 italic">
                      {format(new Date(res.createdAt), "dd MMM, HH:mm", { locale: es })}
                    </p>
                    <Badge className={cn(
                      "mt-1 font-black text-[10px] uppercase border-none",
                      res.status === "Pendiente" ? "bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300" : 
                      res.status === "Confirmado" ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300" : "bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300"
                    )}>
                      {res.status}
                    </Badge>
                  </div>
                </Link>
              ))}
              {stats.recentReservations.length === 0 && (
                <div className="p-20 text-center text-slate-400 italic">
                  {t("noActivity")}
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Quick Info / Platform Health */}
        <div className="space-y-6">
          <Card className="border-none shadow-xl bg-slate-900 text-white rounded-[2.5rem] overflow-hidden relative">
            <div className="absolute top-0 right-0 p-6 opacity-10">
              <ShieldCheckIcon className="h-24 w-24" />
            </div>
            <CardHeader className="p-8">
              <CardTitle className="text-xl font-bold">{t("systemStatus")}</CardTitle>
            </CardHeader>
            <CardContent className="p-8 pt-0 space-y-6">
              <div className="flex items-center justify-between">
                <span className="text-slate-400 font-medium">{t("database")}</span>
                <Badge className="bg-emerald-500 text-white border-none font-bold">{t("connected")}</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400 font-medium">{t("edgeServer")}</span>
                <Badge className="bg-emerald-500 text-white border-none font-bold">{t("online")}</Badge>
              </div>
              <div className="pt-4 border-t border-slate-800">
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em]">{t("lastSync")}</p>
                <p className="text-sm font-bold mt-1">{t("lastSyncValue")}</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-xl bg-white dark:bg-slate-900 rounded-[2.5rem] overflow-hidden border border-slate-100 dark:border-slate-800/50">
            <CardHeader className="p-8 pb-4">
              <CardTitle className="text-lg font-bold flex items-center gap-2 text-slate-900 dark:text-white">
                <AlertCircle className="h-5 w-5 text-amber-500" /> {t("systemNotes")}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8 pt-0">
              <p className="text-sm text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
                {t("systemNotesDesc")}
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon, color, description, href }: any) {
  const colorMap: any = {
    blue: "bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400 group-hover:bg-blue-600 group-hover:text-white",
    emerald: "bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400 group-hover:bg-emerald-600 group-hover:text-white",
    orange: "bg-amber-50 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400 group-hover:bg-amber-600 group-hover:text-white",
    purple: "bg-purple-50 text-purple-600 dark:bg-purple-900/20 dark:text-purple-400 group-hover:bg-purple-600 group-hover:text-white",
  };

  const cardContent = (
    <Card className="border-none shadow-xl bg-white dark:bg-slate-900 rounded-[2rem] overflow-hidden group hover:scale-[1.02] hover:shadow-2xl transition-all cursor-pointer">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className={cn("p-3 rounded-2xl transition-all duration-300", colorMap[color])}>
            {icon}
          </div>
          <ArrowUpRight className="h-5 w-5 text-slate-300 group-hover:text-blue-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
        </div>
        <div>
          <h3 className="text-sm font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest group-hover:text-slate-900 dark:group-hover:text-slate-200 transition-colors">{title}</h3>
          <p className="text-3xl font-black text-slate-900 dark:text-white mt-1">{value}</p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 font-medium">{description}</p>
        </div>
      </CardContent>
    </Card>
  );

  if (href) {
    return <Link href={href} className="block">{cardContent}</Link>;
  }

  return cardContent;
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
