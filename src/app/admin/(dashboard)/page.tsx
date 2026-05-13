import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { 
  TrendingUp, 
  Users, 
  MapPin, 
  Star, 
  Plus, 
  ArrowUpRight, 
  ArrowDownRight,
  Activity,
  Calendar,
  MoreVertical
} from "lucide-react";
import { getAdminSession } from "@/lib/session";
import { redirect } from "next/navigation";

export default async function AdminDashboardPage() {
  const user = await getAdminSession();
  
  if (!user) {
    redirect("/admin/login");
  }

  return (
    <div className="space-y-10 animate-in fade-in duration-700">
      {/* Welcome Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black tracking-tight text-zinc-900 dark:text-white">
            Ruta<span className="text-emerald-600">Nica</span> Admin
          </h1>
          <p className="mt-2 text-zinc-500 dark:text-zinc-400 font-medium">
            Bienvenido, {user.name}. Aquí tienes el resumen de la plataforma.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button className="bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg shadow-emerald-600/20 rounded-xl font-bold gap-2">
            <Plus className="h-4 w-4" />
            Nuevo Destino
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard 
          title="Total Reservas" 
          value="156" 
          change="+18%" 
          trend="up" 
          icon={<Calendar className="h-5 w-5 text-emerald-500" />}
          description="Reservas confirmadas este mes"
        />
        <StatsCard 
          title="Destinos" 
          value="24" 
          change="+3" 
          trend="up" 
          icon={<MapPin className="h-5 w-5 text-blue-500" />}
          description="Destinos turísticos activos"
        />
        <StatsCard 
          title="Usuarios" 
          value="842" 
          change="+42" 
          trend="up" 
          icon={<Users className="h-5 w-5 text-purple-500" />}
          description="Nuevos registros esta semana"
        />
        <StatsCard 
          title="Ingresos" 
          value="$12.4k" 
          change="+5.2%" 
          trend="up" 
          icon={<TrendingUp className="h-5 w-5 text-orange-500" />}
          description="Crecimiento proyectado"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-white flex items-center gap-2">
              <Activity className="h-6 w-6 text-emerald-500" />
              Últimas Reservaciones
            </h2>
            <Button variant="ghost" className="text-emerald-600 font-bold hover:bg-emerald-50 dark:hover:bg-emerald-950/20">
              Ver Todas
            </Button>
          </div>
          
          <Card className="border-zinc-100 dark:border-zinc-800/50 bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm overflow-hidden rounded-2xl shadow-sm">
            <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
              <ActivityItem 
                location="San Juan del Sur"
                user="Juan Perez"
                status="Confirmada"
                time="Hace 2 min"
              />
              <ActivityItem 
                location="Isla de Ometepe"
                user="Maria Lopez"
                status="Pendiente"
                time="Hace 15 min"
              />
              <ActivityItem 
                location="Volcán Masaya"
                user="Carlos Ruiz"
                status="Confirmada"
                time="Hace 1 hora"
              />
              <ActivityItem 
                location="Granada"
                user="Ana Garcia"
                status="Cancelada"
                time="Hace 3 horas"
              />
            </div>
          </Card>
        </div>

        <div className="space-y-8">
          <Card className="bg-gradient-to-br from-zinc-900 to-zinc-800 text-white border-none rounded-2xl overflow-hidden relative shadow-2xl">
            <div className="absolute top-0 right-0 p-6 opacity-10">
              <ShieldCheck className="h-24 w-24" />
            </div>
            <CardHeader>
              <CardTitle className="text-xl font-bold">Estado Global</CardTitle>
              <CardDescription className="text-zinc-400">Sistema operando con normalidad</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-zinc-400">Servidores</span>
                <span className="text-emerald-400 font-bold">Activo</span>
              </div>
              <div className="w-full bg-zinc-700 h-1.5 rounded-full overflow-hidden">
                <div className="bg-emerald-500 h-full w-[100%]"></div>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-zinc-400">Uso de API</span>
                <span className="text-zinc-100 font-bold">15% Capacidad</span>
              </div>
              <div className="w-full bg-zinc-700 h-1.5 rounded-full overflow-hidden">
                <div className="bg-blue-500 h-full w-[15%]"></div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function StatsCard({ title, value, change, trend, icon, description }: any) {
  return (
    <Card className="border-zinc-100 dark:border-zinc-800/50 bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm rounded-2xl hover:shadow-md transition-all duration-300 group">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-xs font-black text-zinc-400 uppercase tracking-[0.15em]">{title}</CardTitle>
        <div className="p-2.5 bg-zinc-50 dark:bg-zinc-800 rounded-xl group-hover:scale-110 transition-transform">
          {icon}
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-black text-zinc-900 dark:text-white leading-none">{value}</div>
        <div className="flex items-center gap-2 mt-3">
          <div className={`flex items-center gap-0.5 text-xs font-bold px-2 py-0.5 rounded-full ${
            trend === 'up' ? 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/30' : 'text-red-600 bg-red-50 dark:bg-red-950/30'
          }`}>
            {trend === 'up' ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
            {change}
          </div>
          <span className="text-[10px] font-medium text-zinc-400">{description}</span>
        </div>
      </CardContent>
    </Card>
  );
}

function ActivityItem({ location, user, status, time }: any) {
  const statusStyles: any = {
    Confirmada: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/30 dark:text-emerald-400 dark:border-emerald-800/50",
    Pendiente: "bg-yellow-50 text-yellow-700 border-yellow-200 dark:bg-yellow-950/30 dark:text-yellow-400 dark:border-yellow-800/50",
    Cancelada: "bg-red-50 text-red-700 border-red-200 dark:bg-red-950/30 dark:text-red-400 dark:border-red-800/50"
  };

  return (
    <div className="p-6 hover:bg-zinc-50/50 dark:hover:bg-zinc-800/30 transition-all group flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div className="flex gap-4">
        <div className="h-12 w-12 rounded-2xl bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
          <MapPin className="h-6 w-6 text-zinc-400" />
        </div>
        <div>
          <div className="flex items-center gap-2 mb-1">
            <p className="text-base font-bold text-zinc-900 dark:text-white leading-none">{location}</p>
            <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">• {time}</span>
          </div>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 font-medium">Cliente: {user}</p>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <Badge variant="outline" className={`px-3 py-1 rounded-full font-bold text-[10px] ${statusStyles[status]}`}>
          {status}
        </Badge>
        <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full">
          <MoreVertical className="h-4 w-4 text-zinc-400" />
        </Button>
      </div>
    </div>
  );
}

function ShieldCheck(props: any) {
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
