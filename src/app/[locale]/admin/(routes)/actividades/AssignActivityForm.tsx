"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/button";
import { assignActivityToCategory } from "../../actions/actividades/saveActivities";
import { toast } from "sonner";
import { Loader2, Link } from "lucide-react";
import { Label } from "@/components/ui/label";

interface Activity {
  id: number;
  name: string;
  description: string | null;
}

interface AssignActivityFormProps {
  /** Actividades del catálogo global disponibles para asignar */
  allActivities: Activity[];
  /** ID de la categoría a la que se asignará la actividad */
  categoryId: number;
  /** IDs de actividades ya asignadas a esta categoría (para excluirlas del selector) */
  assignedActivityIds: number[];
  onSuccess?: () => void;
}

export function AssignActivityForm({
  allActivities,
  categoryId,
  assignedActivityIds,
  onSuccess,
}: AssignActivityFormProps) {
  const available = allActivities.filter(
    (a) => !assignedActivityIds.includes(a.id)
  );

  const [, formAction, isPending] = useActionState(
    async (_prevState: unknown, formData: FormData) => {
      const activityId = Number(formData.get("activityId"));

      if (!activityId) {
        toast.error("Selecciona una actividad");
        return;
      }

      try {
        await assignActivityToCategory(activityId, categoryId);
        toast.success("Actividad asignada correctamente");
        onSuccess?.();
      } catch (error: unknown) {
        const msg = error instanceof Error ? error.message : "Error al asignar";
        toast.error(msg);
      }
    },
    null
  );

  if (allActivities.length === 0) {
    return (
      <div className="py-8 text-center space-y-2">
        <p className="text-slate-500 dark:text-slate-400 font-medium text-sm">
          No hay actividades registradas en el catálogo.
        </p>
        <p className="text-slate-400 dark:text-slate-500 text-xs">
          Crea una nueva actividad antes de asignarla a esta categoría.
        </p>
      </div>
    );
  }

  if (available.length === 0) {
    return (
      <div className="py-8 text-center space-y-2">
        <p className="text-slate-500 dark:text-slate-400 font-medium text-sm">
          Todas las actividades del catálogo ya están asignadas a esta categoría.
        </p>
        <p className="text-slate-400 dark:text-slate-500 text-xs">
          Crea una nueva actividad en el catálogo global primero.
        </p>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-5 pt-4">
      <div className="space-y-2">
        <Label
          htmlFor="activityId"
          className="text-slate-700 dark:text-slate-300 font-bold"
        >
          Selecciona una actividad
        </Label>
        <select
          id="activityId"
          name="activityId"
          required
          defaultValue=""
          className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/50 px-3 h-12 text-sm font-medium text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500"
        >
          <option value="" disabled>
            Elige una actividad del catálogo...
          </option>
          {available.map((act) => (
            <option key={act.id} value={act.id}>
              {act.name}
            </option>
          ))}
        </select>
        <p className="text-xs text-slate-400 font-medium">
          {available.length} actividad{available.length !== 1 ? "es" : ""}{" "}
          disponible{available.length !== 1 ? "s" : ""} en el catálogo
        </p>
      </div>

      <Button
        type="submit"
        disabled={isPending}
        className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-black rounded-xl h-12 shadow-lg shadow-orange-500/20"
      >
        {isPending ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Asignando...
          </>
        ) : (
          <>
            <Link className="mr-2 h-4 w-4" />
            Asignar a categoría
          </>
        )}
      </Button>
    </form>
  );
}
