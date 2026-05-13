import { getReceivedReservations } from "../actions/dashboardActions";
import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle, 
  CardDescription 
} from "@/components/ui/card";
import { 
  Calendar, 
  Users, 
  Phone, 
  Mail, 
  MapPin,
  Clock,
  CheckCircle2,
  XCircle,
  Search,
  Filter
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ReservationActions } from "./ReservationActions";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { es } from "date-fns/locale";

export default async function MisReservasPage() {
  const reservations = await getReceivedReservations();

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Header Section */}
      <div>
        <h1 className="text-3xl font-black text-slate-900 tracking-tight">Reservaciones Recibidas</h1>
        <p className="text-slate-500 font-medium">Gestiona las solicitudes de los turistas para tus destinos.</p>
      </div>

      {/* Filters Area */}
      <div className="flex flex-col md:flex-row gap-4 bg-white p-4 rounded-3xl shadow-sm border border-slate-100">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <Input 
            placeholder="Buscar por nombre de cliente o destino..." 
            className="pl-10 bg-slate-50 border-none rounded-2xl h-12 w-full"
          />
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="rounded-2xl border-slate-200 h-12 font-bold text-slate-600 px-6">
            <Filter className="mr-2 h-4 w-4" /> Todos
          </Button>
          <Button variant="outline" className="rounded-2xl border-slate-200 h-12 font-bold text-slate-600 px-6">
            Pendientes
          </Button>
        </div>
      </div>

      {/* Reservations List */}
      <div className="space-y-4">
        {reservations.map((res) => (
          <Card key={res.id} className="border-none shadow-sm bg-white rounded-[2rem] overflow-hidden border border-slate-100 hover:shadow-md transition-shadow">
            <CardContent className="p-0">
              <div className="flex flex-col lg:flex-row lg:items-center">
                {/* Status Indicator Bar */}
                <div className={cn(
                  "w-full lg:w-2 h-2 lg:h-auto self-stretch",
                  res.status === "Pendiente" ? "bg-amber-400" : 
                  res.status === "Confirmado" ? "bg-emerald-500" : "bg-red-500"
                )} />

                <div className="flex-1 p-8">
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                    {/* Tourist Info */}
                    <div className="flex items-start gap-4">
                      <div className="h-12 w-12 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-500 shrink-0">
                        <Users className="h-6 w-6" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="text-xl font-bold text-slate-900">{res.userName}</h3>
                          <Badge variant="secondary" className={cn(
                            "text-[10px] uppercase font-black px-2 py-0.5 rounded-md border-none",
                            res.status === "Pendiente" ? "bg-amber-100 text-amber-700" : 
                            res.status === "Confirmado" ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-700"
                          )}>
                            {res.status}
                          </Badge>
                        </div>
                        <div className="flex flex-wrap gap-4 text-sm text-slate-500 font-medium">
                          <span className="flex items-center gap-1.5">
                            <Mail className="h-3.5 w-3.5 text-blue-500" /> {res.userEmail}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <Phone className="h-3.5 w-3.5 text-emerald-500" /> {res.phone}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Booking Details */}
                    <div className="flex flex-col md:items-end gap-2 shrink-0">
                      <div className="flex items-center gap-2 text-slate-900 font-bold bg-slate-50 px-4 py-2 rounded-xl border border-slate-100">
                        <Calendar className="h-4 w-4 text-blue-600" />
                        <span>
                          {format(new Date(res.startDate), "dd MMM yyyy", { locale: es })}
                          {res.endDate && ` - ${format(new Date(res.endDate), "dd MMM yyyy", { locale: es })}`}
                        </span>
                      </div>
                      <div className="flex items-center gap-4 text-xs font-bold text-slate-400 uppercase tracking-wider">
                        <span className="flex items-center gap-1">
                          <Users className="h-3.5 w-3.5" /> {res.guests} Personas
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5" /> {format(new Date(res.createdAt), "HH:mm")}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t border-slate-50 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-slate-400">Destino:</span>
                      <div className="flex items-center gap-1.5 px-3 py-1 bg-blue-50 text-blue-700 rounded-lg text-sm font-bold">
                        <MapPin className="h-3.5 w-3.5" />
                        {res.destination.name}
                      </div>
                    </div>
                    
                    <ReservationActions id={res.id} currentStatus={res.status} />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}

        {reservations.length === 0 && (
          <div className="py-20 text-center bg-white rounded-[3rem] border-2 border-dashed border-slate-200">
            <div className="h-20 w-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <Calendar className="h-10 w-10 text-slate-300" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">No tienes reservaciones aún</h3>
            <p className="text-slate-500 max-w-sm mx-auto font-medium">
              Cuando los turistas reserven en tus destinos, aparecerán aquí para que las confirmes.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
