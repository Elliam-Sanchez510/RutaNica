"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { saveActivity } from "../../actions/actividades/saveActivities";
import { updateActivity } from "../../actions/actividades/updateActivities";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

interface Category {
  id: number;
  name: string;
}

interface ActivityFormProps {
  categories: Category[];
  defaultCategoryId?: number;
  initialData?: {
    id: number;
    name: string;
    description?: string | null;
    categoryId: number;
  };
  onSuccess?: () => void;
}

export function ActivityForm({
  categories,
  defaultCategoryId,
  initialData,
  onSuccess,
}: ActivityFormProps) {
  const isEditing = !!initialData;

  const [, formAction, isPending] = useActionState(
    async (_prevState: unknown, formData: FormData) => {
      const name = formData.get("name") as string;
      const description = formData.get("description") as string | null;
      const categoryId = Number(formData.get("categoryId"));

      if (!name?.trim()) return;

      try {
        if (isEditing) {
          await updateActivity(initialData.id, name, categoryId, description || undefined);
          toast.success("Actividad actualizada correctamente");
        } else {
          await saveActivity(name, categoryId, description || undefined);
          toast.success("Actividad creada correctamente");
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
      {/* Categoría */}
      <div className="space-y-2">
        <Label htmlFor="categoryId" className="text-slate-700 dark:text-slate-300 font-bold">
          Categoría
        </Label>
        <select
          id="categoryId"
          name="categoryId"
          required
          defaultValue={initialData?.categoryId ?? defaultCategoryId ?? ""}
          className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/50 px-3 h-12 text-sm font-medium text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="" disabled>Selecciona una categoría...</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>

      {/* Nombre */}
      <div className="space-y-2">
        <Label htmlFor="name" className="text-slate-700 dark:text-slate-300 font-bold">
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
        <Label htmlFor="description" className="text-slate-700 dark:text-slate-300 font-bold">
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
          "Crear actividad"
        )}
      </Button>
    </form>
  );
}
