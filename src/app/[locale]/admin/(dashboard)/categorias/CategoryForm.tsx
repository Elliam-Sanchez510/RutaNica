"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { saveCategory } from "../../actions/categorias/saveCategory";
import { updateCategory } from "../../actions/categorias/updateCategory";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DestinationType } from "@prisma/client";

interface CategoryFormProps {
  initialData?: {
    id: number;
    name: string;
    type: DestinationType;
  };
  onSuccess?: () => void;
}

export function CategoryForm({ initialData, onSuccess }: CategoryFormProps) {
  const t = useTranslations("Admin.categories");
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState(initialData?.name || "");
  const [type, setType] = useState<DestinationType>(initialData?.type || "PLACE");

  const isEditing = !!initialData;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    
    setLoading(true);
    try {
      if (isEditing) {
        await updateCategory(initialData.id, name, type);
        toast.success(t("updateSuccess"));
      } else {
        await saveCategory(name, type);
        toast.success(t("createSuccess"));
        setName("");
        setType("PLACE");
      }
      if (onSuccess) onSuccess();
    } catch (error: any) {
      console.error(error);
      toast.error(error.message || t("processError"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 pt-4">
      <div className="space-y-2">
        <Label htmlFor="name" className="text-zinc-700 dark:text-zinc-300 font-bold">
          {t("formName")}
        </Label>
        <Input 
          id="name" 
          placeholder={t("formPlaceholder")}
          required 
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="rounded-xl border-zinc-200 dark:border-zinc-800 h-12 focus:ring-emerald-500 font-medium"
        />
      </div>

      <div className="space-y-2">
        <Label className="text-zinc-700 dark:text-zinc-300 font-bold">Tipo</Label>
        <Select value={type} onValueChange={(val: DestinationType) => setType(val)}>
          <SelectTrigger className="rounded-xl border-zinc-200 dark:border-zinc-800 h-12 focus:ring-emerald-500 font-medium">
            <SelectValue placeholder="Selecciona un tipo" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="PLACE">Lugar Turístico (Playa, Volcán...)</SelectItem>
            <SelectItem value="BUSINESS">Negocio (Restaurante, Hotel...)</SelectItem>
            <SelectItem value="EXPERIENCE">Experiencia (Tour, Surf...)</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex justify-end gap-3 pt-4">
        <Button 
          type="submit" 
          disabled={loading}
          className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-black rounded-xl h-12 shadow-lg shadow-emerald-600/20"
        >
          {loading ? (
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
