"use client";

import { useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import {
  Trash2,
  Pencil,
  Loader2
} from "lucide-react";
import { deleteCategory } from "../../actions/categorias/deleteCategory";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger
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
  AlertDialogTrigger
} from "@/components/ui/alert-dialog";
import { CategoryForm } from "./CategoryForm";
import { useTranslations } from "next-intl";

interface CategoryActionsProps {
  category: {
    id: number;
    name: string;
    description?: string | null;
    adminOnly: boolean;
  };
}

export function CategoryActions({ category }: CategoryActionsProps) {
  const t = useTranslations("Admin.categories");
  const [isPending, startTransition] = useTransition();
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);

  const handleDelete = () => {
    startTransition(async () => {
      try {
        await deleteCategory(category.id);
        toast.success(t("deleteSuccess"));
      } catch (error: any) {
        console.error(error);
        toast.error(error.message || t("deleteError"));
      }
    });
  };

  return (
    <div className="flex items-center justify-end gap-2">
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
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
            <DialogTitle className="text-2xl font-black text-slate-900 dark:text-white">{t("editDialogTitle")}</DialogTitle>
            <DialogDescription className="font-medium text-slate-500 dark:text-slate-400">
              {t("editDialogDesc")}
            </DialogDescription>
          </DialogHeader>
          <CategoryForm
            initialData={{
              id: category.id,
              name: category.name,
              description: category.description,
              adminOnly: category.adminOnly
            }}
            onSuccess={() => setIsEditDialogOpen(false)}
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
          >
            {isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
          </Button>
        </AlertDialogTrigger>
        <AlertDialogContent className="rounded-3xl border-none shadow-2xl bg-white dark:bg-slate-900">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-2xl font-black text-slate-900 dark:text-white">
              ¿Eliminar categoría?
            </AlertDialogTitle>
            <AlertDialogDescription className="font-medium text-slate-500 dark:text-slate-400">
              {t("deleteConfirm", { name: category.name })}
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
