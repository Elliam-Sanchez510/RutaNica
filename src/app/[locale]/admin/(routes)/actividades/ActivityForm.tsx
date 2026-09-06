"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { saveActivity } from "../../actions/actividades/saveActivities";
import { updateActivity } from "../../actions/actividades/updateActivities";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

interface ActivityFormProps {
  initialData?: {
    id: number;
    name: string;
    description?: string | null;
  };
  onSuccess?: () => void;
}

export function ActivityForm({ initialData, onSuccess }: ActivityFormProps) {
  const isEditing = !!initialData;

  const [, formAction, isPending] = useActionState(
    async (_prevState: unknown, formData: FormData) => {
      const name = formData.get("name") as string;
      const description = formData.get("description") as string | null;

      if (!name?.trim()) return;

      try {
        if (isEditing) {
          await updateActivity(
            initialData.id,
            name,
            description || undefined
          );
          toast.success("Actividad actualizada correctamente");
        } else {
          await saveActivity(name, description || undefined);
          toast.success("Actividad creada en el catálogo");
        }
        onSuccess?.();
      } catch (error: unknown) {
        const msg = error instanceof Error ? error.message : "Error al procesar";
        toast.error(msg);
      }
    },
    null
  );

  return (
    <form action={formAction} className="space-y-5 pt-4">
      {/* Nombre */}
      <div className="space-y-2">
        <Label
          htmlFor="name"
          className="text-slate-700 dark:text-slate-300 font-bold"
        >
          Nombre de la actividad
        </Label>
        <Input
          id="name"
          name="name"
          placeholder="Ej: Buceo, Surf, Senderismo..."
          required
          defaultValue={initialData?.name || ""}
          className="rounded-xl border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50 h-12 focus:ring-blue-500 font-medium"
        />
      </div>

      {/* Descripción */}
      <div className="space-y-2">
        <Label
          htmlFor="description"
          className="text-slate-700 dark:text-slate-300 font-bold"
        >
          Descripción{" "}
          <span className="text-slate-400 font-normal text-xs">(opcional)</span>
        </Label>
        <textarea
          id="description"
          name="description"
          defaultValue={initialData?.description || ""}
          placeholder="Descripción breve de la actividad..."
          className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/50 p-3 min-h-[88px] text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <Button
        type="submit"
        disabled={isPending}
        className="w-full bg-gradient-to-r from-blue-600 to-emerald-600 hover:from-blue-700 hover:to-emerald-700 text-white font-black rounded-xl h-12 shadow-lg shadow-blue-600/20"
      >
        {isPending ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Procesando...
          </>
        ) : isEditing ? (
          "Actualizar actividad"
        ) : (
          "Crear en catálogo"
        )}
      </Button>
    </form>
  );
}
