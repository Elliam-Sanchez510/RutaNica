import { getPartnerStats, getReceivedReservations, getCategories } from "./actions/dashboardActions";
import { AddDestinationDialog } from "./mis-destinos/AddDestinationDialog";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import {
  MapPin,
  CalendarCheck,
  AlertCircle,
  ArrowUpRight,
  Users,
  CheckCircle2,
  Clock,
  PlusCircle
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default async function DashboardPage() {
  const stats = await getPartnerStats();
  const recentReservations = await getReceivedReservations();
  const categories = await getCategories();

  return (
    <div className="space-y-10 animate-in fade-in duration-700">
      {/* Header Section */}
      <div>
        <h1 className="text-3xl font-black text-slate-900 tracking-tight">Resumen de Negocio</h1>
        <p className="text-slate-500 font-medium">Monitorea el rendimiento de tus destinos y reservaciones.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-none shadow-sm bg-white rounded-3xl overflow-hidden group">
          <div className="h-1.5 bg-blue-600 w-full" />
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Mis Destinos</span>
              <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                <MapPin className="h-5 w-5" />
              </div>
            </div>
            <CardTitle className="text-3xl font-black mt-2">{stats.destinationsCount}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-slate-500 font-medium flex items-center gap-1">
              <ArrowUpRight className="h-3 w-3 text-emerald-500" /> Lugares publicados
            </p>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm bg-white rounded-3xl overflow-hidden group">
          <div className="h-1.5 bg-amber-500 w-full" />
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Pendientes</span>
              <div className="p-2 bg-amber-50 text-amber-600 rounded-lg">
                <AlertCircle className="h-5 w-5" />
              </div>
            </div>
            <CardTitle className="text-3xl font-black mt-2">{stats.pendingReservations}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-slate-500 font-medium">Esperando tu confirmación</p>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm bg-white rounded-3xl overflow-hidden group">
          <div className="h-1.5 bg-emerald-500 w-full" />
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Total Reservas</span>
              <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
                <CalendarCheck className="h-5 w-5" />
              </div>
            </div>
            <CardTitle className="text-3xl font-black mt-2">{stats.reservationsCount}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-slate-500 font-medium">Histórico acumulado</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Reservations */}
        <Card className="border-none shadow-sm bg-white rounded-3xl overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between pb-6">
            <div>
              <CardTitle className="text-xl font-bold">Reservaciones Recientes</CardTitle>
              <CardDescription>Últimas solicitudes recibidas.</CardDescription>
            </div>
            <Button variant="ghost" size="sm" asChild className="text-blue-600 font-bold hover:bg-blue-50">
              <Link href="/dashboard/mis-reservas">Ver todas</Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentReservations.slice(0, 5).map((res) => (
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
                  <p className="text-slate-400 text-sm italic">No hay reservaciones recientes.</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions / Info */}
        <div className="space-y-6">
          <Card className="border-none shadow-sm bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl text-white overflow-hidden relative">
            <div className="absolute -right-10 -bottom-10 opacity-20 rotate-12">
              <PlusCircle className="h-64 w-64" />
            </div>
            <CardHeader>
              <CardTitle className="text-2xl font-black">¿Nuevo Destino?</CardTitle>
              <CardDescription className="text-blue-100 font-medium">Empieza a recibir turistas hoy mismo publicando tu lugar favorito.</CardDescription>
            </CardHeader>
            <CardContent>
              <AddDestinationDialog
                categories={categories}
                customTrigger={
                  <Button className="bg-white text-blue-600 hover:bg-blue-50 rounded-xl font-black px-8">
                    Publicar ahora
                  </Button>
                }
              />
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm bg-white rounded-3xl overflow-hidden border border-slate-100">
            <CardHeader>
              <CardTitle className="text-lg font-bold flex items-center gap-2">
                <Users className="h-5 w-5 text-blue-500" /> Consejos para Socios
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-4 p-3 rounded-xl hover:bg-slate-50 transition-colors">
                <div className="h-8 w-8 bg-amber-50 rounded-lg flex items-center justify-center text-amber-600 flex-shrink-0">1</div>
                <p className="text-sm text-slate-600 leading-snug">Mantén tus fotos actualizadas para atraer más visitantes.</p>
              </div>
              <div className="flex gap-4 p-3 rounded-xl hover:bg-slate-50 transition-colors">
                <div className="h-8 w-8 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600 flex-shrink-0">2</div>
                <p className="text-sm text-slate-600 leading-snug">Responde a las reservaciones en menos de 24 horas.</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
