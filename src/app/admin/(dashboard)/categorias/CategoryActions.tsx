"use client";

import { useState } from "react";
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
import { CategoryForm } from "./CategoryForm";

interface CategoryActionsProps {
  category: {
    id: number;
    name: string;
  };
}

export function CategoryActions({ category }: CategoryActionsProps) {
  const [isDeleting, setIsDeleting] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);

  const handleDelete = async () => {
    if (!confirm(`¿Estás seguro de eliminar la categoría "${category.name}"?`)) return;
    
    setIsDeleting(true);
    try {
      await deleteCategory(category.id);
      toast.success("Categoría eliminada");
    } catch (error: any) {
      console.error(error);
      toast.error(error.message || "Error al eliminar");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="flex items-center justify-end gap-2">
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogTrigger asChild>
          <Button 
            variant="ghost" 
            size="icon" 
            className="h-9 w-9 rounded-full text-zinc-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-950/30 transition-all"
          >
            <Pencil className="h-4 w-4" />
          </Button>
        </DialogTrigger>
        <DialogContent className="rounded-3xl border-none shadow-2xl">
          <DialogHeader>
            <DialogTitle className="text-2xl font-black text-zinc-900">Editar Categoría</DialogTitle>
            <DialogDescription className="font-medium text-slate-500">
              Modifica el nombre de la clasificación.
            </DialogDescription>
          </DialogHeader>
          <CategoryForm 
            initialData={category} 
            onSuccess={() => setIsEditDialogOpen(false)} 
          />
        </DialogContent>
      </Dialog>

      <Button 
        variant="ghost" 
        size="icon" 
        onClick={handleDelete}
        disabled={isDeleting}
        className="h-9 w-9 rounded-full text-zinc-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 transition-all"
      >
        {isDeleting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
      </Button>
    </div>
  );
}
