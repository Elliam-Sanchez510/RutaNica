"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  Calendar, 
  Users, 
  Phone, 
  Loader2, 
  CheckCircle2 
} from "lucide-react";
import { createReservation } from "../../actions/reservasiones/saveReservation";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export function BookingForm({ destinationId }: { destinationId: number }) {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const startDate = formData.get("startDate") as string;
    const guests = parseInt(formData.get("guests") as string);
    const phone = formData.get("phone") as string;

    try {
      await createReservation({
        destinationId,
        startDate: new Date(startDate),
        guests,
        phone
      });
      setSuccess(true);
      toast.success("¡Solicitud enviada! El dueño te contactará pronto.");
    } catch (error: any) {
      toast.error(error.message || "Error al enviar la reserva");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="bg-emerald-50 border-2 border-emerald-100 rounded-3xl p-8 text-center animate-in zoom-in duration-500">
        <div className="h-16 w-16 bg-emerald-500 rounded-full flex items-center justify-center text-white mx-auto mb-4 shadow-lg shadow-emerald-500/20">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <h3 className="text-xl font-bold text-emerald-900 mb-2">¡Reserva Solicitada!</h3>
        <p className="text-emerald-700 text-sm font-medium leading-relaxed">
          Tu solicitud ha sido enviada al dueño del destino. Puedes ver el estado en tu perfil.
        </p>
        <Button 
          variant="outline" 
          onClick={() => router.push("/")}
          className="mt-6 border-emerald-200 text-emerald-700 hover:bg-emerald-100 rounded-xl"
        >
          Volver al Inicio
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="startDate" className="text-sm font-bold text-slate-700 flex items-center gap-2">
            <Calendar className="h-4 w-4 text-blue-600" /> Fecha de Visita
          </Label>
          <Input 
            id="startDate" 
            name="startDate" 
            type="date" 
            required 
            min={new Date().toISOString().split("T")[0]}
            className="rounded-xl border-slate-200 h-12 focus:ring-blue-500 font-medium"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="guests" className="text-sm font-bold text-slate-700 flex items-center gap-2">
            <Users className="h-4 w-4 text-blue-600" /> Número de Personas
          </Label>
          <Input 
            id="guests" 
            name="guests" 
            type="number" 
            min="1" 
            defaultValue="1" 
            required 
            className="rounded-xl border-slate-200 h-12 focus:ring-blue-500 font-medium"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="phone" className="text-sm font-bold text-slate-700 flex items-center gap-2">
            <Phone className="h-4 w-4 text-blue-600" /> Teléfono de Contacto
          </Label>
          <Input 
            id="phone" 
            name="phone" 
            type="tel" 
            placeholder="Ej: +505 8888 8888" 
            required 
            className="rounded-xl border-slate-200 h-12 focus:ring-blue-500 font-medium"
          />
        </div>
      </div>

      <Button 
        type="submit" 
        disabled={loading}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black rounded-2xl h-14 text-lg shadow-xl shadow-blue-600/20 transition-all active:scale-95"
      >
        {loading ? (
          <>
            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
            Enviando Solicitud...
          </>
        ) : (
          "Reservar Ahora"
        )}
      </Button>
      
      <p className="text-[10px] text-center text-slate-400 font-bold uppercase tracking-widest">
        No se te cobrará nada en este momento
      </p>
    </form>
  );
}
