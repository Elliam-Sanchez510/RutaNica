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
import { useTranslations } from "next-intl";

interface CategoryActionsProps {
  category: {
    id: number;
    name: string;
    type: any;
    adminOnly: boolean;
  };
}

export function CategoryActions({ category }: CategoryActionsProps) {
  const t = useTranslations("Admin.categories");
  const [isDeleting, setIsDeleting] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);

  const handleDelete = async () => {
    if (!confirm(t("deleteConfirm", { name: category.name }))) return;
    
    setIsDeleting(true);
    try {
      await deleteCategory(category.id);
      toast.success(t("deleteSuccess"));
    } catch (error: any) {
      console.error(error);
      toast.error(error.message || t("deleteError"));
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
            <DialogTitle className="text-2xl font-black text-zinc-900">{t("editDialogTitle")}</DialogTitle>
            <DialogDescription className="font-medium text-slate-500">
              {t("editDialogDesc")}
            </DialogDescription>
          </DialogHeader>
          <CategoryForm 
            initialData={{ 
              id: category.id, 
              name: category.name, 
              type: category.type,
              adminOnly: category.adminOnly 
            }} 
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
