"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { saveCategory } from "../../actions/categorias/saveCategory";
import { updateCategory } from "../../actions/categorias/updateCategory";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { DestinationType } from "@prisma/client";

interface CategoryFormProps {
  initialData?: {
    id: number;
    name: string;
    type: DestinationType;
    adminOnly: boolean;
  };
  onSuccess?: () => void;
}

export function CategoryForm({ initialData, onSuccess }: CategoryFormProps) {
  const t = useTranslations("Admin.categories");
  const isEditing = !!initialData;

  const [, formAction, isPending] = useActionState(async (prevState: any, formData: FormData) => {
    const name = formData.get("name") as string;
    const type = formData.get("type") as DestinationType;
    const adminOnly = formData.get("adminOnly") === "on";

    if (!name.trim()) return;

    try {
      if (isEditing) {
        await updateCategory(initialData.id, name, type, adminOnly);
        toast.success(t("updateSuccess"));
      } else {
        await saveCategory(name, type, undefined, undefined, adminOnly);
        toast.success(t("createSuccess"));
      }
      if (onSuccess) onSuccess();
    } catch (error: any) {
      console.error(error);
      toast.error(error.message || t("processError"));
    }
  }, null);

  return (
    <form action={formAction} className="space-y-6 pt-4">
      <div className="space-y-2">
        <Label htmlFor="name" className="text-slate-700 dark:text-slate-300 font-bold">
          {t("formName")}
        </Label>
        <Input 
          id="name" 
          name="name"
          placeholder={t("formPlaceholder")}
          required 
          defaultValue={initialData?.name || ""}
          className="rounded-xl border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50 h-12 focus:ring-blue-500 font-medium"
        />
      </div>

      <div className="space-y-2">
        <Label className="text-slate-700 dark:text-slate-300 font-bold">Tipo</Label>
        <Select name="type" defaultValue={initialData?.type || "PLACE"}>
          <SelectTrigger className="rounded-xl border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50 h-12 focus:ring-blue-500 font-medium">
            <SelectValue placeholder="Selecciona un tipo" />
          </SelectTrigger>
          <SelectContent className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
            <SelectItem value="PLACE">Lugar Turístico (Playa, Volcán...)</SelectItem>
            <SelectItem value="BUSINESS">Negocio (Restaurante, Hotel...)</SelectItem>
            <SelectItem value="EXPERIENCE">Experiencia (Tour, Surf...)</SelectItem>
            <SelectItem value="ACUATICAS">Acuáticas</SelectItem>
            <SelectItem value="AVENTURA">Aventura</SelectItem>
            <SelectItem value="CICLISMO">Ciclismo</SelectItem>
            <SelectItem value="FOTOGRAFIA">Fotografía</SelectItem>
            <SelectItem value="EXTREMAS">Extremas</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex items-center justify-between rounded-xl border border-slate-200 dark:border-slate-800 p-4">
        <div className="space-y-0.5">
          <Label className="text-slate-700 dark:text-slate-300 font-bold">Solo Administradores</Label>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Solo administradores pueden utilizar esta categoría
          </p>
        </div>
        <input 
          type="checkbox"
          name="adminOnly"
          className="h-5 w-5 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
          defaultChecked={initialData?.adminOnly || false} 
        />
      </div>

      <div className="flex justify-end gap-3 pt-4">
        <Button 
          type="submit" 
          disabled={isPending}
          className="w-full bg-gradient-to-r from-blue-600 to-emerald-600 hover:from-blue-700 hover:to-emerald-700 text-white font-black rounded-xl h-12 shadow-lg shadow-blue-600/20"
        >
          {isPending ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              {t("formProcessing")}
            </>
          ) : (
            isEditing ? t("formUpdate") : t("formCreate")
          )}
        </Button>
      </div>
    </form>
  );
}
