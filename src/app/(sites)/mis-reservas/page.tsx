import { getMyReservations } from "../actions/getMyReservations";
import { 
  Card, 
  CardContent 
} from "@/components/ui/card";
import { 
  Calendar, 
  MapPin, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  AlertCircle,
  ArrowRight,
  ImageIcon
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default async function MyReservationsPage() {
  const reservations = (await getMyReservations()) ?? [];

  return (
    <div className="max-w-5xl mx-auto px-4 py-16 sm:px-6 lg:px-8 animate-in fade-in duration-700">
      <div className="mb-12">
        <h1 className="text-4xl font-black text-slate-900 tracking-tight">Mis Viajes</h1>
        <p className="text-slate-500 font-medium mt-2">Gestiona y revisa tus solicitudes de reservación en un solo lugar.</p>
      </div>

      <div className="space-y-6">
        {reservations.map((res) => (
          <Card key={res.id} className="border-none shadow-sm hover:shadow-xl transition-all duration-500 rounded-[2.5rem] overflow-hidden border border-slate-100 group">
            <CardContent className="p-0">
              <div className="flex flex-col md:flex-row">
                {/* Destination Image */}
                <div className="w-full md:w-64 h-48 md:h-auto relative overflow-hidden">
                  {res.destination.image ? (
                    <img 
                      src={res.destination.image} 
                      alt={res.destination.name} 
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  ) : (
                    <div className="h-full w-full bg-slate-100 flex items-center justify-center text-slate-300">
                      <ImageIcon className="h-10 w-10" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors"></div>
                </div>

                {/* Info Area */}
                <div className="flex-1 p-8">
                  <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                    <div>
                       <div className="flex items-center gap-2 mb-2">
                          <Badge className={cn(
                            "px-3 py-1 rounded-full font-black text-[10px] uppercase border-none",
                            res.status === "Pendiente" ? "bg-amber-100 text-amber-700" : 
                            res.status === "Confirmado" ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-700"
                          )}>
                             {res.status === "Pendiente" && <Clock className="inline h-3 w-3 mr-1" />}
                             {res.status === "Confirmado" && <CheckCircle2 className="inline h-3 w-3 mr-1" />}
                             {res.status === "Cancelado" && <XCircle className="inline h-3 w-3 mr-1" />}
                             {res.status}
                          </Badge>
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">ID: #{res.id}</span>
                       </div>
                       <h3 className="text-2xl font-black text-slate-900 group-hover:text-blue-600 transition-colors">
                         {res.destination.name}
                       </h3>
                       <p className="text-slate-500 font-medium flex items-center gap-1.5 mt-1">
                         <MapPin className="h-3.5 w-3.5 text-blue-500" /> {res.destination.location}
                       </p>
                    </div>

                    <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 text-right min-w-[160px]">
                       <div className="flex items-center justify-end gap-2 text-slate-900 font-black text-sm">
                          <Calendar className="h-4 w-4 text-blue-600" />
                          {format(new Date(res.startDate), "dd MMM, yyyy", { locale: es })}
                       </div>
                       <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Fecha de Visita</p>
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t border-slate-50 flex flex-col sm:flex-row justify-between items-center gap-6">
                     <div className="flex gap-8">
                        <div>
                           <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Personas</p>
                           <p className="font-bold text-slate-900">{res.guests} Turistas</p>
                        </div>
                        <div>
                           <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Solicitado el</p>
                           <p className="font-bold text-slate-900">{format(new Date(res.createdAt), "dd/MM/yy")}</p>
                        </div>
                     </div>
                     
                     <Link 
                       href={`/destinos/${res.destinationId}`} 
                       className="flex items-center gap-2 text-sm font-black text-blue-600 hover:gap-3 transition-all"
                     >
                        Ver Detalles <ArrowRight className="h-4 w-4" />
                     </Link>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}

        {reservations.length === 0 && (
          <div className="py-24 text-center bg-slate-50 rounded-[3rem] border-2 border-dashed border-slate-200">
            <div className="h-20 w-20 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
               <AlertCircle className="h-10 w-10 text-slate-300" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Aún no tienes reservaciones</h3>
            <p className="text-slate-500 max-w-xs mx-auto font-medium">¡Explora Nicaragua y encuentra tu próxima aventura!</p>
            <Link href="/" className="inline-flex mt-8 bg-blue-600 text-white font-bold px-8 py-3 rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20 active:scale-95">
               Explorar Destinos
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
