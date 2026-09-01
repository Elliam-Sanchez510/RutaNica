"use client";

import { useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { Trash2, Pencil, Loader2 } from "lucide-react";
import { deleteActivity } from "../../actions/actividades/deleteActivities";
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

interface Category {
  id: number;
  name: string;
}

interface ActivityActionsProps {
  activity: {
    id: number;
    name: string;
    description?: string | null;
    categoryId: number;
  };
  categories: Category[];
}

export function ActivityActions({ activity, categories }: ActivityActionsProps) {
  const [isPending, startTransition] = useTransition();
  const [isEditOpen, setIsEditOpen] = useState(false);

  const handleDelete = () => {
    startTransition(async () => {
      try {
        await deleteActivity(activity.id);
        toast.success("Actividad eliminada correctamente");
      } catch (error: unknown) {
        const msg = error instanceof Error ? error.message : "Error al eliminar";
        toast.error(msg);
      }
    });
  };

  return (
    <div className="flex items-center justify-end gap-2">
      {/* Editar */}
      <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
        <DialogTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className="h-9 w-9 rounded-full text-slate-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-950/30 transition-all"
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
              Modifica los datos de la actividad.
            </DialogDescription>
          </DialogHeader>
          <ActivityForm
            categories={categories}
            initialData={{
              id: activity.id,
              name: activity.name,
              description: activity.description,
              categoryId: activity.categoryId,
            }}
            onSuccess={() => setIsEditOpen(false)}
          />
        </DialogContent>
      </Dialog>

      {/* Eliminar */}
      <AlertDialog>
        <AlertDialogTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            disabled={isPending}
            className="h-9 w-9 rounded-full text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 transition-all"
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
              ¿Eliminar actividad?
            </AlertDialogTitle>
            <AlertDialogDescription className="font-medium text-slate-500 dark:text-slate-400">
              Esto eliminará permanentemente{" "}
              <span className="font-bold text-slate-700 dark:text-slate-300">
                &quot;{activity.name}&quot;
              </span>
              . Esta acción no se puede deshacer.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="mt-4 gap-2">
            <AlertDialogCancel className="rounded-xl font-bold border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300">
              Cancelar
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-red-600 hover:bg-red-700 text-white rounded-xl font-bold"
            >
              Eliminar
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
