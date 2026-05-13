"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { createDestination } from "../actions/dashboardActions";
import { toast } from "sonner";
import { Loader2, Image as ImageIcon } from "lucide-react";

interface Category {
  id: number;
  name: string;
}

export function DestinationForm({
  categories,
  onSuccess
}: {
  categories: Category[];
  onSuccess: () => void;
}) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    location: "",
    description: "",
    price: "",
    categoryId: "",
    image: ""
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.categoryId) {
      toast.error("Por favor selecciona una categoría");
      return;
    }

    setLoading(true);
    try {
      await createDestination({
        name: formData.name,
        location: formData.location,
        description: formData.description,
        price: formData.price,
        categoryId: parseInt(formData.categoryId),
        image: formData.image || undefined
      });
      toast.success("¡Destino publicado con éxito!");
      onSuccess();
    } catch (error) {
      console.error(error);
      toast.error("Error al publicar el destino");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 pt-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Nombre del Destino</Label>
          <Input
            id="name"
            placeholder="Ej: Playa Madera, Hotel San Juan..."
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="rounded-xl border-slate-200"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="categoryId">Categoría</Label>
          <Select
            onValueChange={(value) => setFormData({ ...formData, categoryId: value })}
            required
          >
            <SelectTrigger className="rounded-xl border-slate-200">
              <SelectValue placeholder="Selecciona una categoría" />
            </SelectTrigger>
            <SelectContent className="rounded-xl">
              {categories.length > 0 ? (
                categories.map((cat) => (
                  <SelectItem key={cat.id} value={cat.id.toString()}>
                    {cat.name}
                  </SelectItem>
                ))
              ) : (
                <div className="p-4 text-xs text-slate-500 text-center">
                  No hay categorías disponibles. Contacta al admin.
                </div>
              )}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="location">Ubicación / Dirección</Label>
        <Input
          id="location"
          placeholder="Ej: San Juan del Sur, Rivas"
          required
          value={formData.location}
          onChange={(e) => setFormData({ ...formData, location: e.target.value })}
          className="rounded-xl border-slate-200"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Descripción</Label>
        <Textarea
          id="description"
          placeholder="Describe los atractivos y servicios del lugar..."
          required
          className="min-h-[120px] rounded-xl border-slate-200"
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="price">Precio / Rango</Label>
          <Input
            id="price"
            placeholder="Ej: $20 - $50"
            required
            value={formData.price}
            onChange={(e) => setFormData({ ...formData, price: e.target.value })}
            className="rounded-xl border-slate-200"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="image">URL de Imagen (Opcional)</Label>
          <div className="relative">
            <ImageIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input
              id="image"
              placeholder="https://ejemplo.com/foto.jpg"
              className="pl-10 rounded-xl border-slate-200"
              value={formData.image}
              onChange={(e) => setFormData({ ...formData, image: e.target.value })}
            />
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-3 pt-4">
        <Button
          type="submit"
          disabled={loading}
          className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl px-8"
        >
          {loading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Publicando...
            </>
          ) : (
            "Publicar Destino"
          )}
        </Button>
      </div>
    </form>
  );
}
