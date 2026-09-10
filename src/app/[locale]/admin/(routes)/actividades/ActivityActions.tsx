"use client";

import { useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { Trash2, Pencil, Loader2, Unlink } from "lucide-react";
import {
  deleteActivity,
  removeActivityFromCategory,
} from "../../actions/actividades/deleteActivities";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { ActivityForm } from "./ActivityForm";

interface ActivityActionsProps {
  activity: {
    id: number;
    name: string;
    description?: string | null;
  };
  /** ID de la categoría en la que se muestra esta actividad (para desvincular) */
  categoryId?: number;
  mode?: "catalog" | "category";
}

export function ActivityActions({
  activity,
  categoryId,
  mode = "category",
}: ActivityActionsProps) {
  const [isPending, startTransition] = useTransition();
  const [isEditOpen, setIsEditOpen] = useState(false);

  /** Desvincula la actividad de esta categoría (no la borra del catálogo) */
  const handleRemoveFromCategory = () => {
    if (categoryId === undefined) return;
    startTransition(async () => {
      try {
        await removeActivityFromCategory(activity.id, categoryId);
        toast.success(`"${activity.name}" desvinculada de la categoría`);
      } catch (error: unknown) {
        const msg = error instanceof Error ? error.message : "Error al desvincular";
        toast.error(msg);
      }
    });
  };

  if (mode === "category") {
    return (
      <div className="flex items-center justify-end gap-2">
        {categoryId ? (
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                disabled={isPending}
                className="h-9 w-9 rounded-full text-slate-400 hover:text-orange-600 hover:bg-orange-50 dark:hover:bg-orange-950/30 transition-all"
                title="Desvincular de esta categoría"
              >
                {isPending ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Unlink className="h-4 w-4" />
                )}
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent className="rounded-3xl border-none shadow-2xl bg-white dark:bg-slate-900">
              <AlertDialogHeader>
                <AlertDialogTitle className="text-2xl font-black text-slate-900 dark:text-white">
                  ¿Desvincular actividad?
                </AlertDialogTitle>
                <AlertDialogDescription className="font-medium text-slate-500 dark:text-slate-400">
                  <span className="font-bold text-slate-700 dark:text-slate-300">
                    &quot;{activity.name}&quot;
                  </span>{" "}
                  se quitará de esta categoría, pero seguirá disponible en el catálogo
                  global para asignarla a otras categorías.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter className="mt-4 gap-2">
                <AlertDialogCancel className="rounded-xl font-bold border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300">
                  Cancelar
                </AlertDialogCancel>
                <AlertDialogAction
                  onClick={handleRemoveFromCategory}
                  className="bg-orange-500 hover:bg-orange-600 text-white rounded-xl font-bold"
                >
                  Desvincular
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        ) : null}
      </div>
    );
  }

  return (
    <div className="flex items-center justify-end gap-2">
      <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
        <DialogTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className="h-9 w-9 rounded-full text-slate-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-950/30 transition-all"
            title="Editar actividad"
          >
            <Pencil className="h-4 w-4" />
          </Button>
        </DialogTrigger>
        <DialogContent className="rounded-3xl border-none shadow-2xl bg-white dark:bg-slate-900">
          <DialogHeader>
            <DialogTitle className="text-2xl font-black text-slate-900 dark:text-white">
              Editar actividad
            </DialogTitle>
            <DialogDescription className="font-medium text-slate-500 dark:text-slate-400">
              Modifica los datos globales de esta actividad.
            </DialogDescription>
          </DialogHeader>
          <ActivityForm
            initialData={{
              id: activity.id,
              name: activity.name,
              description: activity.description,
            }}
            onSuccess={() => setIsEditOpen(false)}
          />
        </DialogContent>
      </Dialog>

      <AlertDialog>
        <AlertDialogTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            disabled={isPending}
            className="h-9 w-9 rounded-full text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 transition-all"
            title="Eliminar del catálogo global"
          >
            {isPending ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Trash2 className="h-4 w-4" />
            )}
          </Button>
        </AlertDialogTrigger>
        <AlertDialogContent className="rounded-3xl border-none shadow-2xl bg-white dark:bg-slate-900">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-2xl font-black text-slate-900 dark:text-white">
              ¿Eliminar del catálogo?
            </AlertDialogTitle>
            <AlertDialogDescription className="font-medium text-slate-500 dark:text-slate-400">
              Esto eliminará permanentemente{" "}
              <span className="font-bold text-slate-700 dark:text-slate-300">
                &quot;{activity.name}&quot;
              </span>{" "}
              del catálogo global y la quitará de <strong>todas</strong> las
              categorías donde esté asignada. Esta acción no se puede deshacer.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="mt-4 gap-2">
            <AlertDialogCancel className="rounded-xl font-bold border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300">
              Cancelar
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={() =>
                startTransition(async () => {
                  try {
                    await deleteActivity(activity.id);
                    toast.success("Actividad eliminada del catálogo");
                  } catch (error: unknown) {
                    const msg =
                      error instanceof Error ? error.message : "Error al eliminar";
                    toast.error(msg);
                  }
                })
              }
              className="bg-red-600 hover:bg-red-700 text-white rounded-xl font-bold"
            >
              Eliminar permanentemente
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
